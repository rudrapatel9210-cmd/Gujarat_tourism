import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([]), provideHttpClient()],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render navigation shell and Gujarat Tourism branding', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-navbar')).toBeTruthy();
    expect(compiled.querySelector('app-footer')).toBeTruthy();
    expect(compiled.querySelector('app-navbar .brand-logo img')?.getAttribute('src')).toBe(
      '/assets/logo/gujarat-tourism-logo.png'
    );
    expect(compiled.querySelector('app-footer .footer-brand img')?.getAttribute('src')).toBe(
      '/assets/logo/gujarat-tourism-logo.png'
    );
    expect(compiled.textContent).toContain('GUJARAT');
    expect(compiled.textContent).toContain('TOURISM & TRAVEL');
  });
});
