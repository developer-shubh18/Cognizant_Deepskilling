import { SimpleChange } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { Course } from '../../models/course.model';
import { CourseCardComponent } from './course-card.component';

describe('CourseCardComponent (Hands-On 10)', () => {
  let component: CourseCardComponent;
  let fixture: ComponentFixture<CourseCardComponent>;

  const mockCourse: Course = {
    id: 101,
    code: 'CS101',
    title: 'Data Structures & Algorithms',
    name: 'Data Structures & Algorithms',
    department: 'Computer Science',
    instructor: 'Dr. Alan Turing',
    credits: 4,
    capacity: 30,
    enrolledCount: 20,
    level: 'Intermediate',
    schedule: 'Mon/Wed 09:00 AM',
    description: 'Core concepts of algorithms and complex data structures.',
    gradeStatus: 'passed'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseCardComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(CourseCardComponent);
    component = fixture.componentInstance;
    component.course = mockCourse;
    fixture.detectChanges();
  });

  it('should create CourseCardComponent instance', () => {
    expect(component).toBeTruthy();
  });

  it('should render course title in h3 tag via @Input', () => {
    const h3Element = fixture.debugElement.query(By.css('h3')).nativeElement as HTMLElement;
    expect(h3Element.textContent).toContain('Data Structures & Algorithms');
  });

  it('should emit enrollRequested @Output event with course ID when Enroll button is clicked', () => {
    spyOn(component.enrollRequested, 'emit');
    const buttons = fixture.debugElement.queryAll(By.css('button'));
    const enrollButton = buttons.find(b => b.nativeElement.textContent.includes('Enroll Now')) || buttons[buttons.length - 1];
    enrollButton.nativeElement.click();
    fixture.detectChanges();
    expect(component.enrollRequested.emit).toHaveBeenCalledWith(101);
  });

  it('should log console message when ngOnChanges is called', () => {
    spyOn(console, 'log');
    component.ngOnChanges({
      course: new SimpleChange(null, mockCourse, true)
    });
    expect(console.log).toHaveBeenCalledWith('CourseCardComponent input changed:', jasmine.any(Object));
  });

  it('should toggle details expansion state', () => {
    expect(component.isExpanded).toBeFalse();
    component.toggleExpand();
    expect(component.isExpanded).toBeTrue();
  });
});
