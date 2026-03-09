import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ServiceEquipo } from '../../services/service-equipo';
import { ActivatedRoute, Router } from '@angular/router';
import Equipo from '../../models/Equipo';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form implements OnInit{

  form !: FormGroup

  hasId?:string

  constructor(private fb:FormBuilder, private equipoServ:ServiceEquipo, private router:Router,private route:ActivatedRoute){
    
  }

  ngOnInit(): void {
    this.form = this.fb.group({
      nombre: ['',Validators.required],
      nombreTecnico:['',[Validators.required]],
      anioCreacion: ['',[Validators.required,Validators.min(1850),Validators.max(2025)]]
    })

    this.hasId= this.route.snapshot.params['id']

    if(this.hasId){
      this.equipoServ.getXid(this.hasId).subscribe({
        next:(equipo)=>{
          this.form.patchValue(equipo)

        },
        error:(error) =>{
          alert(error.message)
        }
      
      })
    }

  }

  manejarForm(){
    if(this.form.invalid){
      return;
    }
    if(this.hasId){
      const equipo: Equipo= {id:this.hasId, ...this.form.value}
      this.equipoServ.put(equipo).subscribe(
        {
          next: ()=> {
            alert('edicion finalizada con exito')
            this.router.navigate(['/list'])
          }, error:(error)=>{
            alert(error.message)
          }
        }
      )
    }else{
      const equipo = this.form.value
      this.equipoServ.post(equipo).subscribe(
        {
          next: ()=> {
            alert('edicion finalizada con exito')
            this.router.navigate(['/list'])
          }, error:(error)=>{
            alert(error.message)
          }
        }
      )
    }

  }


}


