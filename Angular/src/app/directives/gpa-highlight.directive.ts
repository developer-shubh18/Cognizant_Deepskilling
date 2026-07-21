import { Directive, ElementRef, HostBinding, HostListener, Input, OnInit, Renderer2, inject } from '@angular/core';

@Directive({
  selector: '[appGpaHighlight]',
  standalone: true
})
export class GpaHighlightDirective implements OnInit {
  private el = inject(ElementRef);
  private renderer = inject(Renderer2);

  @Input('appGpaHighlight') gpa: number = 0;

  @HostBinding('style.transform') transform = 'scale(1)';
  @HostBinding('style.transition') transition = 'all 0.2s ease-in-out';

  ngOnInit() {
    this.applyGpaStyle();
  }

  private applyGpaStyle() {
    const nativeEl = this.el.nativeElement;
    this.renderer.setStyle(nativeEl, 'font-weight', '700');
    this.renderer.setStyle(nativeEl, 'font-size', '0.8rem');
    this.renderer.setStyle(nativeEl, 'display', 'inline-block');
    this.renderer.setStyle(nativeEl, 'padding', '0.2rem 0.5rem');
    this.renderer.setStyle(nativeEl, 'border-radius', '6px');
    this.renderer.setStyle(nativeEl, 'line-height', '1.2');
    this.renderer.setStyle(nativeEl, 'white-space', 'nowrap');

    if (this.gpa >= 3.8) {
      this.renderer.setStyle(nativeEl, 'background-color', 'rgba(245, 158, 11, 0.15)');
      this.renderer.setStyle(nativeEl, 'color', '#d97706');
      this.renderer.setStyle(nativeEl, 'border', '1px solid #f59e0b');
    } else if (this.gpa >= 3.5) {
      this.renderer.setStyle(nativeEl, 'background-color', 'rgba(16, 185, 129, 0.15)');
      this.renderer.setStyle(nativeEl, 'color', '#059669');
      this.renderer.setStyle(nativeEl, 'border', '1px solid #10b981');
    } else if (this.gpa >= 3.0) {
      this.renderer.setStyle(nativeEl, 'background-color', 'rgba(249, 115, 22, 0.15)');
      this.renderer.setStyle(nativeEl, 'color', '#ea580c');
      this.renderer.setStyle(nativeEl, 'border', '1px solid #f97316');
    } else {
      this.renderer.setStyle(nativeEl, 'background-color', 'rgba(239, 68, 68, 0.15)');
      this.renderer.setStyle(nativeEl, 'color', '#dc2626');
      this.renderer.setStyle(nativeEl, 'border', '1px solid #ef4444');
    }
  }

  @HostListener('mouseenter')
  onMouseEnter() {
    this.transform = 'scale(1.08)';
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    this.transform = 'scale(1)';
  }
}
