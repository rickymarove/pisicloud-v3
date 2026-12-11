import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home } from './home';

describe('Home', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the home page', () => {
    const fixture = TestBed.createComponent(Home);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should compose all eight landing page sections', async () => {
    const fixture = TestBed.createComponent(Home);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('app-hero')).toBeTruthy();
    expect(el.querySelector('app-difference')).toBeTruthy();
    expect(el.querySelector('app-infrastructure')).toBeTruthy();
    expect(el.querySelector('app-access')).toBeTruthy();
    expect(el.querySelector('app-lifecycle')).toBeTruthy();
    expect(el.querySelector('app-hr-modules')).toBeTruthy();
    expect(el.querySelector('app-benefits')).toBeTruthy();
    expect(el.querySelector('app-cta')).toBeTruthy();
  });
});
