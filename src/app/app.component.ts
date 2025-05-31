import { Component } from '@angular/core';
import { RouterOutlet, RouterModule} from '@angular/router';
import {HeaderComponent} from './shared/components/header/header.component'
import { FooterComponent } from './shared/components/footer/footer.component';
import { WhatsaapComponent } from "./shared/components/icons/whatsaap/whatsaap.component";

import { Router, NavigationEnd } from '@angular/router';
import { ViewportScroller } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, RouterModule, WhatsaapComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'academia';

  constructor(private router: Router, private viewportScroller: ViewportScroller) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.viewportScroller.scrollToPosition([0, 0]);
      }
    });
  }
}
