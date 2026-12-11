import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY_NAME, CONTACT_EMAIL, NAV_LINKS, NavLink } from '../../data/site-data';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly links: readonly NavLink[] = NAV_LINKS;
  protected readonly email = CONTACT_EMAIL;
  protected readonly company = COMPANY_NAME;
  protected readonly year = new Date().getFullYear();
}
