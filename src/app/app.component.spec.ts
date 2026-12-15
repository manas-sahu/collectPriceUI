import { TestBed } from '@angular/core/testing';
import { AppModule } from './app.module';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppModule] }).compileComponents();
  });

  it('renders the price columns and supports an empty catalog', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.componentInstance.dataSource.data = [];
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('th').length).toBe(5);
    expect(fixture.nativeElement.textContent).toContain('No data matching');
  });

  it('connects the paginator and sort controls', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const app = fixture.componentInstance;
    expect(app.dataSource.paginator).toBe(app.paginator);
    expect(app.dataSource.sort).toBe(app.sort);
  });

  it('normalizes filter text', () => {
    const app = TestBed.createComponent(AppComponent).componentInstance;
    const input = document.createElement('input');
    input.value = '  Book  ';
    input.addEventListener('input', event => app.applyFilter(event));
    input.dispatchEvent(new Event('input'));
    expect(app.dataSource.filter).toBe('book');
  });
});
