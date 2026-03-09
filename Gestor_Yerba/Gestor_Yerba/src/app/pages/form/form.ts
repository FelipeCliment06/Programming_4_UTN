import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { YerbaService } from '../../services/yerba-service';
import { ActivatedRoute, Router } from '@angular/router';
import Yerba from '../../models/Yerba';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form implements OnInit {


  form!:FormGroup;

  hasId?:string

  tipos:string[]=["Tradicional", "Suave", "Con Hierbas", "Orgánica", "Barbacuá", "Compuesta", "Cuyo Blend", "Premium"]


  constructor(private fb:FormBuilder, private yerbaServ:YerbaService, private router:Router, private route:ActivatedRoute){

  }

  ngOnInit(): void {
    this.form=this.fb.group({
      marca:['',Validators.required],
      tipo:['',Validators.required],
      despalada:[false,Validators.required],
      precio:[999,[Validators.required, Validators.min(1000)]],
    })

    this.hasId=this.route.snapshot.params['id'];

    if(this.hasId){
      this.yerbaServ.getXid(this.hasId).subscribe({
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
    if(this.form.controls['marca'].value.trim()==''){return}
    if(!confirm("Estas seguro de enivar estos datos?")){return}

    if(this.hasId){
      const yerba:Yerba={id:this.hasId,...this.form.value}

      this.yerbaServ.put(yerba).subscribe({
        next:()=>{
          alert("yerba modificada con exito!")
          this.router.navigate(['/list'])
        },
        error:(error)=>{
          alert(error.message)
        }
      })
    }else{
      const yerba=this.form.value

      this.yerbaServ.post(yerba).subscribe({
        next:()=>{
          alert("yerba agregada con exito!")
          this.router.navigate(['/list'])
        },
        error:(error)=>{
          alert(error.message)
        }
      })

    }


  }

  getMarca(){
    this.form.controls['marca']
  }

  getTouched(){
    this.form.touched
  }

}
