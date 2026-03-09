import { Component, inject, } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css'
})
export class Form {

  private readonly formBuilder = inject(FormBuilder);

  protected readonly form = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required]],
    age: [18, [Validators.required, Validators.min(18)]],
    description:['',[Validators.required]]
  })

  get name(){
    return this.form.controls.name;
  }

  get age(){
    return this.form.controls.age;
  }

  get description(){
    return this.form.controls.description;
  }

handleSubmit(){

  

}




  

}

