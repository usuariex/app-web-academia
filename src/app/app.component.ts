import { Component } from '@angular/core';
import { RouterOutlet, RouterModule} from '@angular/router';
import {HeaderComponent} from './shared/components/header/header.component'
import { FooterComponent } from './shared/components/footer/footer.component';
import { WhatsaapComponent } from "./shared/components/icons/whatsaap/whatsaap.component";

import { Router, Event, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, RouterModule, WhatsaapComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'academia';

  constructor(private router: Router) {
    this.router.events.subscribe((event: Event) => {
      if (event instanceof NavigationEnd) {
        window.scrollTo(0, 0); // 🚀 Restablece el scroll en cada cambio de ruta
      }
    });
  }
}
