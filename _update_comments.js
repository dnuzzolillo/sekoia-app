const fs = require('fs');
const path = 'src/app/features/jokes/services/joke-api.service.ts';
let text = fs.readFileSync(path, 'utf8');

const replacements = [
  {
    description: 'file header comment',
    pattern: /^\/\*\*[\s\S]*?\*\//,
    replacement: `/**
 * Angular service that exposes helper methods for the public JokeAPI.
 * All calls return RxJS Observables so components can subscribe easily.
 */`
  },
  {
    description: 'Joke interface comment',
    pattern: /\/\*\*[\s\S]*?\*\/[\s\n]*export interface Joke/,
    replacement: `/**
 * Shape of a joke returned by JokeAPI.
 */
export interface Joke`
  },
  {
    description: 'GetJokeOptions interface comment',
    pattern: /\/\*\*[\s\S]*?\*\/[\s\n]*export interface GetJokeOptions/,
    replacement: `/**
 * Options available when requesting jokes.
 */
export interface GetJokeOptions`
  }
];

for (const rep of replacements) {
  if (!rep.pattern.test(text)) {
    throw new Error(`Pattern not found: ${rep.description}`);
  }
  text = text.replace(rep.pattern, rep.replacement);
  console.log(rep.description, 'length', text.length);
  console.log('First 200 chars:\n', text.slice(0, 200));
}
