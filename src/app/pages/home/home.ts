import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Access } from '../../components/home/access/access';
import { Benefits } from '../../components/home/benefits/benefits';
import { Cta } from '../../components/home/cta/cta';
import { Difference } from '../../components/home/difference/difference';
import { Hero } from '../../components/home/hero/hero';
import { HrModules } from '../../components/home/hr-modules/hr-modules';
import { Infrastructure } from '../../components/home/infrastructure/infrastructure';
import { Lifecycle } from '../../components/home/lifecycle/lifecycle';

@Component({
  selector: 'app-home',
  imports: [Hero, Difference, Infrastructure, Access, Lifecycle, HrModules, Benefits, Cta],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.css',
})
export class Home {}
