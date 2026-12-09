import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { ProjectShowcase as ShowcaseContent, ShowcaseScreen } from '../../i18n/content';
import { Icon } from '../../shared/icon';

/** Ancho que ocupa la captura según el viewport; coincide con .container de styles.css. */
const SIZES = '(max-width: 720px) calc(100vw - 40px), (max-width: 1240px) calc(100vw - 80px), 1160px';

let nextId = 0;

/**
 * Recorrido por las pantallas de un proyecto: pestañas accesibles, avance automático cada 5 s
 * (la barra de progreso es una animación CSS y su `animationend` dispara el cambio) y visor
 * grande con <dialog>.
 *
 * El avance se pausa con el mouse encima, con foco adentro, fuera de pantalla o con la pestaña
 * del navegador oculta. Si la persona elige una pestaña, se detiene y no vuelve a arrancar solo.
 */
@Component({
  selector: 'app-project-showcase',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  templateUrl: './project-showcase.html',
  styleUrl: './project-showcase.css',
  host: {
    '[class.is-auto]': 'autoplayOn()',
    '(mouseenter)': 'hovered.set(true)',
    '(mouseleave)': 'hovered.set(false)',
    '(focusin)': 'onFocusIn($event)',
    '(focusout)': 'onFocusOut($event)',
  },
})
export class ProjectShowcase {
  readonly t = input.required<ShowcaseContent>();
  /** Texto de la barra de dirección del marco de navegador. */
  readonly address = input('staffly');

  protected readonly sizes = SIZES;
  protected readonly uid = `showcase-${nextId++}`;
  protected readonly panelId = `${this.uid}-panel`;
  protected readonly labelId = `${this.uid}-label`;

  protected readonly active = signal(0);
  protected readonly autoplay = signal(true);
  protected readonly hovered = signal(false);
  private readonly focused = signal(false);
  private readonly inView = signal(false);
  private readonly docHidden = signal(false);
  protected readonly reducedMotion = signal(false);
  protected readonly viewerOpen = signal(false);
  protected readonly moreTabs = signal(false);

  protected readonly screen = computed(() => this.t().screens[this.active()]);
  /** Lista de un solo elemento: al cambiar de id, Angular recrea la captura y corre la animación de entrada. */
  protected readonly current = computed(() => [this.screen()]);
  protected readonly autoplayOn = computed(() => this.autoplay() && !this.reducedMotion());
  protected readonly running = computed(
    () =>
      this.autoplayOn() &&
      !this.hovered() &&
      !this.focused() &&
      this.inView() &&
      !this.docHidden() &&
      !this.viewerOpen(),
  );

  private readonly tabs = viewChildren<ElementRef<HTMLButtonElement>>('tab');
  private readonly toggle = viewChild<ElementRef<HTMLButtonElement>>('toggle');
  private readonly viewer = viewChild.required<ElementRef<HTMLDialogElement>>('viewer');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly preloaded = new Set<string>();

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
      if (motion) {
        this.reducedMotion.set(motion.matches);
        const onMotion = (e: MediaQueryListEvent) => this.reducedMotion.set(e.matches);
        motion.addEventListener('change', onMotion);
        destroyRef.onDestroy(() => motion.removeEventListener('change', onMotion));
      }

      const onVisibility = () => this.docHidden.set(document.hidden);
      onVisibility();
      document.addEventListener('visibilitychange', onVisibility);
      destroyRef.onDestroy(() => document.removeEventListener('visibilitychange', onVisibility));

      // Pestañas que no entran: marca si quedan algunas ocultas a la derecha (para el degradé).
      const list = this.tabs()[0]?.nativeElement.parentElement;
      if (list) {
        const onScroll = () =>
          this.moreTabs.set(list.scrollLeft + list.clientWidth < list.scrollWidth - 1);
        onScroll();
        list.addEventListener('scroll', onScroll, { passive: true });
        const resize = new ResizeObserver(onScroll);
        resize.observe(list);
        destroyRef.onDestroy(() => {
          list.removeEventListener('scroll', onScroll);
          resize.disconnect();
        });
      }

      if (typeof IntersectionObserver === 'undefined') {
        this.inView.set(true);
        return;
      }
      const observer = new IntersectionObserver(
        ([entry]) => this.inView.set(entry.isIntersecting),
        { threshold: 0.35 },
      );
      observer.observe(this.host.nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });

    // Precarga la pantalla siguiente cuando el recorrido ya está a la vista.
    effect(() => {
      if (!this.inView()) return;
      const screens = this.t().screens;
      this.preload(screens[(this.active() + 1) % screens.length]);
    });

    // En celular los chips scrollean en horizontal: mantiene visible el activo sin mover la página.
    effect(() => {
      const tab = this.tabs()[this.active()]?.nativeElement;
      const list = tab?.parentElement;
      if (!tab || !list || list.scrollWidth <= list.clientWidth) return;
      const left = tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2;
      list.scrollTo({ left, behavior: this.reducedMotion() ? 'auto' : 'smooth' });
    });
  }

  protected tabId(index: number): string {
    return `${this.uid}-tab-${index}`;
  }

  protected srcset(screen: ShowcaseScreen): string | null {
    return screen.srcLarge ? `${screen.src} 1280w, ${screen.srcLarge} 2560w` : null;
  }

  /** Elección de la persona: cambia de pantalla y apaga el avance automático. */
  protected select(index: number): void {
    this.autoplay.set(false);
    this.active.set(index);
  }

  /** Lo dispara el `animationend` de la barra de progreso. */
  protected advance(): void {
    this.active.update((i) => (i + 1) % this.t().screens.length);
  }

  protected togglePlay(): void {
    this.autoplay.update((on) => !on);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const last = this.t().screens.length - 1;
    const current = this.active();
    const target =
      event.key === 'ArrowRight'
        ? current === last ? 0 : current + 1
        : event.key === 'ArrowLeft'
          ? current === 0 ? last : current - 1
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? last
              : null;
    if (target === null) return;
    event.preventDefault();
    this.select(target);
    this.tabs()[target]?.nativeElement.focus();
  }

  protected onFocusIn(event: FocusEvent): void {
    // El foco en el botón de pausa/reproducir no cuenta: si no, "Reproducir" nunca arrancaría.
    this.focused.set(event.target !== this.toggle()?.nativeElement);
  }

  protected onFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (!next || !this.host.nativeElement.contains(next)) this.focused.set(false);
  }

  protected openViewer(): void {
    this.viewerOpen.set(true);
    this.viewer().nativeElement.showModal();
  }

  protected closeViewer(): void {
    this.viewer().nativeElement.close();
  }

  /** El clic sobre el fondo oscuro llega con el propio <dialog> como target. */
  protected onViewerClick(event: MouseEvent): void {
    if (event.target === this.viewer().nativeElement) this.closeViewer();
  }

  private preload(screen: ShowcaseScreen): void {
    if (this.preloaded.has(screen.id)) return;
    this.preloaded.add(screen.id);
    const img = new Image();
    const srcset = this.srcset(screen);
    if (srcset) {
      img.sizes = SIZES;
      img.srcset = srcset;
    }
    img.src = screen.src;
  }
}
