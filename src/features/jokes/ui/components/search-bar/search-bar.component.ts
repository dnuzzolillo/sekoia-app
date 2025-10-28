import { Component, DestroyRef, EventEmitter, inject, OnDestroy, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged, map, takeUntil } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';


@Component({
  selector: 'app-jokes-search-bar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './search-bar.component.html'
})
export class SearchBarComponent implements OnInit {
  @Output() search = new EventEmitter<string>();

  term = '';

  private readonly destroy: DestroyRef = inject(DestroyRef);
  private readonly searchChanges$ = new Subject<string>();

  ngOnInit(): void {
    this.searchChanges$
      .pipe(
        takeUntilDestroyed(this.destroy),
        debounceTime(300),
        map((term) => term.trim()),
        distinctUntilChanged()
      )
      .subscribe((term) => this.search.emit(term))
  }

  onTermChange(term: string): void {
    this.searchChanges$.next(term);
  }

  onSubmit(): void {
    this.search.emit(this.term.trim());
  }
}
