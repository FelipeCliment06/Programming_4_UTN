import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LibroServicio } from '../../services/libro-servicio';
import { ActivatedRoute, Router } from '@angular/router';
import Libro from '../../models/Libro';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form implements OnInit{


  form!:FormGroup

  generos: string[]=["Terror", "Romance", "Ciencia Ficción", "Misterio", "Fantástico"];

  hasId?:string;



  constructor(private fb:FormBuilder, private libroServ:LibroServicio, private router:Router, private route: ActivatedRoute){}

  ngOnInit(): void {
    
    this.form=this.fb.group({
      titulo:['',Validators.required],
      autor:['',Validators.required],
      genero:['',Validators.required],
      anioPublicacion:[0,Validators.required],
    })

    this.hasId= this.route.snapshot.params['id'];

    if(this.hasId){

      this.libroServ.getXid(this.hasId).subscribe({
        next:(data)=>{
          this.form.patchValue(data)
        },
        error:(error)=>{
          alert(error.message)
        }
      })
    }

  }


  handleSubmit(){

    if(this.form.invalid){return}

    if(this.form.controls['titulo'].value.trim==""){return}

    if(!confirm("desea confirmar los datos")){return}

    if(this.hasId){

      const libro:Libro={id:this.hasId, ...this.form.value}

      this.libroServ.put(libro).subscribe({
        next:()=>{
          alert("libro modifica con exito")
          this.router.navigate(['/list'])
        },
        error:(error)=>{
          alert(error.message)
        }
      })

    }else{
      
      const libro= this.form.value

      this.libroServ.post(libro).subscribe({
        next:()=>{
          alert("libro agregado  con exito")
          this.router.navigate(['/list'])
        },
        error:(error)=>{
          alert(error.message)
        }
      })

    }


  }



}
