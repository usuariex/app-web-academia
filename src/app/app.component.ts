import { Component } from '@angular/core';
import { RouterOutlet, RouterModule} from '@angular/router';
import {HeaderComponent} from './shared/components/header/header.component'
import { FooterComponent } from './shared/components/footer/footer.component';
import { WhatsaapComponent } from "./shared/components/iconos/whatsaap/whatsaap.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, RouterModule, WhatsaapComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'academia';
}
