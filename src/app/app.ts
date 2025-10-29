import { Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from './theme/theme.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('sekoia-app');
  private readonly themeService = inject(ThemeService);

  protected readonly isDarkTheme = computed(() => this.themeService.isDark());
  protected readonly themeToggleIcon = computed(() =>
    this.themeService.isDark() ? 'light_mode' : 'dark_mode',
  );
  protected readonly themeToggleLabel = computed(() =>
    this.themeService.isDark() ? 'Switch to light mode' : 'Switch to dark mode',
  );

  protected toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
