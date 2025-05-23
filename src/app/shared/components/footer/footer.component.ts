import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {faAt} from '@fortawesome/free-solid-svg-icons'; 
import { faFacebook, faTiktok, faInstagram} from '@fortawesome/free-brands-svg-icons';
import { IconsService } from '../../../services/icons.service';
@Component({
  selector: 'ac-footer',
  imports: [FontAwesomeModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {

  email = faAt;
  facebook = faFacebook;
  tictok = faTiktok;
  instagram = faInstagram;

   constructor(public iconService: IconsService){

   }

}
