import { Directive, HostBinding ,HostListener } from '@angular/core';

@Directive({
  selector: '[appCharonly]',
})
export class Charonly {
  @HostBinding('style.background-colour')
  myBgcolour: string = '';

  @HostListener ('keyup', ['$event'])
    handlekeyUp (event :any){
      // let regex = new RegEXP(/^[0-9]*$/);
      let value = event.target.value;
      let regex = new RegExp(/^[a-zA-Z]*$/);
      if (!regex.test (value)){
        this.myBgcolour = 'red';
      } else {
        this.myBgcolour = 'cyan';
      }
    }
  
}
