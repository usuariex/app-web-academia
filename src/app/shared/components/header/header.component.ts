import { Component, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { FormComponent } from "../form/form.component";
import { FormService } from '../../../services/form.service';
import { IconsService } from '../../../services/icons.service';
import { UpdateSectionService } from '../../../services/update-section.service'


@Component({
  selector: 'ac-header',
  imports: [RouterModule, FormComponent, CommonModule, FontAwesomeModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  
  public formService = inject(FormService)
  
  constructor(
    public iconService: IconsService,
    public updateSectionSvc: UpdateSectionService) { }



    //visivilidad del submenu header
  activeSubmenu: string = '';

  toggleSubmenu(submenuId: string) {
    this.activeSubmenu = this.activeSubmenu === submenuId ? '' : submenuId;
  }

  @HostListener('document:click', ['$event'])
  closeMenuOnClickOutside(event: Event) {
    const targetElement = event.target as HTMLElement;
    if (!targetElement.closest('.header__menu-item')) {
      this.activeSubmenu = '';
    }
  }


  /* Desplegar u ocultar menu movil */
  menuMobileAct = false;

  switchMenu() {
    this.menuMobileAct = !this.menuMobileAct;

  }
}
