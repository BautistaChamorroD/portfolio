import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Content } from '../../i18n/content';
import { Icon } from '../../shared/icon';

type Tab = 'profile' | 'readme';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  readonly t = input.required<Content['hero']>();

  protected readonly tab = signal<Tab>('profile');
  protected readonly indent = '    ';

  /** Nombres de las propiedades del objeto, alineados para que el "=" quede en columna. */
  protected readonly fields = computed(() => {
    const f = this.t().fields;
    const width = Math.max(...Object.values(f).map((name) => name.length));
    const pad = (name: string) => name.padEnd(width, ' ');
    return {
      role: pad(f.role),
      studies: pad(f.studies),
      backend: pad(f.backend),
      frontend: pad(f.frontend),
      data: pad(f.data),
      available: pad(f.available),
    };
  });

  protected show(tab: Tab): void {
    this.tab.set(tab);
  }
}
