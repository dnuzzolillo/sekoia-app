import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { JokeApiService } from '../../services/joke-api.service';
import * as JokesActions from '../actions/jokes.actions';

@Injectable()
export class JokesEffects {
  readonly loadJokes$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JokesActions.loadJokes),
      switchMap(({ offset, contains }) => {
        const safeLimit = 10;
        const safeOffset = typeof offset === 'number' && offset >= 0 ? offset : 0;
        const options = contains ? { contains } : {};
        return this.jokeApiService.getJokes(safeLimit, safeOffset, options).pipe(
          map((jokes) => JokesActions.loadJokesSuccess({ jokes })),
          catchError((error) =>
            of(JokesActions.loadJokesFailure({ error: this.toErrorMessage(error) }))
          )
        );
      })
    )
  );

  constructor(
    private readonly actions$: Actions,
    private readonly jokeApiService: JokeApiService
  ) {}

  private toErrorMessage(error: unknown): string {
    if (error instanceof Error && error.message) {
      return error.message;
    }
    if (typeof error === 'string') {
      return error;
    }
    if (error && typeof error === 'object') {
      const maybeMessage = (error as { message?: unknown }).message;
      if (typeof maybeMessage === 'string' && maybeMessage.length > 0) {
        return maybeMessage;
      }
    }
    return 'Failed to load jokes';
  }
}
