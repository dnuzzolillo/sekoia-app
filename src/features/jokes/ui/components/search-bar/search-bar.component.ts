import { Component, DestroyRef, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-jokes-search-bar',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './search-bar.component.html',
})
export class SearchBarComponent implements OnInit {
  @Output() searchTermChange = new EventEmitter<string>();

  term = '';

  private readonly destroy: DestroyRef = inject(DestroyRef);
  private readonly searchChanges$ = new Subject<string>();

  ngOnInit(): void {
    this.searchChanges$
      .pipe(
        takeUntilDestroyed(this.destroy),
        debounceTime(300),
        map((term) => term.trim()),
        distinctUntilChanged(),
      )
      .subscribe((term) => this.searchTermChange.emit(term));
  }

  onTermChange(term: string): void {
    this.searchChanges$.next(term);
  }

  onSubmit(): void {
    this.searchTermChange.emit(this.term.trim());
  }
}
