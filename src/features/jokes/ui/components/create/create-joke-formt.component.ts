import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  EventEmitter,
  Input,
  Output,
  inject
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { SubmitJokeRequest } from '../../../domain/models';

type JokeType = SubmitJokeRequest['type'];

interface LanguageOption {
  code: string;
  label: string;
}

@Component({
  selector: 'app-create-joke-form',
  standalone: true,
  templateUrl: './create-joke-formt.component.html',
  imports: [CommonModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CreateJokeFormComponent {
  @Input() submitting = false;

  @Output() readonly submitJoke = new EventEmitter<SubmitJokeRequest>();
  @Output() readonly cancel = new EventEmitter<void>();

  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);

  readonly typeOptions: JokeType[] = ['single', 'twopart'];

  readonly categoryOptions: string[] = [
    'Any',
    'Programming',
    'Misc',
    'Dark',
    'Pun',
    'Spooky',
    'Christmas'
  ];

  readonly languageOptions: LanguageOption[] = [
    { code: 'en', label: 'English' },
    { code: 'de', label: 'German' },
    { code: 'es', label: 'Spanish' },
    { code: 'fr', label: 'French' },
    { code: 'cs', label: 'Czech' },
    { code: 'pt', label: 'Portuguese' }
  ];

  readonly flagOptions: Array<{
    key: keyof NonNullable<SubmitJokeRequest['flags']>;
    label: string;
  }> = [
    { key: 'nsfw', label: 'NSFW' },
    { key: 'religious', label: 'Religious' },
    { key: 'political', label: 'Political' },
    { key: 'racist', label: 'Racist' },
    { key: 'sexist', label: 'Sexist' },
    { key: 'explicit', label: 'Explicit' }
  ];

  readonly form = this.fb.nonNullable.group({
    formatVersion: this.fb.nonNullable.control(3, [
      Validators.required,
      Validators.min(1),
      Validators.max(3)
    ]),
    category: this.fb.nonNullable.control('Any', [
      Validators.required,
      Validators.maxLength(60)
    ]),
    type: this.fb.nonNullable.control<JokeType>('single', [Validators.required]),
    joke: this.fb.nonNullable.control('', [
      Validators.required,
      Validators.minLength(10),
      Validators.maxLength(600)
    ]),
    setup: this.fb.nonNullable.control('', [Validators.maxLength(400)]),
    delivery: this.fb.nonNullable.control('', [Validators.maxLength(400)]),
    flags: this.fb.nonNullable.group({
      nsfw: false,
      religious: false,
      political: false,
      racist: false,
      sexist: false,
      explicit: false
    }),
    lang: this.fb.nonNullable.control('en', [
      Validators.required,
      Validators.pattern(/^[a-z]{2}$/i)
    ])
  });

  constructor() {
    const typeControl = this.form.controls.type;
    this.updateTypeValidators(typeControl.value);
    typeControl.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((type) => this.updateTypeValidators(type));
  }

  get showSingleFields(): boolean {
    return this.form.controls.type.value === 'single';
  }

  get showTwoPartFields(): boolean {
    return this.form.controls.type.value === 'twopart';
  }

  isInvalid(
    controlName: 'category' | 'joke' | 'setup' | 'delivery' | 'formatVersion' | 'lang'
  ): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.touched || control.dirty);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const rawValue = this.form.getRawValue();
    const type = rawValue.type;

    if (type === 'single') {
      const trimmed = rawValue.joke.trim();
      if (!trimmed) {
        this.form.controls.joke.setErrors({ required: true });
        return;
      }
    }

    if (type === 'twopart') {
      let hasError = false;
      const setupTrimmed = rawValue.setup.trim();
      const deliveryTrimmed = rawValue.delivery.trim();

      if (!setupTrimmed) {
        this.form.controls.setup.setErrors({ required: true });
        hasError = true;
      }

      if (!deliveryTrimmed) {
        this.form.controls.delivery.setErrors({ required: true });
        hasError = true;
      }

      if (hasError) {
        return;
      }
    }

    const formatVersion = Number(rawValue.formatVersion) || 3;

    const trimmedFlags = Object.entries(rawValue.flags).reduce<
      NonNullable<SubmitJokeRequest['flags']>
    >((acc: Record<string, boolean>, [key, value]) => {
      if (value) {
        acc[key as keyof SubmitJokeRequest['flags']] = true;
      }
      return acc;
    }, {});

    const payload: SubmitJokeRequest = {
      formatVersion,
      category: rawValue.category.trim(),
      type,
      ...(type === 'single'
        ? { joke: rawValue.joke.trim() }
        : {
            setup: rawValue.setup.trim(),
            delivery: rawValue.delivery.trim()
          })
    };

    if (Object.keys(trimmedFlags).length > 0) {
      payload.flags = trimmedFlags;
    }

    const language = rawValue.lang.trim().toLowerCase();
    if (language) {
      payload.lang = language;
    }

    this.submitJoke.emit(payload);
  }

  onReset(): void {
    this.form.reset({
      formatVersion: 3,
      category: 'Any',
      type: 'single',
      joke: '',
      setup: '',
      delivery: '',
      flags: {
        nsfw: false,
        religious: false,
        political: false,
        racist: false,
        sexist: false,
        explicit: false
      },
      lang: 'en'
    });
    this.form.markAsPristine();
    this.form.markAsUntouched();
    this.updateTypeValidators('single');
  }

  onCancel(): void {
    this.cancel.emit();
  }

  private updateTypeValidators(type: JokeType): void {
    const jokeControl = this.form.controls.joke;
    const setupControl = this.form.controls.setup;
    const deliveryControl = this.form.controls.delivery;

    if (type === 'single') {
      jokeControl.setValidators([
        Validators.required,
        Validators.minLength(10),
        Validators.maxLength(600)
      ]);
      setupControl.setValidators([Validators.maxLength(400)]);
      deliveryControl.setValidators([Validators.maxLength(400)]);
      this.form.patchValue({ setup: '', delivery: '' }, { emitEvent: false });
    } else {
      jokeControl.setValidators([Validators.maxLength(600)]);
      setupControl.setValidators([
        Validators.required,
        Validators.minLength(4),
        Validators.maxLength(400)
      ]);
      deliveryControl.setValidators([
        Validators.required,
        Validators.minLength(4),
        Validators.maxLength(400)
      ]);
      this.form.patchValue({ joke: '' }, { emitEvent: false });
    }

    jokeControl.updateValueAndValidity({ emitEvent: false });
    setupControl.updateValueAndValidity({ emitEvent: false });
    deliveryControl.updateValueAndValidity({ emitEvent: false });
  }
}
