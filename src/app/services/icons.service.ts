import { Injectable } from '@angular/core';
import { faFilePdf } from '@fortawesome/free-regular-svg-icons';
import {faBars, faAnglesRight, faAt, faPhone, faXmark, faAngleDown, faChevronRight, faChevronLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { faTiktok, faFacebook, faWhatsapp, faInstagram } from '@fortawesome/free-brands-svg-icons';

@Injectable({
  providedIn: 'root'
})
export class IconsService {

  /* header */
  imenu = faBars;

  /* home - silder  */
  iChevronLeft = faChevronLeft;
  iChevronRight = faChevronRight;
  iarrowright = faArrowRight;
  ianglesRight = faAnglesRight;

  iPdf = faFilePdf;
  iPhone = faPhone;
  iemail = faAt;
  iClose = faXmark;
  iAngleDown = faAngleDown;
  
  
  iWhatsapp = faWhatsapp;
  ifacebook = faFacebook;
  itictok = faTiktok;
  iinstagram = faInstagram;

  constructor() { }
}
