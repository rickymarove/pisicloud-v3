import { TestBed } from '@angular/core/testing';
import { Benefits } from './benefits';

describe('Benefits', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Benefits],
    }).compileComponents();
  });

  it('should create the benefits section', () => {
    const fixture = TestBed.createComponent(Benefits);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render all four benefit cards', async () => {
    const fixture = TestBed.createComponent(Benefits);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('article').length).toBe(4);
    expect(el.textContent).toContain('Cloud Benefits');
  });
});
