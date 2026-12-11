import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { CONTACT_EMAIL } from '../site-data';

@Component({
  selector: 'app-cta',
  imports: [MatButtonModule],
  template: `
    <section class="cta section" id="contact">
      <div class="container">
        <span class="label">LET'S TRANSFORM YOUR HR</span>

        <h2>
          Your HR. Your Infrastructure.<br />
          Your Dedicated Cloud.
        </h2>

        <p>
          Discover how PISICloud can help your organization modernize HR
          operations while maintaining dedicated infrastructure, customer data
          separation and flexible location-based access.
        </p>

        <div class="price">
          <small>Subscription starts from</small>
          <strong>IDR 2,500,000 <span>/ month</span></strong>
        </div>

        <div>
          <a
            mat-flat-button
            class="btn-lg btn-white"
            [href]="'mailto:' + email + '?subject=PISICloud%20Product%20Inquiry'"
          >
            Contact Our Team <i class="bi bi-arrow-right"></i>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }

    .cta {
      background: linear-gradient(120deg, #0b6330, #159447);
      color: #fff;
      text-align: center;
    }

    .label {
      display: block;
      margin-bottom: 15px;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 2px;
    }

    h2 {
      margin: 0;
      font-size: clamp(30px, 4vw, 43px);
      font-weight: 800;
    }

    p {
      max-width: 650px;
      margin: 20px auto 30px;
      color: #d8f5e2;
      line-height: 1.9;
    }

    .price {
      display: inline-block;
      margin-bottom: 30px;
      padding: 16px 30px;
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 14px;
      background: rgba(255, 255, 255, 0.12);
    }

    .price small {
      display: block;
      color: #d8f5e2;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 1px;
      text-transform: uppercase;
    }

    .price strong {
      display: block;
      font-size: 32px;
      font-weight: 800;
      letter-spacing: -1px;
      line-height: 1.25;
    }

    .price strong span {
      color: #d8f5e2;
      font-size: 15px;
      font-weight: 600;
      letter-spacing: 0;
    }
  `,
})
export class Cta {
  email = CONTACT_EMAIL;
}
