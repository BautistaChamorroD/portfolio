import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Content } from '../../i18n/content';
import { Reveal } from '../../shared/reveal';
import { SectionHeading } from '../section-heading/section-heading';

@Component({
  selector: 'app-stack',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal, SectionHeading],
  styles: `
    .grid {
      display: grid;
      gap: 16px;
      grid-template-columns: repeat(auto-fit, minmax(min(210px, 100%), 1fr));
    }
    .card {
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding: 24px;
      border: 1px solid var(--line);
      border-radius: 12px;
      background: var(--surface);
      transition:
        border-color 0.2s ease,
        transform 0.2s ease;
    }
    .card:hover {
      border-color: var(--line-3);
      transform: translateY(-3px);
    }
    .card__label {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--accent);
    }
    ul {
      list-style: none;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-family: var(--font-display);
      font-weight: 600;
      font-size: 22px;
    }
    .secondary {
      color: var(--text-2);
    }
    @media (max-width: 560px) {
      .grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }
      .card {
        padding: 18px;
        gap: 10px;
      }
      ul {
        font-size: 17px;
        gap: 4px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .card,
      .card:hover {
        transition: none;
        transform: none;
      }
    }
  `,
  template: `
    <section id="stack" class="section section--alt" aria-labelledby="stack-title">
      <div class="container section__inner">
        <app-section-heading
          [index]="t().index"
          [title]="t().title"
          [subtitle]="t().subtitle"
          headingId="stack-title"
        />
        <div class="grid" appReveal>
          @for (group of t().groups; track group.label) {
            <div class="card">
              <span class="card__label">{{ group.label }}</span>
              <ul>
                @for (item of group.items; track item.name) {
                  <li [class.secondary]="item.secondary">{{ item.name }}</li>
                }
              </ul>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class Stack {
  readonly t = input.required<Content['stack']>();
}
