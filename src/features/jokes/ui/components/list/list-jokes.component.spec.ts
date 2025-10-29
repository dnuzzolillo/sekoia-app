import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Joke } from '../../../domain/models';
import { ListJokesComponent } from './list-jokes.component';

describe('ListJokesComponent', () => {
  let fixture: ComponentFixture<ListJokesComponent>;
  let component: ListJokesComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListJokesComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(ListJokesComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should show loading indicator when loading', () => {
    component.loading = true;
    fixture.detectChanges();

    const loadingElement = fixture.nativeElement.querySelector('.loading-indicator');
    expect(loadingElement).toBeTruthy();
  });

  it('should render a list of jokes when provided', () => {
    const jokes: Joke[] = [
      {
        id: 1,
        category: 'Programming',
        type: 'single',
        joke: 'Why do programmers prefer dark mode? Because light attracts bugs.',
        flags: {
          nsfw: false,
          religious: false,
          political: false,
          racist: false,
          sexist: false,
          explicit: false,
        },
        lang: 'en',
      },
    ];

    component.jokes = jokes;
    fixture.detectChanges();

    const items = fixture.nativeElement.querySelectorAll('li[role="listitem"]');
    expect(items.length).toBe(1);
  });
});
