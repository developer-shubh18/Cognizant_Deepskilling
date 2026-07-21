import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'courseDuration',
  standalone: true
})
export class CourseDurationPipe implements PipeTransform {
  transform(credits: number): string {
    if (!credits || credits <= 0) return '0 hrs/wk';
    const weeklyHours = credits * 3;
    return `${credits} Credits (~${weeklyHours} hrs/wk)`;
  }
}
