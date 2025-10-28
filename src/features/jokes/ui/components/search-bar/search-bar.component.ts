import { Component, EventEmitter, OnDestroy, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';

@Component({
  selector: 'app-jokes-search-bar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './search-bar.component.html'
})
export class SearchBarComponent implements OnDestroy {
  @Output() search = new EventEmitter<string>();

  term = '';
  private readonly searchChanges$ = new Subject<string>();
  private readonly subscription = new Subscription();

  constructor() {
    this.subscription.add(
      this.searchChanges$
        .pipe(
          debounceTime(300),
          map((term) => term.trim()),
          distinctUntilChanged()
        )
        .subscribe((term) => this.search.emit(term))
    );
  }

  onTermChange(term: string): void {
    this.searchChanges$.next(term);
  }

  onSubmit(): void {
    this.search.emit(this.term.trim());
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
