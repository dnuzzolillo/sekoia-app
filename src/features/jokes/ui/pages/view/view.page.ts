import { Component, OnInit, inject } from '@angular/core';
import { SearchBarComponent } from '../../components/search-bar/search-bar.component';
import { ListJokesComponent } from '../../components/list/list-jokes.component';
import { Store } from '@ngrx/store';
import { selectJokes } from '../../../domain/store/selectors/jokes.selectors';
import { loadJokes } from '../../../domain/store/actions/jokes.actions';
import { AsyncPipe } from '@angular/common';
import { tap } from 'rxjs';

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

  readonly jokes$ = this._store.select(selectJokes).pipe(tap(console.log));

  ngOnInit(): void {
    this._store.dispatch(loadJokes({}));
  }

}
