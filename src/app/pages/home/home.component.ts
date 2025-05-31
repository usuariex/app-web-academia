import { Component, computed, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterModule} from '@angular/router';
import { CommonModule } from '@angular/common';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { FormComponent } from "../../shared/components/form/form.component";
import { buttonRedirectComponent } from "../../ui/button-redirect/button-redirect.component";

import {IconsService} from '../../services/icons.service'
import {UpdateSectionService} from '../../services/update-section.service'




@Component({
  selector: 'ac-home',
  standalone: true,
  imports: [FormComponent, CommonModule, RouterModule, buttonRedirectComponent, FontAwesomeModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})

export class HomeComponent implements OnInit, OnDestroy {

  constructor(
    public UpdSectionSvc: UpdateSectionService,
    public iconsSvc: IconsService) { }


/* Manejo del carrucel de imagenes */
  images = signal([
    'images/slider/img1.jpg',
    'images/slider/img2.jpeg',
    'images/slider/img3.jpeg'
  ]);

  currentIndex = signal(0);
  currentImage = computed(() => this.images()[this.currentIndex()]);

  private timeoutId?: number;


  ngOnInit() {
    this.startAutoSlide();
  }

  startAutoSlide() {
    if (typeof window !== 'undefined') {
      if (this.timeoutId) {
        clearInterval(this.timeoutId);
      }
      this.timeoutId = window.setInterval(() => {
        this.nextSlide();
      }, 3000);
    }
  } 

  ngOnDestroy() {
    if (this.timeoutId) {
      clearInterval(this.timeoutId);
    }
  }


  nextSlide() {
    this.currentIndex.set((this.currentIndex() + 1) % this.images().length);
  }
  prevSlide() {
    this.currentIndex.set((this.currentIndex() - 1 + this.images().length) % this.images().length);
  }
}
