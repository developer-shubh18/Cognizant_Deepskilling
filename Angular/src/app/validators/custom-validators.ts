import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
  /**
   * Validates that an email address belongs to an academic domain (.edu)
   */
  static eduEmailValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const email = String(control.value).toLowerCase();
      const isValid = email.endsWith('.edu') || email.includes('@university.edu');
      return isValid ? null : { invalidEduEmail: { message: 'Must be an official university email (.edu)' } };
    };
  }

  /**
   * Validates GPA numerical boundary (0.00 to 4.00)
   */
  static gpaRangeValidator(min: number = 0.0, max: number = 4.0): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.value === null || control.value === undefined || control.value === '') {
        return null;
      }
      const val = parseFloat(control.value);
      if (isNaN(val) || val < min || val > max) {
        return { gpaOutOfRange: { min, max, actual: val, message: `GPA must be between ${min.toFixed(1)} and ${max.toFixed(1)}` } };
      }
      return null;
    };
  }
}
