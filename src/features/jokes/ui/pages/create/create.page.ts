import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { SubmitJokeRequest } from '../../../domain/models';
import { JokeApiService } from '../../../domain/services/joke-api.service';
import { CreateJokeFormComponent } from '../../components/create/create-joke-formt.component';

@Component({
  selector: 'app-create-page',
  standalone: true,
  imports: [CommonModule, RouterLink, CreateJokeFormComponent],
  templateUrl: './create.page.html',
  styleUrl: './create.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreatePageComponent {
  @ViewChild(CreateJokeFormComponent) private formComponent?: CreateJokeFormComponent;

  private readonly jokeApi = inject(JokeApiService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly submitting = signal(false);
  readonly submissionError = signal<string | null>(null);
  readonly submissionSuccess = signal(false);

  onSubmit(payload: SubmitJokeRequest): void {
    if (this.submitting()) {
      return;
    }

    this.submitting.set(true);
    this.submissionError.set(null);
    this.submissionSuccess.set(false);

    this.jokeApi
      .submitJoke(payload)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.submitting.set(false)),
      )
      .subscribe({
        next: () => {
          this.submissionSuccess.set(true);
          this.formComponent?.onReset();
        },
        error: (error: unknown) => {
          const message =
            error instanceof Error && error.message.trim().length > 0
              ? error.message
              : 'Failed to submit the joke. Please try again.';
          this.submissionError.set(message);
        },
      });
  }

  onCancel(): void {
    this.router.navigate(['/']);
  }
}
