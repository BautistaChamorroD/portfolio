import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Content } from '../../i18n/content';
import { Reveal } from '../../shared/reveal';
import { SectionHeading } from '../section-heading/section-heading';

@Component({
  selector: 'app-journey',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal, SectionHeading],
  styles: `
    .section__inner {
      gap: 40px;
    }
    ol {
      list-style: none;
      padding: 0;
      display: flex;
      flex-direction: column;
    }
    li {
      display: grid;
      gap: 24px;
      padding: 28px 16px;
      border-bottom: 1px solid var(--line);
      border-radius: 8px;
      grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
    }
    li:hover {
      background: var(--surface);
    }
    .period {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--text-2);
    }
    .titles {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    h3 {
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 24px;
      line-height: 1.2;
    }
    .org {
      font-size: 15px;
      color: var(--accent);
    }
    p {
      font-size: 15px;
      line-height: 1.6;
      color: var(--text-2);
    }
    @media (max-width: 720px) {
      li {
        gap: 10px;
        padding: 24px 8px;
      }
    }
  `,
  template: `
    <section id="journey" class="section" aria-labelledby="journey-title">
      <div class="container section__inner">
        <app-section-heading
          [index]="t().index"
          [title]="t().title"
          [subtitle]="t().subtitle"
          headingId="journey-title"
        />
        <ol>
          @for (item of t().items; track item.title) {
            <li appReveal>
              <span class="period">{{ item.period }}</span>
              <div class="titles">
                <h3>{{ item.title }}</h3>
                <span class="org">{{ item.org }}</span>
              </div>
              <p>{{ item.description }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class Journey {
  readonly t = input.required<Content['journey']>();
}
