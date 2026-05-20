import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss',
})
export class App {
  carga: boolean = true;
  estate: boolean = true;

  click() {
    this.carga = true;

    setTimeout(() => {
      this.estate = !this.estate;
      this.carga = false;
    }, 100);
  }
}