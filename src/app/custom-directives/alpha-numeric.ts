import { Directive, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appAlphaNumeric]',
})
export class AlphaNumeric {
  constructor(private rendered:Renderer2) {}

  @HostListener('input', ['$event'])
  onInput(event: any) {
    let rawvalue = event.target.value;
    let sanitizedValue = rawvalue.replace(/[^a-zA-Z0-9]/g, '');
    console.log(sanitizedValue);
    if (rawvalue !== sanitizedValue)   {
      this.rendered.setProperty(event.target, 'value', sanitizedValue);
    }
  }
}
