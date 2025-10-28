/**
 * Payload for submitting a joke to JokeAPI for moderation.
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
