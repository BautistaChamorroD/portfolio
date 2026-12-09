import { Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';

/**
 * Hace aparecer el elemento (fundido + subida corta) la primera vez que entra en pantalla.
 * Si el navegador no soporta IntersectionObserver o la persona prefiere menos movimiento,
 * el elemento se muestra directamente.
 */
@Directive({
  selector: '[appReveal]',
  host: { class: 'reveal' },
})
export class Reveal implements OnInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    const el = this.host.nativeElement;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (typeof IntersectionObserver === 'undefined' || reduceMotion) {
      el.classList.add('in');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            requestAnimationFrame(() => el.classList.add('in'));
            this.observer?.disconnect();
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' },
    );
    this.observer.observe(el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
