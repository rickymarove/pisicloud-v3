import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CONTACT_EMAIL } from '../../../data/site-data';

@Component({
  selector: 'app-cta',
  templateUrl: './cta.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './cta.css',
})
export class Cta {
  protected readonly email = CONTACT_EMAIL;
}
