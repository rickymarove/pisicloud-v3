import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { ARCHITECTURE, CONTACT_EMAIL, CUSTOM_MODULES } from '../site-data';

@Component({
  selector: 'app-infrastructure',
  imports: [MatCardModule, MatButtonModule],
  template: `
    <section class="section section-light" id="infrastructure">
      <div class="container">
        <div class="section-head">
          <span class="section-label">DEDICATED CLOUD ARCHITECTURE</span>
          <h2 class="section-title">
            Cloud Technology.<br />
            Independent Customer Resources.
          </h2>
          <p class="section-desc">
            Every organization operates within its own dedicated PISICloud
            environment. This architecture provides greater infrastructure
            independence and flexibility for enterprise requirements.
          </p>
        </div>

        <div class="grid grid-3">
          @for (item of architecture; track item.title) {
            <mat-card class="arch-card">
              <mat-card-content>
                <div class="arch-icon"><i [class]="'bi bi-' + item.icon"></i></div>
                <h4>{{ item.title }}</h4>
                <p>{{ item.text }}</p>
              </mat-card-content>
            </mat-card>
          }
        </div>

        <!-- Custom module -->
        <mat-card class="custom" id="custom-module">
          <mat-card-content class="custom-grid">
            <div>
              <span class="badge"><i class="bi bi-puzzle"></i> CUSTOM MODULE</span>
              <h3>Built Around Your Specific Business Needs.</h3>
              <p>
                Every company has HR processes that standard software cannot fully
                cover. Because each customer runs on a dedicated application and
                database, PISICloud can be extended with custom modules developed
                specifically for your organization, without affecting any other
                customer.
              </p>
              <a
                mat-flat-button
                class="btn-lg"
                [href]="'mailto:' + email + '?subject=PISICloud%20Custom%20Module%20Request'"
              >
                Request a Custom Module <i class="bi bi-arrow-right"></i>
              </a>
            </div>

            <div class="custom-items">
              @for (item of customModules; track item.title) {
                <div class="custom-item">
                  <i [class]="'bi bi-' + item.icon"></i>
                  <div>
                    <h5>{{ item.title }}</h5>
                    <p>{{ item.text }}</p>
                  </div>
                </div>
              }
            </div>
          </mat-card-content>
        </mat-card>

        <div class="note-wrap">
          <mat-card class="note">
            <mat-card-content>
              <i class="bi bi-info-circle"></i>
              <strong>One Customer. One Dedicated Environment.</strong>
              <p>
                Customer application and database resources remain separate from
                other customer environments.
              </p>
            </mat-card-content>
          </mat-card>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }

    .arch-card {
      height: 100%;
      text-align: center;
      --mat-card-elevated-container-shape: 16px;
    }

    .arch-card mat-card-content { padding: 35px !important; }

    .arch-icon {
      margin-bottom: 18px;
      color: var(--primary);
      font-size: 35px;
    }

    .arch-card h4 {
      margin: 0 0 12px;
      font-size: 19px;
      font-weight: 700;
    }

    .arch-card p {
      margin: 0;
      color: var(--muted);
      font-size: 14px;
      line-height: 1.8;
    }

    /* Custom module */

    .custom {
      margin-top: 48px;
      border-left: 5px solid var(--primary);
      --mat-card-elevated-container-shape: 18px;
    }

    .custom-grid {
      display: grid;
      grid-template-columns: 5fr 7fr;
      gap: 32px;
      align-items: center;
      padding: 40px !important;
    }

    .badge {
      display: inline-block;
      margin-bottom: 18px;
      padding: 7px 14px;
      border-radius: 30px;
      background: #e6f5eb;
      color: var(--primary);
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.5px;
    }

    .badge i { margin-right: 4px; }

    .custom h3 {
      margin: 0;
      font-size: clamp(24px, 3vw, 31px);
      font-weight: 800;
      letter-spacing: -1px;
      line-height: 1.3;
    }

    .custom-grid > div > p {
      margin: 15px 0 25px;
      color: var(--muted);
      font-size: 14px;
      line-height: 1.9;
    }

    .custom-items {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
    }

    .custom-item {
      display: flex;
      gap: 14px;
      padding: 18px;
      border: 1px solid transparent;
      border-radius: 12px;
      background: var(--light);
      transition: 0.3s;
    }

    .custom-item:hover {
      border-color: var(--primary);
      background: #fff;
    }

    .custom-item > i {
      color: var(--primary);
      font-size: 24px;
      line-height: 1.2;
    }

    .custom-item h5 {
      margin: 0 0 5px;
      font-size: 15px;
      font-weight: 700;
    }

    .custom-item p {
      margin: 0;
      color: var(--muted);
      font-size: 12.5px;
      line-height: 1.6;
    }

    /* Note */

    .note-wrap {
      margin-top: 48px;
      text-align: center;
    }

    .note { display: inline-block; --mat-card-elevated-container-shape: 16px; }
    .note mat-card-content { padding: 24px !important; }
    .note i { margin-right: 8px; color: var(--primary); }

    .note p {
      margin: 8px 0 0;
      color: var(--muted);
      font-size: 13px;
    }

    @media (max-width: 991px) {
      .custom-grid { grid-template-columns: 1fr; }
    }

    @media (max-width: 575px) {
      .custom-grid { padding: 25px 20px !important; }
      .custom-items { grid-template-columns: 1fr; }
    }
  `,
})
export class Infrastructure {
  architecture = ARCHITECTURE;
  customModules = CUSTOM_MODULES;
  email = CONTACT_EMAIL;
}
