import { createAction, props } from '@ngrx/store';
import { Joke } from '../../models';

const actionSource = '[Jokes/API]';

export const loadJokes = createAction(
  `${actionSource} Load Jokes`,
  props<{
    offset?: number;
    contains?: string;
  }>(),
);

export const loadJokesSuccess = createAction(
  `${actionSource} Load Jokes Success`,
  props<{ jokes: Joke[] }>(),
);

export const loadJokesFailure = createAction(
  `${actionSource} Load Jokes Failure`,
  props<{ error: string }>(),
);
