import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import * as JokesActions from '../../../domain/store/actions/jokes.actions';
import { ViewPageComponent } from './view.page';

describe('ViewPageComponent', () => {
  let fixture: ComponentFixture<ViewPageComponent>;
  let component: ViewPageComponent;
  let store: MockStore;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewPageComponent, RouterTestingModule],
      providers: [provideZonelessChangeDetection(), provideMockStore({})]
    }).compileComponents();

    fixture = TestBed.createComponent(ViewPageComponent);
    component = fixture.componentInstance;
    store = TestBed.inject(MockStore);
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should dispatch loadJokes on init', () => {
    const dispatchSpy = spyOn(store, 'dispatch');

    fixture.detectChanges();

    expect(dispatchSpy).toHaveBeenCalledWith(JokesActions.loadJokes({}));
  });

  it('should dispatch loadJokes with search term when onSearch is called', () => {
    const dispatchSpy = spyOn(store, 'dispatch');

    component.onSearch(' knock knock ');

    expect(dispatchSpy).toHaveBeenCalledWith(
      JokesActions.loadJokes({ contains: ' knock knock ' })
    );
  });

  it('should dispatch loadJokes with undefined contains when search term is empty', () => {
    const dispatchSpy = spyOn(store, 'dispatch');

    component.onSearch('');

    expect(dispatchSpy).toHaveBeenCalledWith(JokesActions.loadJokes({ contains: undefined }));
  });
});
