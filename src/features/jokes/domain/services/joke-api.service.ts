
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Joke, SubmitJokeRequest } from '../models';

export type GetJokesDTO = {
  amount: number;
  error: boolean;
  jokes: Joke[];
  message?: string;
  causedBy?: string[];
  additionalInfo?: string;
};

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
  getJokes(options?: { amount?: number; contains?: string }): Observable<GetJokesDTO> {
    const amount = options?.amount && options.amount > 0 ? options.amount : 10;
    const trimmedContains = options?.contains?.trim() ?? '';

    let params = new HttpParams()
      .set('amount', amount.toString())
      .set(
        'blacklistFlags',
        ['nsfw', 'religious', 'political', 'racist', 'sexist', 'explicit'].join(',')
      );

    if (trimmedContains.length > 0) {
      params = params.set('contains', trimmedContains);
    }

    const resolveMessage = (payload: unknown): string | null => {
      if (!payload) {
        return null;
      }
      if (typeof payload === 'string') {
        return payload.trim().length > 0 ? payload.trim() : null;
      }
      if (typeof payload === 'object') {
        const { message, causedBy, additionalInfo } = payload as {
          message?: unknown;
          causedBy?: unknown;
          additionalInfo?: unknown;
        };
        if (typeof message === 'string' && message.trim().length > 0) {
          return message.trim();
        }
        if (Array.isArray(causedBy)) {
          const first = causedBy.find((item) => typeof item === 'string' && item.trim().length > 0);
          if (typeof first === 'string') {
            return first.trim();
          }
        }
        if (typeof additionalInfo === 'string' && additionalInfo.trim().length > 0) {
          return additionalInfo.trim();
        }
      }
      return null;
    };

    const fallbackMessage = 'Failed to load jokes';
    const url = `${this.baseUrl}/joke/Any`;

    return this.http.get<GetJokesDTO>(url, { params }).pipe(
      map((response) => {
        if (response.error) {
          const message = resolveMessage(response) ?? fallbackMessage;
          throw new Error(message);
        }
        return response;
      }),
      catchError((error: unknown) => {
        if (error instanceof HttpErrorResponse) {
          const message = resolveMessage(error.error) ?? fallbackMessage;
          return throwError(() => new Error(message));
        }
        if (error instanceof Error) {
          return throwError(() => error);
        }
        return throwError(() => new Error(fallbackMessage));
      })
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
