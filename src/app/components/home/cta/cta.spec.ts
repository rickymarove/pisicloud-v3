import { TestBed } from '@angular/core/testing';
import { Cta } from './cta';

describe('Cta', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cta],
    }).compileComponents();
  });

  it('should create the CTA section', () => {
    const fixture = TestBed.createComponent(Cta);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render pricing and mailto contact link', async () => {
    const fixture = TestBed.createComponent(Cta);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('section#contact')).toBeTruthy();
    expect(el.textContent).toContain('IDR 2,500,000');
    const link = el.querySelector('a');
    expect(link?.getAttribute('href')).toContain('mailto:hello@inforsys.co.id');
  });
});
