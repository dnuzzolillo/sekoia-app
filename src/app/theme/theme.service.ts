import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'sekoia-app-theme';
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly theme = signal(false);

  readonly isDark = this.theme.asReadonly();

  constructor() {
    const initialThemeIsDark = this.resolveInitialTheme();
    this.theme.set(initialThemeIsDark);

    if (this.isBrowser) {
      this.applyTheme(initialThemeIsDark);
    }
  }

  toggleTheme(): void {
    this.setTheme(!this.theme());
  }

  setTheme(isDark: boolean): void {
    if (this.theme() === isDark) {
      return;
    }

    this.theme.set(isDark);

    if (!this.isBrowser) {
      return;
    }

    this.persistTheme(isDark);
    this.applyTheme(isDark);
  }

  private resolveInitialTheme(): boolean {
    if (!this.isBrowser) {
      return false;
    }

    const persistedTheme = window.localStorage.getItem(this.storageKey);
    if (persistedTheme === 'dark') {
      return true;
    }
    if (persistedTheme === 'light') {
      return false;
    }

    if (typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    return false;
  }

  private persistTheme(isDark: boolean): void {
    window.localStorage.setItem(this.storageKey, isDark ? 'dark' : 'light');
  }

  private applyTheme(isDark: boolean): void {
    const root = this.document.documentElement;
    const body = this.document.body;

    body.classList.toggle('theme-dark', isDark);
    body.classList.toggle('theme-light', !isDark);

    root.classList.toggle('theme-dark', isDark);
    root.classList.toggle('theme-light', !isDark);

    body.dataset['theme'] = isDark ? 'dark' : 'light';
    root.dataset['theme'] = isDark ? 'dark' : 'light';
  }
}
