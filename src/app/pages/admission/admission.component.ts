import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faFilePdf } from '@fortawesome/free-regular-svg-icons';

@Component({
  selector: 'app-admision',
  imports: [FontAwesomeModule],
  templateUrl: './admission.component.html',
  styleUrl: './admission.component.css'
})
export class AdmissionComponent {
  iconopdf = faFilePdf;
}
