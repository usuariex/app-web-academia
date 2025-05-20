import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {faWhatsapp} from '@fortawesome/free-brands-svg-icons';

@Component({
  selector: 'ac-whatsaap',
  imports: [FontAwesomeModule],
  templateUrl: './whatsaap.component.html',
  styleUrl: './whatsaap.component.css'
})
export class WhatsaapComponent {
  fawhatsaap = faWhatsapp;
}
