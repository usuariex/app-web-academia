import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome'
import {faCheck} from '@fortawesome/free-solid-svg-icons'

@Component({
  selector: 'ac-about',
  imports: [CommonModule, FontAwesomeModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  selectedOption:number = 1; 
  facheck = faCheck;

  changeOption(option: number) {
    this.selectedOption = option;
  }
}
