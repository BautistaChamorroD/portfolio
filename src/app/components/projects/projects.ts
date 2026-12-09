import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Content } from '../../i18n/content';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal';
import { ProjectShowcase } from '../project-showcase/project-showcase';
import { SectionHeading } from '../section-heading/section-heading';

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, Reveal, SectionHeading, ProjectShowcase],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  readonly t = input.required<Content['projects']>();

  /** Dominio de la demo para la barra del marco; sin demo, el nombre del producto. */
  protected readonly address = computed(() => {
    const url = this.t().demo.url;
    return url ? new URL(url).host : 'staffly';
  });
}
