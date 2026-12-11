import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HERO_STATS, HeroStat } from '../../../data/site-data';

@Component({
  selector: 'app-hero',
  imports: [RouterLink],
  templateUrl: './hero.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly stats: readonly HeroStat[] = HERO_STATS;
}
