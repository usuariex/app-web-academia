
import { BehaviorSubject } from 'rxjs';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';


@Injectable({
  providedIn: 'root'
})
export class UpdateSectionService {

  private currentOptions = new BehaviorSubject<{ [key: string]: number }>({
    about: 0,
    studyPlan: 0,
  });


  constructor(private router: Router) { }

  currentOptions$ = this.currentOptions.asObservable();

  updateSection(page: string, optionSelected: number) {
    const currentState = this.currentOptions.getValue();
    this.currentOptions.next({ ...currentState, [page]: optionSelected });
  }

  goTo(path: string, option: number) {
    this.updateSection(path, option);
    this.router.navigate([`/${path}`]);
  }



}
