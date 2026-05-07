import { Directive } from '@angular/core';

@Directive({
  selector: '[appClickLogger]',
})
export class ClickLogger {
  constructor() {}
}
