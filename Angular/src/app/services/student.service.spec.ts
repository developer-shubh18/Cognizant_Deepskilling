import { TestBed } from '@angular/core/testing';
import { StudentService } from './student.service';
import { NotificationService } from './notification.service';

describe('StudentService (Hands-On 10 Unit Tests)', () => {
  let service: StudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [StudentService, NotificationService]
    });
    service = TestBed.inject(StudentService);
  });

  it('should be created and initialize with default student dataset', () => {
    expect(service).toBeTruthy();
    expect(service.students().length).toBeGreaterThan(0);
    expect(service.totalStudents()).toBe(service.students().length);
  });

  it('should calculate computed average GPA correctly', () => {
    const avgGpa = service.averageGpa();
    expect(parseFloat(avgGpa)).toBeGreaterThan(0);
  });

  it('should filter students based on search query signal', () => {
    service.searchQuery.set('Sarah');
    const filtered = service.filteredStudents();
    expect(filtered.length).toBe(1);
    expect(filtered[0].name).toContain('Sarah');
  });

  it('should add a new student and update total count signal', () => {
    const initialCount = service.totalStudents();
    service.addStudent({
      name: 'Test Student',
      email: 'test@university.edu',
      department: 'Computer Science',
      gpa: 3.85,
      status: 'Active',
      enrollmentDate: '2026-01-01',
      bio: 'Test bio'
    });

    expect(service.totalStudents()).toBe(initialCount + 1);
  });

  it('should delete a student by ID', () => {
    const initialCount = service.totalStudents();
    const firstStudent = service.students()[0];
    const success = service.deleteStudent(firstStudent.id);

    expect(success).toBeTrue();
    expect(service.totalStudents()).toBe(initialCount - 1);
  });
});
