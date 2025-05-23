import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconsService } from '../../../../services/icons.service';

@Component({
  selector: 'ac-whatsaap',
  imports: [FontAwesomeModule],
  templateUrl: './whatsaap.component.html',
  styleUrl: './whatsaap.component.css'
})
export class WhatsaapComponent {
  constructor(public IconService: IconsService){

  }
}
