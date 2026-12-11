import { Component, ChangeDetectionStrategy } from '@angular/core';
import { IconText, LIFECYCLE } from '../../../data/site-data';

@Component({
  selector: 'app-lifecycle',
  templateUrl: './lifecycle.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './lifecycle.css',
})
export class Lifecycle {
  protected readonly steps: readonly IconText[] = LIFECYCLE;
}
