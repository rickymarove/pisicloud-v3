import { TestBed } from '@angular/core/testing';
import { Infrastructure } from './infrastructure';

describe('Infrastructure', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Infrastructure],
    }).compileComponents();
  });

  it('should create the infrastructure section', () => {
    const fixture = TestBed.createComponent(Infrastructure);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render architecture cards and custom module items', async () => {
    const fixture = TestBed.createComponent(Infrastructure);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('section#infrastructure')).toBeTruthy();
    expect(el.querySelector('#custom-module')).toBeTruthy();
    expect(el.querySelectorAll('#custom-module h5').length).toBe(6);
  });
});
