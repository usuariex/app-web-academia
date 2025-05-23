import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { IconsService } from '../../services/icons.service';
@Component({
  selector: 'app-admision',
  imports: [FontAwesomeModule],
  templateUrl: './admission.component.html',
  styleUrl: './admission.component.css'
})
export class AdmissionComponent {
  constructor(public iconService: IconsService ){

  }
}
