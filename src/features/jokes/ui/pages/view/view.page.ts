import { Component, OnInit, inject } from '@angular/core';
import { SearchBarComponent } from '../../components/search-bar/search-bar.component';
import { ListJokesComponent } from '../../components/list/list-jokes.component';
import { Store } from '@ngrx/store';
import { selectJokes, selectJokesErrorMessage, selectJokesLoadingStatus } from '../../../domain/store/selectors/jokes.selectors';
import * as JokesActions from '../../../domain/store/actions/jokes.actions';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-jokes-view-page',
  standalone: true,
  templateUrl: './view.page.html',
  styleUrl: './view.page.scss',
  imports: [
    SearchBarComponent,
    ListJokesComponent,
    AsyncPipe
  ]
})
export class ViewPageComponent implements OnInit {

  private readonly _store: Store = inject(Store);

  readonly jokes$ = this._store.select(selectJokes);
  readonly loading$ = this._store.select(selectJokesLoadingStatus);
  readonly error$ = this._store.select(selectJokesErrorMessage);

  ngOnInit(): void {
    this._store.dispatch(JokesActions.loadJokes({}));
  }

  onSearch(term: string): void {
    const contains = term.length > 0 ? term : undefined;
    this._store.dispatch(JokesActions.loadJokes({ contains }));
  }

}
