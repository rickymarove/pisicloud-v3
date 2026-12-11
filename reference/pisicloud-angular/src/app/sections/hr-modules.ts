import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { HR_MODULES } from '../site-data';

@Component({
  selector: 'app-hr-modules',
  imports: [MatCardModule],
  template: `
    <section class="section" id="modules">
      <div class="container">
        <div class="section-head">
          <span class="section-label">INTEGRATED HR MODULES</span>
          <h2 class="section-title">Everything Your HR Team Needs.</h2>
          <p class="section-desc">
            A comprehensive set of HR tools designed to support daily operations
            and strategic workforce management.
          </p>
        </div>

        <div class="grid grid-4">
          @for (mod of modules; track mod.title) {
            <mat-card class="card" appearance="outlined">
              <mat-card-content>
                <i [class]="'bi bi-' + mod.icon"></i>
                <h5>{{ mod.title }}</h5>
                <p>{{ mod.text }}</p>
              </mat-card-content>
            </mat-card>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }

    .card {
      height: 100%;
      --mat-card-outlined-outline-color: #e1ece3;
      --mat-card-outlined-container-shape: 13px;
      transition: 0.3s;
    }

    .card:hover {
      --mat-card-outlined-outline-color: #159447;
      box-shadow: 0 12px 30px rgba(20, 50, 100, 0.08);
    }

    mat-card-content { padding: 25px !important; }

    i {
      display: block;
      margin-bottom: 18px;
      color: var(--primary);
      font-size: 27px;
    }

    h5 {
      margin: 0 0 8px;
      font-size: 16px;
      font-weight: 700;
    }

    p {
      margin: 0;
      color: var(--muted);
      font-size: 13px;
      line-height: 1.7;
    }
  `,
})
export class HrModules {
  modules = HR_MODULES;
}
