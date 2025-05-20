import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ac-about',
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  selectedOption:number = 1; 

  changeOption(option: number) {
    this.selectedOption = option;
  }
}
