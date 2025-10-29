import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { SearchBarComponent } from './search-bar.component';

describe('SearchBarComponent', () => {
  let fixture: ComponentFixture<SearchBarComponent>;
  let component: SearchBarComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchBarComponent, RouterTestingModule],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchBarComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should emit trimmed term on submit', () => {
    const searchSpy = spyOn(component.search, 'emit');

    component.term = '  punchline ';
    component.onSubmit();

    expect(searchSpy).toHaveBeenCalledWith('punchline');
  });

  it('should debounce and emit trimmed term changes', async () => {
    const searchSpy = spyOn(component.search, 'emit');

    fixture.detectChanges();
    component.onTermChange('   setup ');

    await new Promise((resolve) => setTimeout(resolve, 350));

    expect(searchSpy).toHaveBeenCalledWith('setup');
  });
});
