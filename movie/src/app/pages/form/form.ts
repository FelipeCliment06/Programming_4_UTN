import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css'
})
export class Form {

  movieForm : FormGroup

  name : FormControl
  duration : FormControl
  director : FormControl

  constructor(){
    this.name = new FormControl('', Validators.required)
    this.duration = new FormControl('',[Validators.required, Validators.max(500)])
    this.director = new FormControl('', [Validators.required])

    this.movieForm = new FormGroup({
      name : this.name,
      duration : this.duration,
      director : this.director
    })
  }

  manejarEnvio(){
    alert("pelicula cargada con exito")
    console.log(this.movieForm.value)
    this.movieForm.reset()
  }


}
