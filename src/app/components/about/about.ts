import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Content } from '../../i18n/content';
import { Reveal } from '../../shared/reveal';
import { SectionHeading } from '../section-heading/section-heading';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal, SectionHeading],
  styles: `
    .about {
      display: grid;
      gap: 64px;
      align-items: start;
      grid-template-columns: repeat(auto-fit, minmax(min(440px, 100%), 1fr));
    }
    .about__lead {
      font-family: var(--font-display);
      font-weight: 600;
      font-size: clamp(28px, 3.4vw, 38px);
      line-height: 1.2;
      letter-spacing: -0.02em;
      text-wrap: balance;
    }
    .about__lead span {
      color: var(--accent);
    }
    .about__body {
      display: flex;
      flex-direction: column;
      gap: 18px;
      font-size: 17px;
      line-height: 1.7;
      color: var(--text-2);
    }
    .about__body p {
      text-wrap: pretty;
    }
    .chips {
      margin-top: 8px;
      color: var(--text);
    }
  `,
  template: `
    <section id="about" class="section" aria-labelledby="about-title">
      <div class="container section__inner">
        <app-section-heading
          [index]="t().index"
          [title]="t().title"
          [subtitle]="t().subtitle"
          headingId="about-title"
        />
        <div class="about">
          <p class="about__lead" appReveal>
            {{ t().lead }}<span>{{ t().leadAccent }}</span>
          </p>
          <div class="about__body" appReveal>
            @for (paragraph of t().paragraphs; track $index) {
              <p>{{ paragraph }}</p>
            }
            <ul class="chips" [attr.aria-label]="t().chipsLabel">
              @for (chip of t().chips; track chip) {
                <li>{{ chip }}</li>
              }
            </ul>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class About {
  readonly t = input.required<Content['about']>();
}
