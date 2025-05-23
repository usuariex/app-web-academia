import { Component, computed, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faChevronRight, faChevronLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { RouterModule } from '@angular/router';

import { FormComponent } from "../../shared/components/form/form.component";
import { buttonRedirectComponent } from "../../ui/button-redirect/button-redirect.component";

@Component({
  selector: 'ac-home',
  standalone: true,
  imports: [FontAwesomeModule, FormComponent, CommonModule, RouterModule, buttonRedirectComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})

export class HomeComponent implements OnInit, OnDestroy {

  faChevronLeft = faChevronLeft;
  faChevronRight = faChevronRight;
  faarrowright = faArrowRight;

  images = signal([
    'images/slider/img1.jpg',
    'images/slider/img2.jpeg',
    'images/slider/img3.jpeg'
  ]);

  currentIndex = signal(0);
  currentImage = computed(() => this.images()[this.currentIndex()]);

  private timeoutId?: number;

  constructor() { }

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
