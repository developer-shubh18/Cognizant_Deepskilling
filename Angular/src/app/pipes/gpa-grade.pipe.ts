import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'gpaGrade',
  standalone: true
})
export class GpaGradePipe implements PipeTransform {
  transform(gpa: number, showHonor: boolean = true): string {
    if (gpa === null || gpa === undefined || isNaN(gpa)) return 'N/A';

    const formattedGpa = gpa.toFixed(2);
    let grade = 'F';
    let honor = '';

    if (gpa >= 3.9) {
      grade = 'A+';
      honor = 'Summa Cum Laude';
    } else if (gpa >= 3.7) {
      grade = 'A';
      honor = 'Magna Cum Laude';
    } else if (gpa >= 3.5) {
      grade = 'A-';
      honor = 'Cum Laude';
    } else if (gpa >= 3.0) {
      grade = 'B';
      honor = 'Dean List';
    } else if (gpa >= 2.5) {
      grade = 'C';
      honor = 'Satisfactory';
    } else {
      grade = 'F';
      honor = 'Academic Warning';
    }

    if (showHonor && honor) {
      return `${formattedGpa} (${grade} - ${honor})`;
    }
    return `${formattedGpa} (${grade})`;
  }
}
