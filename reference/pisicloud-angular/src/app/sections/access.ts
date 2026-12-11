import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { LOCATIONS } from '../site-data';

@Component({
  selector: 'app-access',
  imports: [MatCardModule],
  template: `
    <section class="section" id="access">
      <div class="container">
        <div class="head">
          <span class="section-label">FLEXIBLE ACCESS MANAGEMENT</span>
          <h2 class="section-title">
            Cloud Convenience with Location-Based Access Control.
          </h2>
          <p class="section-desc">
            Not every organization wants unrestricted access to its HR system
            from everywhere. PISICloud can be configured with location-based
            access policies, allowing organizations to define where authorized
            users can access the system.
          </p>
        </div>

        <div class="grid grid-3">
          @for (loc of locations; track loc.title) {
            <mat-card class="loc-card">
              <img mat-card-image [src]="loc.image" [alt]="loc.alt" />
              <mat-card-content>
                <h4><i [class]="'bi bi-' + loc.icon"></i>{{ loc.title }}</h4>
                <p>{{ loc.text }}</p>
              </mat-card-content>
            </mat-card>
          }
        </div>

        <p class="footnote">
          Location restrictions can be configured using supported network and
          access-control policies, such as approved IP addresses or VPN
          connections.
        </p>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }

    .head { max-width: 760px; margin-bottom: 48px; }

    .loc-card {
      height: 100%;
      overflow: hidden;
      --mat-card-elevated-container-shape: 15px;
      transition: 0.3s;
    }

    .loc-card:hover { transform: translateY(-6px); }

    img {
      height: 210px;
      object-fit: cover;
    }

    mat-card-content { padding: 25px !important; }

    h4 {
      margin: 0 0 12px;
      font-size: 19px;
      font-weight: 700;
    }

    h4 i {
      margin-right: 8px;
      color: var(--primary);
    }

    p {
      margin: 0;
      color: var(--muted);
      font-size: 14px;
      line-height: 1.8;
    }

    .footnote {
      margin: 24px 0 0;
      color: var(--muted);
      font-size: 13px;
    }
  `,
})
export class Access {
  locations = LOCATIONS;
}
