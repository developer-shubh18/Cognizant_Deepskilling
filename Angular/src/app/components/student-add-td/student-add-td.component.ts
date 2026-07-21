import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { Department, StudentStatus } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

/**
 * Hands-On 4 & Hands-On 2 Binding Difference Comment:
 * - [property]='val' is One-Way Data Binding (Component -> DOM).
 * - [(ngModel)]='val' is Two-Way Data Binding (DOM <-> Component).
 *   [(ngModel)] is shorthand for [ngModel]='val' (ngModelChange)='val=$event'.
 */
@Component({
  selector: 'app-student-add-td',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="form-page-container fade-in">
      <div class="page-header">
        <h1 class="page-title">Quick Student Registration</h1>
        <p class="page-subtitle">Template-Driven Form & NgForm Validation (Hands-On 4)</p>
      </div>

      @if (submitted) {
        <div class="card p-3 mb-3 bg-success-light text-success text-center">
          <p class="font-bold mb-0">Enrollment request submitted successfully!</p>
        </div>
      }

      <div class="card form-card">
        <form #studentForm="ngForm" (ngSubmit)="onSubmit(studentForm)" novalidate>
          <div class="grid-2">
            <!-- Full Name -->
            <div class="form-group">
              <label class="form-label">Full Name <span class="required">*</span></label>
              <input 
                type="text" 
                name="name" 
                [(ngModel)]="formData.name" 
                #nameCtrl="ngModel" 
                required 
                minlength="3" 
                placeholder="e.g. Jonathan Archer" 
                class="form-control" 
                [class.is-invalid]="nameCtrl.invalid && nameCtrl.touched" 
                [class.is-valid]="nameCtrl.valid && nameCtrl.touched" />
              @if (nameCtrl.invalid && nameCtrl.touched) {
                <div class="invalid-feedback">
                  @if (nameCtrl.errors?.['required']) { Full name is required. }
                  @if (nameCtrl.errors?.['minlength']) { Minimum 3 characters required. }
                </div>
              }
            </div>

            <!-- Email Address -->
            <div class="form-group">
              <label class="form-label">University Email (.edu) <span class="required">*</span></label>
              <input 
                type="email" 
                name="email" 
                [(ngModel)]="formData.email" 
                #emailCtrl="ngModel" 
                required 
                pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[eE][dD][uU]$" 
                placeholder="e.g. j.archer@university.edu" 
                class="form-control" 
                [class.is-invalid]="emailCtrl.invalid && emailCtrl.touched" 
                [class.is-valid]="emailCtrl.valid && emailCtrl.touched" />
              @if (emailCtrl.invalid && emailCtrl.touched) {
                <div class="invalid-feedback">
                  @if (emailCtrl.errors?.['required']) { Email address is required. }
                  @if (emailCtrl.errors?.['pattern']) { Valid university email ending in .edu is required. }
                </div>
              }
            </div>

            <!-- Department Select -->
            <div class="form-group">
              <label class="form-label">Academic Department <span class="required">*</span></label>
              <select 
                name="department" 
                [(ngModel)]="formData.department" 
                #deptCtrl="ngModel" 
                required 
                class="form-select" 
                [class.is-invalid]="deptCtrl.invalid && deptCtrl.touched">
                <option value="" disabled>Select Department</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Data Science">Data Science</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Cybersecurity">Cybersecurity</option>
                <option value="Artificial Intelligence">Artificial Intelligence</option>
              </select>
            </div>

            <!-- Primary Course ID -->
            <div class="form-group">
              <label class="form-label">Target Course ID <span class="required">*</span></label>
              <input 
                type="number" 
                name="courseId" 
                [(ngModel)]="formData.courseId" 
                #courseIdCtrl="ngModel" 
                required 
                class="form-control" 
                [class.is-invalid]="courseIdCtrl.invalid && courseIdCtrl.touched" />
              @if (courseIdCtrl.invalid && courseIdCtrl.touched) {
                <div class="invalid-feedback">Course ID is mandatory.</div>
              }
            </div>

            <!-- Preferred Semester -->
            <div class="form-group">
              <label class="form-label">Preferred Semester <span class="required">*</span></label>
              <select name="preferredSemester" [(ngModel)]="formData.preferredSemester" class="form-select">
                <option value="Odd">Odd Semester</option>
                <option value="Even">Even Semester</option>
              </select>
            </div>

            <!-- Initial GPA -->
            <div class="form-group">
              <label class="form-label">Initial GPA (0.00 - 4.00) <span class="required">*</span></label>
              <input 
                type="number" 
                name="gpa" 
                step="0.01" 
                min="0" 
                max="4" 
                [(ngModel)]="formData.gpa" 
                #gpaCtrl="ngModel" 
                required 
                class="form-control" 
                [class.is-invalid]="gpaCtrl.invalid && gpaCtrl.touched" />
            </div>
          </div>

          <!-- Terms Checkbox (Hands-On 4) -->
          <div class="form-group mt-3">
            <label class="flex-center gap-2" style="justify-content: flex-start;">
              <input type="checkbox" name="agreeToTerms" [(ngModel)]="formData.agreeToTerms" required #termsCtrl="ngModel" />
              <span>I agree to university academic terms and code of conduct <span class="required">*</span></span>
            </label>
            @if (termsCtrl.invalid && termsCtrl.touched) {
              <div class="invalid-feedback display-block">You must agree to terms to proceed.</div>
            }
          </div>

          <!-- Actions -->
          <div class="form-actions flex-between mt-3 pt-3 border-top">
            <div class="flex-center gap-2">
              <button type="button" (click)="onCancel()" class="btn btn-outline">Cancel</button>
              <button type="button" (click)="studentForm.resetForm()" class="btn btn-outline">Reset Form</button>
            </div>
            <button type="submit" [disabled]="studentForm.invalid" class="btn btn-primary">
              Save Student Record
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
    .display-block { display: block; }
    .bg-success-light { background: #d1fae5; }
    .text-success { color: #065f46; }
    .ng-invalid.ng-touched { border-color: #ef4444; }
    .ng-valid.ng-touched { border-color: #10b981; }
  `]
})
export class StudentAddTdComponent {
  private studentService = inject(StudentService);
  private router = inject(Router);

  submitted = false;

  formData = {
    name: '',
    email: '',
    department: 'Computer Science' as Department,
    courseId: 1,
    preferredSemester: 'Odd',
    gpa: 3.5,
    status: 'Active' as StudentStatus,
    agreeToTerms: false,
    enrollmentDate: new Date().toISOString().substring(0, 10),
    bio: ''
  };

  onSubmit(form: NgForm) {
    console.log('Form Submit Value:', form.value, 'Valid:', form.valid);
    if (form.invalid) return;

    this.submitted = true;

    this.studentService.addStudent({
      name: this.formData.name,
      email: this.formData.email,
      department: this.formData.department,
      gpa: Number(this.formData.gpa),
      status: this.formData.status,
      enrollmentDate: this.formData.enrollmentDate,
      bio: this.formData.bio || 'New student enrolled via Template-Driven Form.'
    });

    setTimeout(() => {
      this.router.navigate(['/students']);
    }, 1200);
  }

  onCancel() {
    this.router.navigate(['/students']);
  }
}
