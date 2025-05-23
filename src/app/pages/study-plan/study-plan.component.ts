import { NgIf, CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormComponent } from "../../shared/components/form/form.component";

@Component({
  selector: 'app-formacion',
  imports: [NgIf, FormComponent, CommonModule],
  templateUrl: './study-plan.component.html',
  styleUrl: './study-plan.component.css'
})
export class StudyPlanComponent {
  selectedOption:number = 1; 

  changeOption(option: number) {
    this.selectedOption = option;

  }
}
