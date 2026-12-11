import { Component } from '@angular/core';
import { DIFFERENCES, IconText } from '../../../data/site-data';

@Component({
  selector: 'app-difference',
  templateUrl: './difference.html',
  styleUrl: './difference.css',
})
export class Difference {
  protected readonly items: readonly IconText[] = DIFFERENCES;
}
