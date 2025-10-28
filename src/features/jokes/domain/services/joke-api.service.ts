
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { Joke, SubmitJokeRequest } from '../models';

export type GetJokesDTO = {
  amount: number,
  error: unknown,
  jokes: Joke[]
}

/**
 * This Angular service provides a typed wrapper around the
 * JokeAPI (https://v2.jokeapi.dev/).
 */
@Injectable({ providedIn: 'root' })
export class JokeApiService {
  /** Base URL for all requests to JokeAPI */
  private readonly baseUrl = 'https://v2.jokeapi.dev';

  constructor(private http: HttpClient) { }

  /**
   * Fetch a list of jokes.
   */
  getJokes(): Observable<GetJokesDTO> {
    const params = new HttpParams()
      .set('amount', '10')
      .set(
        'blacklistFlags',
        ['nsfw', 'religious', 'political', 'racist', 'sexist', 'explicit'].join(',')
      );

    const url = `${this.baseUrl}/joke/Any`; // usa 'Any' para todas las categorías
    return this.http.get<GetJokesDTO>(url, { params }).pipe(
      tap((data) => console.log(data))
    );
  }


  /**
   * Submit a joke to be reviewed and added to JokeAPI.
   */
  submitJoke(payload: SubmitJokeRequest): Observable<any> {
    const url = `${this.baseUrl}/submit`;
    return this.http.post(url, payload);
  }


}
