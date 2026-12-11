import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  viewChild,
  ChangeDetectionStrategy,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { NAV_LINKS, NavLink } from '../../data/site-data';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  private readonly headerRef = viewChild<ElementRef<HTMLElement>>('header');
  private readonly innerRef = viewChild<ElementRef<HTMLElement>>('headerInner');
  private readonly menuRef = viewChild<ElementRef<HTMLElement>>('siteMenu');

  protected readonly links: readonly NavLink[] = NAV_LINKS;

  private isWide = false;
  private lastCollapsedWidth = 0;

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }

      if (
        typeof HTMLElement !== 'undefined' &&
        typeof CSS !== 'undefined' &&
        typeof CSS.escape === 'function' &&
        !Object.hasOwn(HTMLElement.prototype, 'popover')
      ) {
        void import('@oddbird/popover-polyfill').catch(() => undefined);
      }

      const header = this.headerRef()?.nativeElement;
      const inner = this.innerRef()?.nativeElement;
      const menu = this.menuRef()?.nativeElement;

      if (!header || !inner || !menu) {
        return;
      }

      this.syncLayout(header, inner, menu, true);

      if (typeof ResizeObserver === 'undefined') {
        return;
      }

      const observer = new ResizeObserver(() => {
        const currentWidth = header.getBoundingClientRect().width;
        if (this.isWide || currentWidth > this.lastCollapsedWidth) {
          this.syncLayout(header, inner, menu, false);
        }
      });

      observer.observe(header);
      observer.observe(menu);

      this.destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected onNavLinkClick(): void {
    const menu = this.menuRef()?.nativeElement;
    if (!menu || this.isWide) {
      return;
    }

    if (this.isPopoverOpen(menu) && typeof menu.hidePopover === 'function') {
      menu.hidePopover();
    }
  }

  private isPopoverOpen(menu: HTMLElement): boolean {
    try {
      return menu.matches(':popover-open');
    } catch {
      return false;
    }
  }

  private syncLayout(
    header: HTMLElement,
    inner: HTMLElement,
    menu: HTMLElement,
    forceMeasure: boolean,
  ): void {
    const wasOpen = !this.isWide && this.isPopoverOpen(menu);

    if (
      !forceMeasure &&
      !this.isWide &&
      header.getBoundingClientRect().width <= this.lastCollapsedWidth
    ) {
      return;
    }

    header.classList.add('is-measuring');
    header.classList.add('is-wide');
    menu.removeAttribute('popover');

    const fits = inner.scrollWidth <= inner.clientWidth;
    this.isWide = fits;

    if (fits) {
      this.lastCollapsedWidth = 0;
    } else {
      header.classList.remove('is-wide');
      menu.setAttribute('popover', 'auto');
      this.lastCollapsedWidth = header.getBoundingClientRect().width;

      if (wasOpen && typeof menu.showPopover === 'function') {
        menu.showPopover();
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove('is-measuring');
    });
  }
}
