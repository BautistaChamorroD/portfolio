import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Content } from '../../i18n/content';
import { Icon } from '../../shared/icon';
import { Reveal } from '../../shared/reveal';
import { SectionHeading } from '../section-heading/section-heading';

@Component({
  selector: 'app-services',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, Reveal, SectionHeading],
  styles: `
    .cards {
      display: grid;
      gap: 16px;
      grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr));
    }
    .card {
      display: flex;
      flex-direction: column;
      gap: 14px;
      padding: 28px;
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
    .card app-icon {
      color: var(--accent);
    }
    h3 {
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 24px;
      line-height: 1.2;
    }
    p {
      font-size: 15px;
      line-height: 1.6;
      color: var(--text-2);
    }
    .how {
      display: flex;
      flex-direction: column;
      gap: 20px;
      padding-top: 8px;
    }
    .how__label {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--accent);
    }
    ol {
      list-style: none;
      padding: 0;
      display: grid;
      gap: 32px;
      grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
    }
    ol li {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding-top: 20px;
      border-top: 1px solid var(--line-2);
    }
    .step__n {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--muted);
    }
    ol h3 {
      font-size: 20px;
    }
    .btn {
      align-self: flex-start;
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
    <section id="services" class="section" aria-labelledby="services-title">
      <div class="container section__inner">
        <app-section-heading
          [index]="t().index"
          [title]="t().title"
          [subtitle]="t().subtitle"
          headingId="services-title"
        />

        <div class="cards" appReveal>
          @for (item of t().items; track item.title) {
            <div class="card">
              <app-icon [name]="item.icon" [size]="26" [stroke]="1.8" />
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </div>
          }
        </div>

        <div class="how" appReveal>
          <span class="how__label">{{ t().howLabel }}</span>
          <ol>
            @for (step of t().steps; track step.title; let i = $index) {
              <li>
                <span class="step__n">0{{ i + 1 }}</span>
                <h3>{{ step.title }}</h3>
                <p>{{ step.text }}</p>
              </li>
            }
          </ol>
        </div>

        <a class="btn btn--outline" appReveal [routerLink]="[]" fragment="contact">
          {{ t().cta }}
          <app-icon name="arrow-right" />
        </a>
      </div>
    </section>
  `,
})
export class Services {
  readonly t = input.required<Content['services']>();
}
