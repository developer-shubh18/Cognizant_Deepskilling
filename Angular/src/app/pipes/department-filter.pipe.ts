import { Pipe, PipeTransform } from '@angular/core';
import { Student } from '../models/student.model';

@Pipe({
  name: 'departmentFilter',
  standalone: true,
  pure: true
})
export class DepartmentFilterPipe implements PipeTransform {
  transform(students: Student[], department: string): Student[] {
    if (!students || !department || department === 'All') {
      return students;
    }
    return students.filter(student => student.department === department);
  }
}
