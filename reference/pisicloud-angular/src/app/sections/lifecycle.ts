import { Component } from '@angular/core';
import { LIFECYCLE } from '../site-data';

@Component({
  selector: 'app-lifecycle',
  template: `
    <section class="section section-light">
      <div class="container">
        <div class="section-head">
          <span class="section-label">COMPLETE HR MANAGEMENT</span>
          <h2 class="section-title">Manage the Entire Employee Lifecycle.</h2>
          <p class="section-desc">
            From the first recruitment process to the final employee offboarding
            process, PISICloud brings your HR operations together in one
            integrated platform.
          </p>
        </div>

        <div class="grid grid-6">
          @for (step of steps; track step.title) {
            <div class="item">
              <div class="icon"><i [class]="'bi bi-' + step.icon"></i></div>
              <h5>{{ step.title }}</h5>
              <p>{{ step.text }}</p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }

    .item {
      padding: 25px 12px;
      text-align: center;
    }

    .icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 75px;
      height: 75px;
      margin: 0 auto 20px;
      border-radius: 50%;
      background: #fff;
      color: var(--primary);
      box-shadow: 0 8px 25px rgba(20, 50, 100, 0.08);
      font-size: 30px;
    }

    h5 {
      margin: 0 0 6px;
      font-size: 15px;
      font-weight: 700;
    }

    p {
      margin: 0;
      color: var(--muted);
      font-size: 12px;
    }
  `,
})
export class Lifecycle {
  steps = LIFECYCLE;
}
