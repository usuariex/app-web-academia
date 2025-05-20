import { Component, Input } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'ac-button-redirect',
  imports: [FontAwesomeModule],
  templateUrl: './button-redirect.component.html',
  styleUrl: './button-redirect.component.css'
})
export class buttonRedirectComponent {
  faarrowright = faArrowRight;

  @Input() texto:string = 'defecto';
}
