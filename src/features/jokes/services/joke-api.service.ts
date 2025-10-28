
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { GetJokeOptions, Joke, SubmitJokeRequest } from '../models';

/**
 * This Angular service provides a typed wrapper around the
 * JokeAPI (https://v2.jokeapi.dev/).
 */
@Injectable({ providedIn: 'root' })
export class JokeApiService {
  /** Base URL for all requests to JokeAPI */
  private readonly baseUrl = 'https://v2.jokeapi.dev';

  constructor(private http: HttpClient) {}

  /**
   * Fetch a paginated list of jokes.  The JokeAPI itself does not
   * implement offset‑based pagination; it only allows specifying
   * the `amount` of jokes to return (up to 10 per request).
   *
   * @param limit   Number of jokes to return (maximum 10 minus offset)
   * @param offset  Number of jokes to skip from the start of the result
   * @param options Additional filtering options (excluding amount and blacklistFlags)
   */
  getJokes(
    limit: number,
    offset = 0,
    options: Omit<GetJokeOptions, 'amount' | 'blacklistFlags'> = {}
  ): Observable<Joke[]> {
    // Enforce API constraint: at most 10 jokes can be requested in one call.
    const total = Math.min(limit + offset, 10);
    const requestOptions: GetJokeOptions = {
      ...options,
      amount: total,
      blacklistFlags: ['nsfw', 'religious', 'political', 'racist', 'sexist', 'explicit'],
    };
    return this.getJoke(requestOptions).pipe(
      map((result: any) => {
        const jokes: Joke[] = Array.isArray(result) ? result : [result];
        return jokes.slice(offset, offset + limit);
      })
    );
  }

  /**
   * Fetch a joke or a list of jokes.  When the `amount` option
   * is greater than one, an array of Joke objects is returned.
   * Otherwise a single Joke is returned.  All other options are
   * passed through as query parameters.
   */
  getJoke(options: GetJokeOptions = {}): Observable<Joke | Joke[]> {
    const categoryPath = this.buildCategoryPath(options.categories);
    let params = new HttpParams();
    if (options.format) {
      params = params.set('format', options.format);
    }
    if (options.blacklistFlags && options.blacklistFlags.length > 0) {
      params = params.set('blacklistFlags', options.blacklistFlags.join(','));
    }
    if (options.lang) {
      params = params.set('lang', options.lang);
    }
    if (options.idRange) {
      params = params.set('idRange', options.idRange);
    }
    if (options.contains) {
      params = params.set('contains', options.contains);
    }
    if (options.type) {
      params = params.set('type', options.type);
    }
    if (options.amount && options.amount > 1) {
      params = params.set('amount', options.amount.toString());
    }
    if (options.safeMode) {
      params = params.set('safe-mode', '');
    }
    const url = `${this.baseUrl}/joke/${categoryPath}`;
    return this.http.get<Joke | Joke[]>(url, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Fetches information about JokeAPI including version, joke
   * counts, categories, flags and supported languages.
   * Optional parameters allow requesting the response in a
   * specific format or language.
   */
  getInfo(lang?: string, format?: 'json' | 'xml' | 'yaml' | 'txt'): Observable<any> {
    let params = new HttpParams();
    if (format) {
      params = params.set('format', format);
    }
    if (lang) {
      params = params.set('lang', lang);
    }
    const url = `${this.baseUrl}/info`;
    return this.http.get(url, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Retrieves the list of available joke categories.
   */
  getCategories(lang?: string, format?: 'json' | 'xml' | 'yaml' | 'txt'): Observable<any> {
    let params = new HttpParams();
    if (format) {
      params = params.set('format', format);
    }
    if (lang) {
      params = params.set('lang', lang);
    }
    const url = `${this.baseUrl}/categories`;
    return this.http.get(url, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Returns the ISO code for a given language name.
   */
  getLanguageCode(language: string, format?: 'json' | 'xml' | 'yaml' | 'txt', lang?: string): Observable<any> {
    let params = new HttpParams();
    if (format) {
      params = params.set('format', format);
    }
    if (lang) {
      params = params.set('lang', lang);
    }
    const url = `${this.baseUrl}/langcode/${encodeURIComponent(language)}`;
    return this.http.get(url, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Retrieves supported languages and codes.
   */
  getLanguages(format?: 'json' | 'xml' | 'yaml' | 'txt', lang?: string): Observable<any> {
    let params = new HttpParams();
    if (format) {
      params = params.set('format', format);
    }
    if (lang) {
      params = params.set('lang', lang);
    }
    const url = `${this.baseUrl}/languages`;
    return this.http.get(url, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Retrieves available blacklist flags.
   */
  getFlags(format?: 'json' | 'xml' | 'yaml' | 'txt', lang?: string): Observable<any> {
    let params = new HttpParams();
    if (format) {
      params = params.set('format', format);
    }
    if (lang) {
      params = params.set('lang', lang);
    }
    const url = `${this.baseUrl}/flags`;
    return this.http.get(url, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Retrieves supported response formats.
   */
  getFormats(lang?: string): Observable<any> {
    let params = new HttpParams();
    if (lang) {
      params = params.set('lang', lang);
    }
    const url = `${this.baseUrl}/formats`;
    return this.http.get(url, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Ping endpoint ÔÇô returns "Pong!" and a timestamp.
   */
  ping(): Observable<any> {
    const url = `${this.baseUrl}/ping`;
    return this.http.get(url).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Returns a list of all available API endpoints including their
   * supported parameters and descriptions.
   */
  getEndpoints(format?: 'json' | 'xml' | 'yaml' | 'txt'): Observable<any> {
    let params = new HttpParams();
    if (format) {
      params = params.set('format', format);
    }
    const url = `${this.baseUrl}/endpoints`;
    return this.http.get(url, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Submit a joke to be reviewed and added to JokeAPI.
   */
  submitJoke(payload: SubmitJokeRequest): Observable<any> {
    const url = `${this.baseUrl}/submit`;
    return this.http.post(url, payload).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Helper that converts category input into a path segment.  The
   * API requires at least one category; if none is provided the
   * special "Any" category is used.  Multiple categories are
   * separated with commasÒÇÉ452030475103364ÔÇáL546-L559ÒÇæ.
   */
  private buildCategoryPath(categories?: string[] | string): string {
    if (!categories || (Array.isArray(categories) && categories.length === 0)) {
      return 'Any';
    }
    if (typeof categories === 'string') {
      return encodeURIComponent(categories);
    }
    return categories.map(c => encodeURIComponent(c)).join(',');
  }

  /**
   * Generic error handler for all HTTP requests.  It logs the
   * error to the console and rethrows it as an observable so
   * subscribers can react accordingly.
   */
  private handleError(error: HttpErrorResponse) {
    // In a real application you might send the error to remote
    // logging infrastructure instead of just logging it to the
    // console.  For now we log and rethrow the error.
    console.error('JokeAPI request failed:', error);
    return throwError(() => error);
  }
}
