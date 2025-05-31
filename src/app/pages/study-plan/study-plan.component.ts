import { NgIf, CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormComponent } from "../../shared/components/form/form.component";
import {UpdateSectionService} from '../../services/update-section.service'

@Component({
  selector: 'ac-formacion',
  imports: [NgIf, FormComponent, CommonModule],
  templateUrl: './study-plan.component.html',
  styleUrl: './study-plan.component.css'
})
export class StudyPlanComponent {

  selectedOption: number = 0;

  constructor(
    private updateSectionService: UpdateSectionService) {

  }

  ngOnInit() {
    this.updateSectionService.currentOptions$.subscribe(state => {
      this.selectedOption = state['studyPlan']; 
    });
  }

  changeOption(option: number) {
    this.selectedOption = option;

  }

}

