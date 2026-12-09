import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Reveal } from '../../shared/reveal';

@Component({
  selector: 'app-section-heading',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Reveal],
  styles: `
    .heading {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 24px;
      flex-wrap: wrap;
      padding-bottom: 28px;
      border-bottom: 1px solid var(--line);
    }
    .heading__titles {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .heading__index {
      font-family: var(--font-mono);
      font-size: 13px;
      color: var(--accent);
    }
    h2 {
      font-family: var(--font-display);
      font-weight: 700;
      font-size: clamp(36px, 5vw, 56px);
      line-height: 1;
      letter-spacing: -0.03em;
      text-wrap: balance;
    }
    .heading__subtitle {
      font-size: 15px;
      line-height: 1.6;
      color: var(--muted);
      max-width: 44ch;
    }
  `,
  template: `
    <div class="heading" appReveal>
      <div class="heading__titles">
        <span class="heading__index">{{ index() }}</span>
        <h2 [id]="headingId()">{{ title() }}</h2>
      </div>
      <p class="heading__subtitle">{{ subtitle() }}</p>
    </div>
  `,
})
export class SectionHeading {
  readonly index = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();
  readonly headingId = input.required<string>();
}
