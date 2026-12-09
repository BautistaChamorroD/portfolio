import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Content, Lang } from '../../i18n/content';
import { Icon } from '../../shared/icon';

@Component({
  selector: 'app-site-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
})
export class SiteHeader {
  readonly t = input.required<Content['nav']>();
  readonly lang = input.required<Lang>();

  protected readonly esActive = computed(() => this.lang() === 'es');
}
