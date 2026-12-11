import { Component, ChangeDetectionStrategy } from '@angular/core';
import { HR_MODULES, IconText } from '../../../data/site-data';

@Component({
  selector: 'app-hr-modules',
  templateUrl: './hr-modules.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './hr-modules.css',
})
export class HrModules {
  protected readonly modules: readonly IconText[] = HR_MODULES;
}
