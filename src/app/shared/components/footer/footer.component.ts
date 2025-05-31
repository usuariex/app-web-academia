import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { IconsService } from '../../../services/icons.service';
import {UpdateSectionService} from '../../../services/update-section.service'

@Component({
  selector: 'ac-footer',
  imports: [FontAwesomeModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {

   constructor(
    public iconService: IconsService,
    public updSectionSvc: UpdateSectionService
   ){

   }

}
