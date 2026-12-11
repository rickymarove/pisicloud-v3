import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { HERO_STATS } from '../site-data';

@Component({
  selector: 'app-hero',
  imports: [MatButtonModule],
  template: `
    <section class="hero section" id="about">
      <div class="container hero-grid">
        <div>
          <span class="hero-label">NEXT GENERATION HR MANAGEMENT</span>

          <h1>
            Your Complete HR Solution.
            <span>Your Own Dedicated Cloud.</span>
          </h1>

          <p>
            PISICloud is an integrated Human Resource Management platform that
            manages the complete employee lifecycle, from recruitment and
            onboarding to payroll and employee offboarding. Powered by dedicated
            cloud infrastructure, PISICloud combines the flexibility of cloud
            technology with greater control over your company's data and access.
          </p>

          <div class="actions">
            <a mat-flat-button class="btn-lg" href="#contact">
              Discover PISICloud <i class="bi bi-arrow-right"></i>
            </a>
            <a mat-stroked-button class="btn-lg" href="#infrastructure">Explore Features</a>
          </div>

          <div class="stats">
            @for (stat of stats; track stat.value) {
              <div>
                <strong>{{ stat.value }}</strong>
                <small>{{ stat.label }}</small>
              </div>
            }
          </div>
        </div>

        <img
          class="hero-image"
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85"
          alt="Modern corporate workplace"
        />
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }

    .hero {
      padding: 155px 0 100px;
      background:
        radial-gradient(circle at 85% 20%, rgba(18, 184, 166, 0.14), transparent 28%),
        linear-gradient(135deg, #f2f8f3, #ffffff 65%);
    }

    .hero-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 48px;
      align-items: center;
    }

    .hero-label {
      display: inline-block;
      margin-bottom: 25px;
      padding: 9px 16px;
      border-radius: 30px;
      background: #e6f5eb;
      color: var(--primary);
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 1px;
    }

    h1 {
      margin: 0;
      font-size: clamp(38px, 5vw, 62px);
      font-weight: 800;
      line-height: 1.14;
      letter-spacing: -2.5px;
    }

    h1 span { color: var(--primary); }

    p {
      max-width: 570px;
      margin: 25px 0 32px;
      color: var(--muted);
      font-size: 17px;
      line-height: 1.9;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }

    .stats {
      display: flex;
      flex-wrap: wrap;
      gap: 35px;
      margin-top: 45px;
    }

    .stats strong {
      display: block;
      color: var(--primary);
      font-size: 22px;
    }

    .stats small {
      color: var(--muted);
      font-size: 12px;
    }

    .hero-image {
      width: 100%;
      border-radius: 22px;
      box-shadow: 0 25px 70px rgba(20, 60, 120, 0.15);
    }

    @media (max-width: 991px) {
      .hero { padding-top: 120px; }
      .hero-grid { grid-template-columns: 1fr; }
    }
  `,
})
export class Hero {
  stats = HERO_STATS;
}
