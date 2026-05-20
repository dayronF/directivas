import { Component, Output, EventEmitter, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: false,
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {
  @Output() cargar = new EventEmitter<void>();
  @Input() estate: boolean = true;

  emitir() {
    this.cargar.emit();
  }
}