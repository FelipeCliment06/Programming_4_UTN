import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RutinaService } from '../../services/rutina-service';
import { ActivatedRoute, Route, Router } from '@angular/router';
import Rutina from '../../models/Rutina';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form implements OnInit{


  form!:FormGroup

  hasId?:string

  tipos:string[]=[ 'Fuerza', 'Cardio', 'Flexibilidad']

  niveles:string[]= ['Principiante', 'Intermedio', 'Avanzado']

  constructor(private fb:FormBuilder, private rutinaSev:RutinaService, private router:Router, private route:ActivatedRoute ){}

  ngOnInit(): void {
    
    this.form=this.fb.group({
      customer:['',[Validators.required]],
      type:['',[Validators.required]],
      duration:['',[Validators.required,Validators.min(15),Validators.max(180)]],
      skillLevel:['',[Validators.required]],
      IsGroupSession:[false,[]],
      notes:['',[Validators.maxLength(200)]],
    })

    this.hasId=this.route.snapshot.params['id'];

    if(this.hasId){
      
      this.rutinaSev.getXid(this.hasId).subscribe({
      next:(data)=>{
        this.form.patchValue(data)
      },
      error:(error)=>{
        alert(error.message)
      }
    })
    }
  
  }


  handlerSubmit(){

    if(this.form.invalid){return}
    if(!confirm("Desea guardar los datos?")){return}
    if(this.form.controls['customer'].value.trim()==''){return}

    if(this.hasId){
      const rutina: Rutina={id:this.hasId,...this.form.value}
      this.rutinaSev.put(rutina).subscribe({
        next:()=>{
          alert("Rutina modificada con exito")
          this.router.navigate(['/list'])
        },
        error:(error)=>{
          alert(error.message)
        }
      })
    }else{
      const rutina=this.form.value
      
      this.rutinaSev.post(rutina).subscribe({
        next:()=>{
          alert("Rutina Agregada con exito")
          this.router.navigate(['/list'])
        },
        error:(error)=>{
          alert(error.message)
        }
      })

    }


  }
}
