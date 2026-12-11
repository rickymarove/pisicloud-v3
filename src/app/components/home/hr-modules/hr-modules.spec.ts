import { TestBed } from '@angular/core/testing';
import { HrModules } from './hr-modules';

describe('HrModules', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HrModules],
    }).compileComponents();
  });

  it('should create the HR modules section', () => {
    const fixture = TestBed.createComponent(HrModules);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render all eight HR module cards', async () => {
    const fixture = TestBed.createComponent(HrModules);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('section#modules')).toBeTruthy();
    expect(el.querySelectorAll('article').length).toBe(8);
  });
});
