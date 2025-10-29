import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreateJokeFormComponent } from './create-joke-formt.component';

describe('CreateJokeFormComponent', () => {
  let fixture: ComponentFixture<CreateJokeFormComponent>;
  let component: CreateJokeFormComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateJokeFormComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateJokeFormComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should emit submitJoke with trimmed single joke payload when form is valid', () => {
    const submitSpy = spyOn(component.submitJoke, 'emit');

    component.form.patchValue({
      category: 'Programming',
      type: 'single',
      joke: '  A funny joke walks into a test.  ',
      lang: 'EN',
    });
    component.form.controls.flags.patchValue({ nsfw: true });

    component.onSubmit();

    expect(submitSpy).toHaveBeenCalledWith({
      formatVersion: 3,
      category: 'Programming',
      type: 'single',
      joke: 'A funny joke walks into a test.',
      flags: { nsfw: true },
      lang: 'en',
    });
  });

  it('should not emit submitJoke when joke is missing for single type', () => {
    const submitSpy = spyOn(component.submitJoke, 'emit');

    component.form.patchValue({
      type: 'single',
      joke: '   ',
    });

    component.onSubmit();

    expect(submitSpy).not.toHaveBeenCalled();
  });

  it('should emit cancel when onCancel is called', () => {
    const cancelSpy = spyOn(component.cancel, 'emit');

    component.onCancel();

    expect(cancelSpy).toHaveBeenCalled();
  });
});
