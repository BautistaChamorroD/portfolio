import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/** Alto del header fijo: los links a secciones dejan este margen arriba. */
const HEADER_HEIGHT = 72;

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<router-outlet />',
})
export class App {
  constructor() {
    inject(ViewportScroller).setOffset([0, HEADER_HEIGHT]);
  }
}
