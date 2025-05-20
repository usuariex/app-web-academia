import { NgIf } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-formacion',
  imports: [NgIf],
  templateUrl: './study-plan.component.html',
  styleUrl: './study-plan.component.css'
})
export class StudyPlanComponent {
  selectedOption:number = 1; 

  changeOption(option: number) {
    this.selectedOption = option;
  }
}
