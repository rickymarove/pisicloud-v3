import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ARCHITECTURE, CONTACT_EMAIL, CUSTOM_MODULES, IconText } from '../../../data/site-data';

@Component({
  selector: 'app-infrastructure',
  templateUrl: './infrastructure.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './infrastructure.css',
})
export class Infrastructure {
  protected readonly architecture: readonly IconText[] = ARCHITECTURE;
  protected readonly customModules: readonly IconText[] = CUSTOM_MODULES;
  protected readonly email = CONTACT_EMAIL;
}
