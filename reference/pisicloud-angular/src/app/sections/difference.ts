import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { DIFFERENCES } from '../site-data';

@Component({
  selector: 'app-difference',
  imports: [MatCardModule],
  template: `
    <section class="difference section">
      <div class="container">
        <div class="head">
          <span class="section-label">A DIFFERENT CLOUD APPROACH</span>
          <h2 class="section-title">
            Not Traditional Shared SaaS.<br />
            Your Own Dedicated Environment.
          </h2>
          <p class="section-desc">
            Unlike conventional multi-tenant SaaS platforms where multiple
            customers share a common application environment, PISICloud provides
            dedicated application and database resources for each customer.
          </p>
        </div>

        <div class="grid grid-4">
          @for (item of items; track item.title) {
            <mat-card class="card" appearance="outlined">
              <mat-card-content>
                <div class="icon"><i [class]="'bi bi-' + item.icon"></i></div>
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

    .difference {
      background: var(--dark);
      color: #fff;
    }

    .head { max-width: 760px; margin-bottom: 48px; }
    .head .section-desc { color: #c1d6c8; }

    .card {
      height: 100%;
      --mat-card-outlined-container-color: rgba(255, 255, 255, 0.055);
      --mat-card-outlined-outline-color: rgba(255, 255, 255, 0.12);
      --mat-card-outlined-container-shape: 14px;
      color: #fff;
      transition: 0.3s;
    }

    .card:hover {
      --mat-card-outlined-container-color: rgba(255, 255, 255, 0.1);
      transform: translateY(-5px);
    }

    mat-card-content { padding: 30px !important; }

    .icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 53px;
      height: 53px;
      margin-bottom: 22px;
      border-radius: 12px;
      background: rgba(32, 201, 151, 0.15);
      color: #20c997;
      font-size: 24px;
    }

    h4 {
      margin: 0 0 13px;
      font-size: 19px;
      font-weight: 700;
    }

    p {
      margin: 0;
      color: #c1d6c8;
      font-size: 14px;
      line-height: 1.8;
    }
  `,
})
export class Difference {
  items = DIFFERENCES;
}
