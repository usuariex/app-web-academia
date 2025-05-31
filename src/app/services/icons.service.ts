import { Injectable } from '@angular/core';
import { faFilePdf } from '@fortawesome/free-regular-svg-icons';
import { faAt, faPhone, faXmark, faAngleDown, faChevronRight, faChevronLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { faTiktok, faFacebook, faWhatsapp, faInstagram } from '@fortawesome/free-brands-svg-icons';

@Injectable({
  providedIn: 'root'
})
export class IconsService {

  /* home - silder  */
  iChevronLeft = faChevronLeft;
  iChevronRight = faChevronRight;
  iarrowright = faArrowRight;

  iPdf = faFilePdf;
  iPhone = faPhone;
  iWhatsapp = faWhatsapp;
  iClose = faXmark;
  iAngleDown = faAngleDown;
  iemail = faAt;
  ifacebook = faFacebook;
  itictok = faTiktok;
  iinstagram = faInstagram;

  constructor() { }
}
