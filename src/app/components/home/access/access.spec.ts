import { TestBed } from '@angular/core/testing';
import { Access } from './access';

describe('Access', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Access],
    }).compileComponents();
  });

  it('should create the access section', () => {
    const fixture = TestBed.createComponent(Access);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render three location cards with lazy-loaded images', async () => {
    const fixture = TestBed.createComponent(Access);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('section#access')).toBeTruthy();
    const images = el.querySelectorAll('img');
    expect(images.length).toBe(3);
    images.forEach((img) => {
      expect(img.getAttribute('loading')).toBe('lazy');
      expect(img.getAttribute('fetchpriority')).toBeNull();
    });
  });
});
