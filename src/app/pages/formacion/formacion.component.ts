import { NgIf } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-formacion',
  imports: [NgIf],
  templateUrl: './formacion.component.html',
  styleUrl: './formacion.component.css'
})
export class FormacionComponent {
  selectedOption:number = 1; 

  changeOption(option: number) {
    this.selectedOption = option;
  }
}
