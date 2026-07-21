import { Component, inject } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Department, StudentStatus } from '../../models/student.model';
import { StudentService } from '../../services/student.service';
import { CustomValidators } from '../../validators/custom-validators';

// Custom Sync Validator (Hands-On 5 Task 2): Disallow course code starting with 'XX'
export function noCourseCodeValidator(control: AbstractControl): ValidationErrors | null {
  if (control.value && String(control.value).toUpperCase().startsWith('XX')) {
    return { noCourseCode: true };
  }
  return null;
}

// Custom Async Validator (Hands-On 5 Task 2): Simulate email availability check after 800ms
export function simulateEmailCheck(control: AbstractControl): Promise<ValidationErrors | null> {
  return new Promise(resolve => {
    setTimeout(() => {
      if (control.value && String(control.value).toLowerCase().includes('test@')) {
        resolve({ emailTaken: true });
      } else {
        resolve(null);
      }
    }, 800);
  });
}

@Component({
  selector: 'app-student-form-reactive',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="form-page-container fade-in">
      <div class="page-header">
        <h1 class="page-title">Register Student (Reactive Form)</h1>
        <p class="page-subtitle">Reactive Forms with Custom Synchronous & Async Validators (Hands-On 5)</p>
      </div>

      <div class="card form-card">
        <form [formGroup]="studentForm" (ngSubmit)="onSubmit()">
          <div class="grid-2">
            <!-- Full Name -->
            <div class="form-group">
              <label class="form-label">Full Name <span class="required">*</span></label>
              <input 
                type="text" 
                formControlName="name" 
                placeholder="e.g. Dr. Nyota Uhura" 
                class="form-control" 
                [class.is-invalid]="isFieldInvalid('name')" />
              @if (isFieldInvalid('name')) {
                <div class="invalid-feedback">
                  @if (studentForm.get('name')?.errors?.['required']) { Full name is mandatory. }
                  @if (studentForm.get('name')?.errors?.['minlength']) { At least 3 characters needed. }
                </div>
              }
            </div>

            <!-- Email Address with Custom EDU Sync & Async Check -->
            <div class="form-group">
              <label class="form-label">Academic Email (.edu) <span class="required">*</span></label>
              <input 
                type="email" 
                formControlName="email" 
                placeholder="e.g. n.uhura@university.edu" 
                class="form-control" 
                [class.is-invalid]="isFieldInvalid('email')" />
              @if (isFieldInvalid('email')) {
                <div class="invalid-feedback">
                  @if (studentForm.get('email')?.errors?.['required']) { Email address is mandatory. }
                  @if (studentForm.get('email')?.errors?.['email']) { Enter a valid email format. }
                  @if (studentForm.get('email')?.errors?.['invalidEduEmail']) { Must end with .edu university domain. }
                  @if (studentForm.get('email')?.errors?.['emailTaken']) { Email is already taken (test@ reserved). }
                </div>
              }
            </div>

            <!-- Department -->
            <div class="form-group">
              <label class="form-label">Department <span class="required">*</span></label>
              <select formControlName="department" class="form-select" [class.is-invalid]="isFieldInvalid('department')">
                <option value="" disabled>Select Department</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Data Science">Data Science</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="Artificial Intelligence">Artificial Intelligence</option>
              </select>
            </div>

            <!-- Course Code with Custom Sync Validator -->
            <div class="form-group">
              <label class="form-label">Primary Course Code <span class="required">*</span></label>
              <input 
                type="text" 
                formControlName="courseCode" 
                placeholder="e.g. CS101" 
                class="form-control" 
                [class.is-invalid]="isFieldInvalid('courseCode')" />
              @if (isFieldInvalid('courseCode')) {
                <div class="invalid-feedback">
                  @if (studentForm.get('courseCode')?.errors?.['required']) { Course code is required. }
                  @if (studentForm.get('courseCode')?.errors?.['noCourseCode']) { Course codes starting with XX are disallowed. }
                </div>
              }
            </div>

            <!-- GPA with Custom Boundary Validator -->
            <div class="form-group">
              <label class="form-label">GPA Score (0.00 - 4.00) <span class="required">*</span></label>
              <input 
                type="number" 
                step="0.01" 
                formControlName="gpa" 
                class="form-control" 
                [class.is-invalid]="isFieldInvalid('gpa')" />
              @if (isFieldInvalid('gpa')) {
                <div class="invalid-feedback">
                  @if (studentForm.get('gpa')?.errors?.['required']) { GPA is required. }
                  @if (studentForm.get('gpa')?.errors?.['gpaOutOfRange']) { GPA must be between 0.00 and 4.00 }
                </div>
              }
            </div>

            <!-- Status -->
            <div class="form-group">
              <label class="form-label">Status</label>
              <select formControlName="status" class="form-select">
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
                <option value="Probation">Probation</option>
              </select>
            </div>
          </div>

          <!-- Dynamic FormArray for Additional Courses (Hands-On 5 Task 2) -->
          <div class="form-group mt-3">
            <div class="flex-between mb-2">
              <label class="form-label mb-0">Additional Enrolled Courses (FormArray)</label>
              <button type="button" (click)="addCourseControl()" class="btn btn-outline btn-sm">
                + Add Another Course
              </button>
            </div>

            <div formArrayName="additionalCourses">
              @for (ctrl of additionalCourses.controls; track $index) {
                <div class="flex-center gap-2 mb-2">
                  <input [formControlName]="$index" placeholder="e.g. MATH201" class="form-control" />
                  <button type="button" (click)="removeCourseControl($index)" class="btn btn-danger btn-sm">Remove</button>
                </div>
              }
            </div>
          </div>

          <div class="form-actions flex-between mt-3 pt-3 border-top">
            <button type="button" (click)="onCancel()" class="btn btn-outline">Cancel</button>
            <button type="submit" [disabled]="studentForm.invalid" class="btn btn-primary">
              Register Student
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .form-page-container {
      max-width: 800px;
      margin: 0 auto;
    }
    .required { color: var(--danger); }
    .border-top { border-top: 1px solid var(--border-color); }
  `]
})
export class StudentFormReactiveComponent {
  private fb = inject(FormBuilder);
  private studentService = inject(StudentService);
  private router = inject(Router);

  isSubmitted = false;

  studentForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email, CustomValidators.eduEmailValidator()], [simulateEmailCheck]],
    department: ['Computer Science', [Validators.required]],
    courseCode: ['CS101', [Validators.required, noCourseCodeValidator]],
    gpa: [3.8, [Validators.required, CustomValidators.gpaRangeValidator(0.0, 4.0)]],
    phone: ['+1 (555) 123-4567'],
    status: ['Active' as StudentStatus],
    bio: [''],
    additionalCourses: this.fb.array([])
  });

  // Typed getter for FormArray (Hands-On 5 Task 2)
  get additionalCourses(): FormArray {
    return this.studentForm.get('additionalCourses') as FormArray;
  }

  addCourseControl(): void {
    this.additionalCourses.push(this.fb.control('', Validators.required));
  }

  removeCourseControl(index: number): void {
    this.additionalCourses.removeAt(index);
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.studentForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  hasUnsavedChanges(): boolean {
    return this.studentForm.dirty && !this.isSubmitted;
  }

  onSubmit() {
    if (this.studentForm.invalid) return;

    this.isSubmitted = true;

    // Difference between form.value and form.getRawValue():
    // - studentForm.value: Excludes disabled controls from the returned value object.
    // - studentForm.getRawValue(): Includes ALL controls regardless of disabled state.
    const formVal = this.studentForm.value;
    const rawVal = this.studentForm.getRawValue();
    console.log('Form Submit Value:', formVal, 'Raw Value:', rawVal);

    this.studentService.addStudent({
      name: formVal.name,
      email: formVal.email,
      department: formVal.department as Department,
      gpa: Number(formVal.gpa),
      status: formVal.status as StudentStatus,
      enrollmentDate: new Date().toISOString().substring(0, 10),
      bio: formVal.bio || 'Registered via Reactive Form.',
      phone: formVal.phone
    });

    this.router.navigate(['/students']);
  }

  onCancel() {
    this.router.navigate(['/students']);
  }
}
