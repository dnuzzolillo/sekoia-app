import { createSelector } from '@ngrx/store';
import {
  selectAllJokes,
  selectJokesError,
  selectJokesLoading
} from '../reducers/jokes.reducer';

export const selectJokes = selectAllJokes;
export const selectJokesLoadingStatus = selectJokesLoading;
export const selectJokesErrorMessage = selectJokesError;

export const selectHasJokes = createSelector(
  selectAllJokes,
  (jokes) => jokes.length > 0
);
