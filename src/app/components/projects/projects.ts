import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Content } from '../../i18n/content';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal';
import { SectionHeading } from '../section-heading/section-heading';

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, Reveal, SectionHeading],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  readonly t = input.required<Content['projects']>();
}
