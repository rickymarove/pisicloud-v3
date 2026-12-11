import { Component } from '@angular/core';
import { LOCATIONS, LocationItem } from '../../../data/site-data';

@Component({
  selector: 'app-access',
  templateUrl: './access.html',
  styleUrl: './access.css',
})
export class Access {
  protected readonly locations: readonly LocationItem[] = LOCATIONS;
}
