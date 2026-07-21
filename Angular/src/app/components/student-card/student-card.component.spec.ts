import { ComponentFixture, TestBed } from '@angular/core';
import { provideRouter } from '@angular/router';
import { StudentCardComponent } from './student-card.component';
import { Student } from '../../models/student.model';

describe('StudentCardComponent (Hands-On 10 Unit Tests)', () => {
  let component: StudentCardComponent;
  let fixture: ComponentFixture<StudentCardComponent>;

  const mockStudent: Student = {
    id: 999,
    name: 'Unit Test Student',
    email: 'unittest@university.edu',
    department: 'Computer Science',
    gpa: 3.9,
    status: 'Active',
    enrollmentDate: '2026-01-01',
    bio: 'Test bio description',
    avatarUrl: '',
    enrolledCourseIds: [1, 2]
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentCardComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(StudentCardComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('student', mockStudent);
    fixture.detectChanges();
  });

  it('should render student name and ID correctly', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.student-name')?.textContent).toContain('Unit Test Student');
    expect(compiled.querySelector('.student-id')?.textContent).toContain('#999');
  });

  it('should emit statusChange output event on select change', () => {
    spyOn(component.statusChange, 'emit');
    component.onStatusSelect('On Leave');
    expect(component.statusChange.emit).toHaveBeenCalledWith({
      id: 999,
      status: 'On Leave'
    });
  });
});
