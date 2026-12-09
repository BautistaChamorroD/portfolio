import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { About } from '../../components/about/about';
import { Contact } from '../../components/contact/contact';
import { Hero } from '../../components/hero/hero';
import { Journey } from '../../components/journey/journey';
import { Projects } from '../../components/projects/projects';
import { Services } from '../../components/services/services';
import { SiteHeader } from '../../components/site-header/site-header';
import { Stack } from '../../components/stack/stack';
import { CONTENT, Lang } from '../../i18n/content';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SiteHeader, Hero, About, Stack, Journey, Projects, Services, Contact],
  template: `
    <app-site-header [t]="c().nav" [lang]="c().lang" />
    <main>
      <app-hero [t]="c().hero" />
      <app-about [t]="c().about" />
      <app-stack [t]="c().stack" />
      <app-journey [t]="c().journey" />
      <app-projects [t]="c().projects" />
      <app-services [t]="c().services" />
      <app-contact [t]="c().contact" />
    </main>
  `,
})
export class Home {
  /** Idioma de la ruta: '/' es español y '/en' es inglés (ver app.routes.ts). */
  readonly lang = input<Lang>('es');

  protected readonly c = computed(() => CONTENT[this.lang()]);

  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  constructor() {
    effect(() => {
      const { lang, meta } = this.c();
      this.document.documentElement.lang = lang;
      this.title.setTitle(meta.title);
      this.meta.updateTag({ name: 'description', content: meta.description });
      this.meta.updateTag({ property: 'og:title', content: meta.title });
      this.meta.updateTag({ property: 'og:description', content: meta.description });
      this.meta.updateTag({ property: 'og:locale', content: lang === 'es' ? 'es_AR' : 'en_US' });
    });
  }
}
