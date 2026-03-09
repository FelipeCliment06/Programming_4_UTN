import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatesServices } from '../../services/mates-services';
import { ActivatedRoute, Route, Router } from '@angular/router';
import Mate from '../../models/Mate';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form implements OnInit{

  hasId?:string;

  materiales=["Algarrobo","Calabaza","AceroInox","Vidrio","Plastico"];

  form!:FormGroup;


  constructor(private fb:FormBuilder, private mateServ:MatesServices, private router:Router, private route:ActivatedRoute){}

  ngOnInit(): void {
    this.form=this.fb.group({
      nombre:['',Validators.required],
      modelo:['',Validators.required],
      material:['',Validators.required],
      precio:[999,[Validators.required, Validators.min(1000)]],
      descripcion:['']
    })


    this.hasId= this.route.snapshot.params['id'];
    
    if(this.hasId){
      this.mateServ.getXid(this.hasId).subscribe({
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

    if(this.form.controls['nombre'].value.trim()==""){return}

    if(this.form.invalid){return}

    if(!confirm("Desea enviar estos datos?")){return}

    if(this.hasId){
      const mate:Mate={id:this.hasId, ...this.form.value}

      this.mateServ.put(mate).subscribe({
        next:()=>{
          alert("mate editado con exito");
          this.router.navigate(['/list'])
        },
        error:(error)=>{
          alert(error.message)
        }
      })

    }else{

      const mate: Mate=this.form.value;

      this.mateServ.post(mate).subscribe({
        next:()=>{
          alert("mate agregado con exito")
          this.router.navigate(['/list'])
        },
        error:(error)=>{
          alert(error.message)
        }
      })

    }

  }

  get nombre(){
    return this.form.controls['nombre']
  }
  get modelo(){
    return this.form.controls['modelo']
  }
  get material(){
    return this.form.controls['material']
  }
  get precio(){
    return this.form.controls['precio']
  }
  get descripcion(){
    return this.form.controls['descripcion']
  }

  get dirty(){
    return this.form.dirty;
  }

  get touched(){
    return this.form.touched;
  }




  

  
}
