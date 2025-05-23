import { Injectable } from '@angular/core';
import { faFilePdf } from '@fortawesome/free-regular-svg-icons';
import { faPhone, faXmark } from '@fortawesome/free-solid-svg-icons';
import {faWhatsapp} from '@fortawesome/free-brands-svg-icons';

@Injectable({
  providedIn: 'root'
})
export class IconsService {
  iPdf = faFilePdf;
  iPhone = faPhone;
  iWhatsapp = faWhatsapp;
  iClose = faXmark;

  constructor() { }
}
