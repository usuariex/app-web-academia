import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms'

@Component({
  selector: 'ac-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {
  form: FormGroup;
  name: FormControl;
  lastname: FormControl;
  phone: FormControl;
  email: FormControl
  textarea: FormControl
  
  constructor(){
    
    this.name = new FormControl('')
    this.lastname = new FormControl('')
    this.phone = new FormControl('')
    this.email = new FormControl('')
    this.textarea = new FormControl('')

    this.form = new FormGroup({
      nombre: this.name,
      apellido: this.lastname,
      telefono: this.phone,
      correo: this.email,
      mensaje: this.textarea,
    });
  }

  handleSubmit():void{
    console.log(this.form.value)
    this.form.reset()
  }

}
