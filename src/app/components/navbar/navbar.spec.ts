import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Navbar } from './navbar';

describe('Navbar', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the navbar', () => {
    const fixture = TestBed.createComponent(Navbar);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render brand and navigation links inside a single nav landmark', async () => {
    const fixture = TestBed.createComponent(Navbar);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('.brand')?.textContent?.trim()).toBe('PISICloud');
    expect(el.querySelectorAll('nav').length).toBe(1);
    expect(el.querySelectorAll('#site-menu a').length).toBe(5);
  });
});
