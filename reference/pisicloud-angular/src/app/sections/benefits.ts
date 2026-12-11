import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { BENEFITS } from '../site-data';

@Component({
  selector: 'app-benefits',
  imports: [MatCardModule],
  template: `
    <section class="section section-light">
      <div class="container benefits-grid">
        <div>
          <span class="section-label">WHY PISICLOUD</span>
          <h2 class="section-title">
            The Best of Cloud. The Control of a Dedicated System.
          </h2>
          <p class="section-desc">
            Traditional on-premises systems require organizations to manage their
            own hardware, infrastructure, maintenance and upgrades. Conventional
            shared SaaS platforms may not provide the level of environment
            separation or customization some organizations require.
          </p>
          <p class="section-desc">
            PISICloud offers an alternative: dedicated cloud resources for each
            customer, combined with configurable access policies and integrated
            HR management.
          </p>
        </div>

        <div class="cards">
          @for (item of items; track item.title) {
            <mat-card class="card">
              <mat-card-content>
                <i [class]="'bi bi-' + item.icon"></i>
                <h4>{{ item.title }}</h4>
                <p>{{ item.text }}</p>
              </mat-card-content>
            </mat-card>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }

    .benefits-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 48px;
      align-items: center;
    }

    .cards {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
    }

    .card {
      height: 100%;
      --mat-card-elevated-container-shape: 16px;
    }

    mat-card-content { padding: 28px !important; }

    i {
      display: block;
      margin-bottom: 18px;
      color: var(--primary);
      font-size: 35px;
    }

    h4 {
      margin: 0 0 10px;
      font-size: 19px;
      font-weight: 700;
    }

    p {
      margin: 0;
      color: var(--muted);
      font-size: 14px;
      line-height: 1.8;
    }

    @media (max-width: 991px) {
      .benefits-grid { grid-template-columns: 1fr; }
    }

    @media (max-width: 575px) {
      .cards { grid-template-columns: 1fr; }
    }
  `,
})
export class Benefits {
  items = BENEFITS;
}
