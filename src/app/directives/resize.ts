import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appResize]',
  standalone:true
})
export class Resize {

  constructor(private renderer:Renderer2,private elementRef:ElementRef){}

@HostListener('input')
@HostListener('load')
onScroll(){
  this.renderer.setStyle(this.elementRef.nativeElement,'height',`${this.elementRef.nativeElement.scrollHeight}px`);
}

}
