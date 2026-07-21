import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appHoverCard]',
  standalone: true
})
export class HoverCardDirective {
  @HostBinding('style.transform') transform = 'translateY(0px)';
  @HostBinding('style.box-shadow') boxShadow = 'var(--shadow-sm)';
  @HostBinding('style.transition') transition = 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)';

  @HostListener('mouseenter')
  onMouseEnter() {
    this.transform = 'translateY(-6px)';
    this.boxShadow = 'var(--shadow-hover)';
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.transform = 'translateY(0px)';
    this.boxShadow = 'var(--shadow-sm)';
  }
}
