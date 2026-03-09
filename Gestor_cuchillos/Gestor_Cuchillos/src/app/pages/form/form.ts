import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CuchillosService } from '../../services/cuchillos-service';
import { ActivatedRoute, Router } from '@angular/router';
import Cuchillo from '../../models/Cuchillo';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form implements OnInit {


  hasId?:string;

  tipos: string[]=["Cocinero", "Campero","Serrucho"]

  form!:FormGroup;



  constructor(private fb:FormBuilder,private cuchilloServ:CuchillosService,private router:Router, private route : ActivatedRoute){

  }

  ngOnInit(): void {
    this.form=this.fb.group({
    nombre:['',Validators.required],
    tipo:['',Validators.required],
    largo_hoja:[0,[Validators.required, Validators.min(0)]],
    largo_total:[0,[Validators.required, Validators.min(0)]]

    })

    this.hasId=this.route.snapshot.params['id']

    if(this.hasId){
      this.cuchilloServ.getXid(this.hasId).subscribe({
        next:(data)=>{
          this.form.patchValue(data);
        },
        error:(error)=>{
          alert(error.message)
        }
      })
    }

  }


  handleSubmit(){

    if(this.form.controls['nombre'].value.trim()==''){return}
        

    if(this.form.invalid){return}

    if(!confirm("estas seguro de guardar los datos?")){return}

    if(this.hasId){
      const cuchillo:Cuchillo={id:this.hasId,...this.form.value}

      this.cuchilloServ.put(cuchillo).subscribe({
        next:()=>{
          alert("cuchillo editado con exito")
          this.router.navigate(['/list'])
        },
        error:(error)=>{
          alert(error.message)
        }
      })
    }else{
      
      const cuchillo: Cuchillo =this.form.value;

      this.cuchilloServ.post(cuchillo).subscribe({
        next:()=>{
          alert("cuchillo agregado con exito")
          this.router.navigate(['/list'])
        },
        error:(error)=>{
          alert(error.message)
        }
      })

    }


  }

}
