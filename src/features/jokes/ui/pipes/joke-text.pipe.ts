import { Pipe, PipeTransform } from '@angular/core';
import { Joke } from '../../domain/models';

@Pipe({
  name: 'jokeText',
  standalone: true,
})
export class JokeTextPipe implements PipeTransform {
  transform(joke: Joke | null | undefined): string {
    if (!joke) {
      return '';
    }

    if (joke.type === 'single' && joke.joke) {
      return joke.joke.trim();
    }

    const parts: string[] = [];

    if (joke.setup) {
      parts.push(joke.setup.trim());
    }

    if (joke.delivery) {
      parts.push(joke.delivery.trim());
    }

    return parts.join(' ').trim();
  }
}
