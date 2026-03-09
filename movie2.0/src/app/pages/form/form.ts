import { Component } from '@angular/core';
import { FormControl,FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css'
})
export class Form {

  form : FormGroup

  name : FormControl
  duration : FormControl
  director : FormControl

  constructor(){
    this.name = new FormControl('',Validators.required)
    this.duration = new FormControl('')
    this.director = new FormControl('')

    this.form= new FormGroup({
      name : this.name,
      duration : this.duration,
      director : this.director
    })
    
  }

  controlarEnvio(){
    alert("pelicula cargada con exito!!")
    console.log(this.form.value)
    this.form.reset()
    

  }
}
