import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TermosService } from '../../services/termos-service';
import { ActivatedRoute, Router } from '@angular/router';
import Termo from '../../models/Termo';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form implements OnInit {


  form!:FormGroup;

  hasId?:string;
  tipos:string[]=[
  "Termo clásico",
  "Botella térmica",
  "Termo con dispenser",
  "Mate térmico",
  "Termo eléctrico",
  "Botella deportiva",
  "Termo de acero inoxidable",
  "Cantimplora",
  "Jarra térmica",
  "Bidón de viaje"
]



  constructor(private fb:FormBuilder, private termoServ:TermosService, private router:Router, private route:ActivatedRoute){}


  ngOnInit(): void {
    this.form=this.fb.group({
      marca:['',Validators.required],
      tipo:['',Validators.required],
      color:['',Validators.required],
      capacidadLts:[0, [Validators.required,Validators.min(0)]],
      importado:[false, Validators.required],
      descripcion:['', Validators.required]
    })

    this.hasId=this.route.snapshot.params['id'];

    if(this.hasId){
      this.termoServ.getXid(this.hasId).subscribe({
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


    if(this.form.invalid){return}
    if(!confirm("desea confirmar los datos?")){return}
    if(this.form.controls['marca'].value.trim()==''){return}
    if(this.form.controls['color'].value.trim()==''){return}
    

    if(this.hasId){

      const termo:Termo={id:this.hasId, ...this.form.value}

      this.termoServ.put(termo).subscribe({
        next:()=>{
          alert("termo editado con exito");
          this.router.navigate(['/list'])
        },
        error:(error)=>{
          alert(error.message)
        }
      })


    }else{
      const termo=this.form.value

      this.termoServ.post(termo).subscribe({
        next:()=>{
          alert("termo agregado con exito");
          this.router.navigate(['/list'])
        },
        error:(error)=>{
          alert(error.message)
        }
      })

    }



  }




}
