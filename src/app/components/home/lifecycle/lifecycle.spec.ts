import { TestBed } from '@angular/core/testing';
import { Lifecycle } from './lifecycle';

describe('Lifecycle', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lifecycle],
    }).compileComponents();
  });

  it('should create the lifecycle section', () => {
    const fixture = TestBed.createComponent(Lifecycle);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render all six lifecycle stages', async () => {
    const fixture = TestBed.createComponent(Lifecycle);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('h5').length).toBe(6);
    expect(el.textContent).toContain('Recruitment');
    expect(el.textContent).toContain('Offboarding');
  });
});
