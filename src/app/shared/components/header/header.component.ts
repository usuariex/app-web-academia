import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormComponent } from "../form/form.component";
import { FormService } from '../../../services/form.service';
import { IconsService } from '../../../services/icons.service';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

@Component({
  selector: 'ac-header',
  imports: [RouterModule, FormComponent, CommonModule, FontAwesomeModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  constructor(public formService: FormService, public iconService: IconsService) {}

}
