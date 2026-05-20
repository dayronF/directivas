import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-directives',
  standalone: false,
  templateUrl: './directives.html',
  styleUrl: './directives.scss',
})
export class Directives {
  @Input() estate: boolean = true;
  Languages: string[] = ['Angular', 'TypeScript', 'Java', 'Python', 'Php'];
}