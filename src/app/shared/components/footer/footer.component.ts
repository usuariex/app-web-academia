import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {faPhone, faAt} from '@fortawesome/free-solid-svg-icons'; 
import { faFacebook, faTiktok, faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons';
@Component({
  selector: 'ac-footer',
  imports: [FontAwesomeModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {

  faphone = faPhone;
  email = faAt;

  facebook = faFacebook;
  tictok = faTiktok;
  instagram = faInstagram;
  whatsapp = faWhatsapp;

}
