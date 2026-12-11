import { TestBed } from '@angular/core/testing';
import { Difference } from './difference';

describe('Difference', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Difference],
    }).compileComponents();
  });

  it('should create the difference section', () => {
    const fixture = TestBed.createComponent(Difference);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render all four differentiator cards', async () => {
    const fixture = TestBed.createComponent(Difference);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('article').length).toBe(4);
    expect(el.textContent).toContain('Dedicated Resources');
  });
});
