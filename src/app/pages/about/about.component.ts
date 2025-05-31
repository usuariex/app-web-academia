import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome'
import {faCheck} from '@fortawesome/free-solid-svg-icons'
import { UpdateSectionService} from '../../services/update-section.service'
import { IconsService } from '../../services/icons.service';

@Component({
  selector: 'ac-about',
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  facheck = faCheck;

  selectedOption:number = 0; 

   constructor(
      private updateSectionService: UpdateSectionService,
      public iconsSvc: IconsService) {
    }

    ngOnInit() {
      this.updateSectionService.currentOptions$.subscribe(state => {
        this.selectedOption = state['about']; 
      });
    }

    /* cambiar la opcion desde el sidebar */
  changeOption(option: number) {
    this.selectedOption = option;

  }

}
