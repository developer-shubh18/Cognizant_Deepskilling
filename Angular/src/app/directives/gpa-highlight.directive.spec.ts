import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GpaHighlightDirective } from './gpa-highlight.directive';

@Component({
  standalone: true,
  imports: [GpaHighlightDirective],
  template: `<span [appGpaHighlight]="gpaVal">GPA Test</span>`
})
class TestComponent {
  gpaVal = 3.9;
}

describe('GpaHighlightDirective (Hands-On 10 Unit Tests)', () => {
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestComponent]
    });
    fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
  });

  it('should create host element with directive applied', () => {
    const spanEl: HTMLElement = fixture.nativeElement.querySelector('span');
    expect(spanEl).toBeTruthy();
    expect(spanEl.style.fontWeight).toBe('700');
  });
});
