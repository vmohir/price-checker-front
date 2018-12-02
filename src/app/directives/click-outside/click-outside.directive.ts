import { Directive, ElementRef, HostListener, Input, Output, EventEmitter } from '@angular/core';

@Directive({
  selector: '[appClickOutside]'
})
export class ClickOutsideDirective {
  @Output('onClickOutside') onClickOutside = new EventEmitter<any>();

  constructor(private _eref: ElementRef) {}

  @HostListener('document:click', ['$event', '$event.target'])
  onDocumentClicked(event, targetElement: HTMLElement) {
    let notClickOutsideNodeList = document.querySelectorAll('.not-click-outside, .cdk-overlay-container');

    let dontCountElems = Array.from(notClickOutsideNodeList);
    // console.log(dontCountElems);

    if (targetElement && document.body.contains(targetElement) && !this._eref.nativeElement.contains(targetElement)) {
      let clickOutside = true;
      dontCountElems.forEach(elm => {
        if (elm.contains(targetElement)) {
          clickOutside = false;
        }
      });

      if (clickOutside) {
        this.onClickOutside.emit();
      }
    }
  }
}
