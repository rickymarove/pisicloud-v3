import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { NAV_LINKS } from '../site-data';

@Component({
  selector: 'app-navbar',
  imports: [MatToolbarModule, MatButtonModule, MatMenuModule],
  template: `
    <mat-toolbar class="nav">
      <div class="container nav-inner">
        <a class="brand" href="#about">PISI<span>Cloud</span></a>
        <span class="spacer"></span>

        <nav class="links">
          @for (link of links; track link.id) {
            <a mat-button [href]="'#' + link.id">{{ link.label }}</a>
          }
          <a mat-flat-button class="contact-btn" href="#contact">Contact Us</a>
        </nav>

        <button mat-icon-button class="burger" [matMenuTriggerFor]="menu" aria-label="Open menu">
          <i class="bi bi-list"></i>
        </button>
        <mat-menu #menu="matMenu">
          @for (link of links; track link.id) {
            <a mat-menu-item [href]="'#' + link.id">{{ link.label }}</a>
          }
          <a mat-menu-item href="#contact">Contact Us</a>
        </mat-menu>
      </div>
    </mat-toolbar>
  `,
  styles: `
    :host { display: block; }

    .nav {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 100;
      height: 68px;
      background: rgba(255, 255, 255, 0.96);
      backdrop-filter: blur(12px);
      box-shadow: 0 2px 20px rgba(20, 40, 80, 0.06);
    }

    .nav-inner {
      display: flex;
      align-items: center;
    }

    .brand {
      font-size: 25px;
      font-weight: 800;
      letter-spacing: -1px;
      color: var(--primary);
      text-decoration: none;
    }

    .brand span { color: var(--secondary); }

    .spacer { flex: 1; }

    .links {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .links a[mat-button] {
      font-weight: 600;
      color: var(--dark);
    }

    .contact-btn {
      margin-left: 12px;
      font-weight: 600;
    }

    .burger {
      display: none;
      font-size: 26px;
      color: var(--dark);
    }

    @media (max-width: 991px) {
      .links { display: none; }
      .burger { display: inline-flex; }
    }
  `,
})
export class Navbar {
  links = NAV_LINKS;
}
