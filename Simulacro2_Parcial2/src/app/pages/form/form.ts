import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductoService } from '../../services/producto-service';
import { ActivatedRoute, Router } from '@angular/router';
import Producto from '../../model/Producto';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form implements OnInit{

  hasId?:string;

  categories: string[]=["Hogar","Limpieza","Panaderia"];

  form!:FormGroup;


  constructor(private fb:FormBuilder,private productServ:ProductoService, private router:Router, private route: ActivatedRoute){

  }


  ngOnInit(): void {
    this.form=this.fb.group({
      
      name:['',Validators.required],
      stock:[0,[Validators.required,Validators.min(0)]],
      category:['',Validators.required],
      price:[0,[Validators.required,Validators.min(0)]],
    })

    this.hasId= this.route.snapshot.params['id']

    if(this.hasId){
      this.productServ.getXid(this.hasId).subscribe({
        next:(data)=>{
          this.form.patchValue(data)
        },
        error:(error)=>{
          (error.message)
        }
      })
    }
    
  }
  
  
  handlerSubmit(){

    if(this.form.invalid){
      return;
    }
    if(!confirm("estas seguro de guardar estos datos?")){
      return;
    }

    if(this.hasId){
      
      const prod:Producto ={ id:this.hasId, ...this.form.value }

      this.productServ.put(prod).subscribe({
        next:()=>{
          alert("edicion confirmada")
          this.router.navigate(['/list'])
        },
        error:(error)=>{
          alert(error.message)
        }
      })

    }else{
      const prod:Producto = this.form.value

      this.productServ.post(prod).subscribe({
        next:()=>{
          alert("carga confirmada")
          this.router.navigate(['/list'])
        },
        error:(error)=>{
          alert(error.message)
        }
      })

    

    }
  
  }
  







}
