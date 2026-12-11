import { Component } from '@angular/core';
import { COMPANY_NAME, CONTACT_EMAIL, NAV_LINKS } from '../site-data';

@Component({
  selector: 'app-footer',
  template: `
    <footer>
      <div class="container">
        <div class="footer-grid">
          <div>
            <a class="brand" href="#about">PISI<span>Cloud</span></a>
            <p class="intro">
              An integrated Human Resource Management solution powered by
              dedicated cloud infrastructure. Designed for organizations that
              need the benefits of cloud technology with greater control over
              their own resources and data.
            </p>
          </div>

          <div>
            <h6>Explore</h6>
            @for (link of links; track link.id) {
              <p><a [href]="'#' + link.id">{{ link.label }}</a></p>
            }
          </div>

          <div>
            <h6>Contact</h6>
            <p><i class="bi bi-envelope"></i>{{ email }}</p>
            <p><i class="bi bi-globe"></i>{{ company }}</p>
          </div>
        </div>

        <div class="bottom">
          <p>&copy; {{ year }} {{ company }}. All Rights Reserved. | PISICloud</p>
        </div>
      </div>
    </footer>
  `,
  styles: `
    :host { display: block; }

    footer {
      padding: 55px 0 25px;
      background: #10291b;
      color: #fff;
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 5fr 3fr 4fr;
      gap: 24px;
    }

    .brand {
      color: #fff;
      font-size: 25px;
      font-weight: 800;
      letter-spacing: -1px;
      text-decoration: none;
    }

    .brand span { color: #20c997; }

    p, a {
      color: #aab7ca;
      font-size: 13px;
      line-height: 1.9;
      text-decoration: none;
    }

    p { margin: 0; }
    .intro { margin-top: 16px; }

    a:hover { color: #fff; }

    h6 {
      margin: 0 0 20px;
      font-size: 16px;
      font-weight: 700;
    }

    i { margin-right: 8px; }

    .bottom {
      margin-top: 40px;
      padding-top: 20px;
      border-top: 1px solid rgba(255, 255, 255, 0.16);
      text-align: center;
    }

    @media (max-width: 991px) {
      .footer-grid { grid-template-columns: 1fr 1fr; }
      .footer-grid > div:first-child { grid-column: 1 / -1; }
    }
  `,
})
export class Footer {
  links = NAV_LINKS;
  email = CONTACT_EMAIL;
  company = COMPANY_NAME;
  year = new Date().getFullYear();
}
