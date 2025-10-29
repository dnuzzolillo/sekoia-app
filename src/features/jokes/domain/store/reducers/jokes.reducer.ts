import { createFeature, createReducer, on } from '@ngrx/store';
import { Joke } from '../../models';
import * as JokesActions from '../actions/jokes.actions';

export const jokesFeatureKey = 'jokes';

export interface JokesState {
  loading: boolean;
  jokes: Joke[];
  error: string | null;
}

export const initialState: JokesState = {
  loading: false,
  jokes: [],
  error: null,
};

const reducerInternal = createReducer(
  initialState,
  on(JokesActions.loadJokes, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(JokesActions.loadJokesSuccess, (state, { jokes }) => ({
    ...state,
    loading: false,
    jokes,
  })),
  on(JokesActions.loadJokesFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
);

export const jokesFeature = createFeature({
  name: jokesFeatureKey,
  reducer: reducerInternal,
});

export const {
  name,
  reducer,
  selectJokesState,
  selectLoading: selectJokesLoading,
  selectJokes: selectAllJokes,
  selectError: selectJokesError,
} = jokesFeature;
