/**
 * JokeApiService
 *
 * This Angular service provides a typed wrapper around the public
 * JokeAPI (https://v2.jokeapi.dev/).  The API delivers jokes in a
 * variety of formats and allows extensive filtering via URL
 * parameters.  The service exposes a handful of convenience
 * methods that return RxJS Observables.  Consumers of the service
 * can subscribe to these Observables to receive data or handle
 * errors.
 *
 * Because the underlying API does not require authentication or
 * tokens, requests can be made directly from the browser.  Rate
 * limiting (120 requests per minute for most endpoints, 5 for joke
 * submissions) is enforced server‘«Êside.  See the official
 * documentation for details on parameters and limits.
 */

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

/**
 * Interface describing the shape of a joke returned by the API.
 * A joke may be of type "single" or "twopart".  For single jokes
 * the `joke` property will be set.  For two‘«Êpart jokes the `setup`
 * and `delivery` properties will be populated instead“«…452030475103364‘«·L323-L340“«Ê.
 */
export interface Joke {
  category: string;
  type: 'single' | 'twopart';
  joke?: string;
  setup?: string;
  delivery?: string;
  flags: {
    nsfw: boolean;
    religious: boolean;
    political: boolean;
    racist: boolean;
    sexist: boolean;
    explicit: boolean;
  };
  id: number;
  lang: string;
}

/**
 * Options for fetching jokes.  Most of these map directly to
 * query parameters described in the API documentation.
 */
export interface GetJokeOptions {
  /**
   * One or more categories.  If omitted the API uses the
   * special "Any" category which includes all jokes.  Multiple
   * categories can be provided as an array ‘«Ù they will be
   * comma‘«Êdelimited in the URL.
   */
  categories?: string[] | string;
  /**
   * Response format ‘«Ù defaults to JSON.  Other valid formats are
   * 'xml', 'yaml' and 'txt'“«…452030475103364‘«·L239-L259“«Ê.
   */
  format?: 'json' | 'xml' | 'yaml' | 'txt';
  /**
   * Flags to blacklist.  Specifying flags causes jokes matching
   * those flags to be filtered out.
   */
  blacklistFlags?: string[];
  /**
   * ISO-·639‘«Ê1 language code.  If provided the API will attempt to
   * return jokes in the specified language“«…452030475103364‘«·L292-L319“«Ê.
   */
  lang?: string;
  /**
   * Range of joke IDs to include, specified as a string "from‘«Êto"
   * (e.g. "10-50").  The API will only serve jokes whose IDs lie
   * within that range.
   */
  idRange?: string;
  /**
   * Substring that must be contained in the joke text“«…452030475103364‘«·L344-L349“«Ê.
   */
  contains?: string;
  /**
   * Restrict jokes to a particular type.  When not specified both
   * single and two‘«Êpart jokes are returned.
   */
  type?: 'single' | 'twopart';
  /**
   * Amount of jokes to return.  If greater than 1 the API will
   * return an array of jokes rather than a single joke.  The
   * maximum allowed value is 10.
   */
  amount?: number;
  /**
   * Safe mode disables jokes that are marked as potentially
   * offensive.  The parameter is sent as a value‘«Êless
   * flag to the API and doesn't accept a value.
   */
  safeMode?: boolean;
}

/**
 * Payload for submitting a joke.  Submissions are currently
 * disabled on the API (refer to the documentation for
 * details“«…452030475103364‘«·L190-L220“«Ê), but the method is provided here
 * for completeness.
 */
export interface SubmitJokeRequest {
  formatVersion: number;
  category: string;
  type: 'single' | 'twopart';
  joke?: string;
  setup?: string;
  delivery?: string;
  flags?: {
    nsfw?: boolean;
    religious?: boolean;
    political?: boolean;
    racist?: boolean;
    sexist?: boolean;
    explicit?: boolean;
  };
  lang?: string;
}

@Injectable({ providedIn: 'root' })
export class JokeApiService {
  /** Base URL for all requests to JokeAPI */
  private readonly baseUrl = 'https://v2.jokeapi.dev';

  constructor(private http: HttpClient) {}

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
      // The safe-mode parameter is valueless.  Angular strips
      // undefined values so we set it to an empty string.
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
   * Returns the ISO-·639‘«Ê1 code for a given language name.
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
   * Retrieves supported languages and codes“«…452030475103364‘«·L638-L654“«Ê.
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
   * Ping endpoint ‘«Ù returns "Pong!" and a timestamp.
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
   * Submit a joke to be reviewed and added to JokeAPI.  Note that
   * the API currently disables joke submissions.  If
   * submissions become available in the future this method will
   * send the payload as JSON.  Only the JSON format is accepted
   * for submissions, irrespective of the `format` parameter.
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
   * separated with commas“«…452030475103364‘«·L546-L559“«Ê.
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
