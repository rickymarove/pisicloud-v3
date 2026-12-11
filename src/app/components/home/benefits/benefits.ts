import { Component } from '@angular/core';
import { BENEFITS, IconText } from '../../../data/site-data';

@Component({
  selector: 'app-benefits',
  templateUrl: './benefits.html',
  styleUrl: './benefits.css',
})
export class Benefits {
  protected readonly items: readonly IconText[] = BENEFITS;
}
