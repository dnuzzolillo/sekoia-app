/**
 * Options for fetching jokes. All properties map directly to the query
 * parameters supported by JokeAPI.
 */
export interface GetJokeOptions {
  /**
   * One or more categories. Omit to request jokes from all categories
   * (the API uses the special "Any" category by default).
   */
  categories?: string[] | string;
  /**
   * Response format. The API defaults to JSON but also accepts XML, YAML
   * and plain text.
   */
  format?: 'json' | 'xml' | 'yaml' | 'txt';
  /**
   * Flags to blacklist. Jokes containing these flags are filtered out.
   */
  blacklistFlags?: string[];
  /**
   * ISO-639-1 language code for localized jokes.
   */
  lang?: string;
  /**
   * Range of joke IDs to include, specified as "from-to" (e.g. "10-50").
   */
  idRange?: string;
  /**
   * Substring that must be present in the joke text.
   */
  contains?: string;
  /**
   * Restrict jokes to a particular type.
   */
  type?: 'single' | 'twopart';
  /**
   * Amount of jokes to return. Values greater than one return an array.
   */
  amount?: number;
  /**
   * Safe mode disables jokes flagged as potentially offensive.
   */
  safeMode?: boolean;
}
