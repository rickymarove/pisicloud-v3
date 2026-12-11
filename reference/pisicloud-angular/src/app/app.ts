import { Component } from '@angular/core';
import { Navbar } from './sections/navbar';
import { Hero } from './sections/hero';
import { Difference } from './sections/difference';
import { Infrastructure } from './sections/infrastructure';
import { Access } from './sections/access';
import { Lifecycle } from './sections/lifecycle';
import { HrModules } from './sections/hr-modules';
import { Benefits } from './sections/benefits';
import { Cta } from './sections/cta';
import { Footer } from './sections/footer';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Hero,
    Difference,
    Infrastructure,
    Access,
    Lifecycle,
    HrModules,
    Benefits,
    Cta,
    Footer,
  ],
  template: `
    <app-navbar />
    <main>
      <app-hero />
      <app-difference />
      <app-infrastructure />
      <app-access />
      <app-lifecycle />
      <app-hr-modules />
      <app-benefits />
      <app-cta />
    </main>
    <app-footer />
  `,
})
export class App {}
