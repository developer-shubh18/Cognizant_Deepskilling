import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HighlightDirective } from '../../directives/highlight.directive';
import { Course } from '../../models/course.model';
import { CourseDurationPipe } from '../../pipes/course-duration.pipe';
import { CreditLabelPipe } from '../../pipes/credit-label.pipe';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [HighlightDirective, CreditLabelPipe],
  template: `
    <div class="course-card card" [appHighlight]="highlightColor" [class]="cardClasses">
      <div class="flex-between mb-2">
        <span class="course-code-badge">{{ course.code }}</span>
        <span class="badge" [class]="getLevelBadgeClass(course.level)">
          {{ course.level }}
        </span>
      </div>

      <h3 class="course-title">{{ course.title }}</h3>
      <p class="course-instructor">Instructor: {{ course.instructor }}</p>
      <p class="course-desc" [class.expanded]="isExpanded">{{ course.description }}</p>

      <div class="course-meta-row">
        <span class="meta-item">{{ course.credits | creditLabel }}</span>
        <span class="meta-item">🏢 {{ course.department }}</span>
        @switch (course.gradeStatus || 'passed') {
          @case ('passed') { <span class="badge badge-success">Passed</span> }
          @case ('failed') { <span class="badge badge-danger">Failed</span> }
          @default { <span class="badge badge-warning">Pending</span> }
        }
      </div>

      <div class="capacity-bar-wrapper mt-3">
        <div class="flex-between capacity-text mb-1">
          <span>Enrollment Capacity</span>
          <span class="font-bold">{{ course.enrolledCount }} / {{ course.capacity }} seats</span>
        </div>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" [style.width.%]="(course.enrolledCount / course.capacity) * 100" [class.full]="course.enrolledCount >= course.capacity"></div>
        </div>
      </div>

      <div class="card-actions flex-between mt-3 pt-2 border-top">
        <button (click)="toggleExpand()" class="btn btn-outline btn-sm">
          {{ isExpanded ? 'Hide Details' : 'Show Details' }}
        </button>
        <button 
          (click)="onEnrollClick()" 
          [disabled]="course.enrolledCount >= course.capacity" 
          class="btn btn-primary btn-sm">
          {{ course.enrolledCount >= course.capacity ? 'Full' : 'Enroll Now' }}
        </button>
      </div>
    </div>
  `,
  styles: [`
    .course-card {
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .course-code-badge {
      background-color: transparent;
      border: 1px solid var(--secondary);
      color: var(--secondary);
      font-size: 0.75rem;
      font-weight: 800;
      padding: 0.2rem 0.5rem;
      border-radius: 6px;
    }

    .course-title {
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 0.25rem;
    }

    .course-instructor {
      font-size: 0.825rem;
      color: var(--text-muted);
      margin-bottom: 0.75rem;
    }

    .course-desc {
      font-size: 0.85rem;
      color: var(--text-muted);
      flex: 1;
      margin-bottom: 1rem;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .course-desc.expanded {
      display: block;
      -webkit-line-clamp: unset;
    }

    .course-meta-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.75rem;
      font-size: 0.78rem;
      color: var(--text-main);
      font-weight: 600;
      background: var(--primary-light);
      padding: 0.5rem 0.75rem;
      border-radius: var(--radius-sm);
    }

    .capacity-text {
      font-size: 0.75rem;
      color: var(--text-muted);
    }

    .progress-bar-bg {
      height: 8px;
      background-color: var(--border-color);
      border-radius: 999px;
      overflow: hidden;
    }

    .progress-bar-fill {
      height: 100%;
      background: linear-gradient(90deg, #f97316, #fb923c);
      transition: width 0.3s ease;
    }

    .progress-bar-fill.full {
      background: var(--danger);
    }

    .border-top {
      border-top: 1px solid var(--border-color);
    }

    .card--enrolled {
      border-left: 4px solid #10b981;
    }

    .card--full {
      border-left: 4px solid #ef4444;
    }
  `]
})
export class CourseCardComponent implements OnChanges {
  @Input({ required: true }) course!: Course;
  @Input() highlightColor: string = '#fff7ed';
  @Output() enrollRequested = new EventEmitter<number>();
  @Output() enrollClick = new EventEmitter<number>();

  isExpanded = false;

  get cardClasses(): string {
    if (this.course?.enrolledCount >= this.course?.capacity) {
      return 'card--full';
    }
    return 'card--enrolled';
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['course']) {
      console.log('CourseCardComponent input changed:', {
        previousValue: changes['course'].previousValue,
        currentValue: changes['course'].currentValue
      });
    }
  }

  toggleExpand(): void {
    this.isExpanded = !this.isExpanded;
  }

  onEnrollClick(): void {
    if (this.course) {
      this.enrollRequested.emit(this.course.id);
      this.enrollClick.emit(this.course.id);
    }
  }

  getLevelBadgeClass(level: string): string {
    switch (level) {
      case 'Beginner': return 'badge-success';
      case 'Intermediate': return 'badge-info';
      case 'Advanced': return 'badge-warning';
      default: return 'badge-primary';
    }
  }
}
