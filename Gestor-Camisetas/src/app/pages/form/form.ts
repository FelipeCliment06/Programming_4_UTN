import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TShirtService } from '../../services/t-shirt-service';
import { ActivatedRoute, Route, Router } from '@angular/router';
import Jersey from '../../models/Jersey';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form implements OnInit{

  form!:FormGroup;

  protected readonly sizes=['S','M','L','XL','XXL'];

  hasId?: string;
  

  constructor(private fb: FormBuilder, private jerseyServ:TShirtService, private router:Router, private route:ActivatedRoute ){}

  ngOnInit(): void {
    this.form=this.fb.group({
      team:['',[Validators.required] ],
      year:[0,[Validators.required,Validators.min(0)] ],
      size:['',[Validators.required] ],
      price:[0,[Validators.required,Validators.min(0)] ],
    })

    this.hasId = this.route.snapshot.params['id']


    if(this.hasId){
      this.jerseyServ.getXid(this.hasId).subscribe({
        next:(data)=>{
          this.form.patchValue(data)
        },
        error:(error)=>{
          alert(error.message)
        },
      })

    }

  }

  handleSubmit(){
    if(this.form.invalid){
      return;
    }

    if(!confirm("Are you sure you want to save this data bro?")){
      return
    }

    if(this.hasId){
      const jersey: Jersey={id:this.hasId,...this.form.value}
      this.jerseyServ.put(jersey).subscribe({
        next:()=>{
          alert('Edition confirmed')
          this.router.navigate(['/list'])
        },
        error:(error)=>{
          alert(error.message)
        }
      })
    }else{
      const jersey: Jersey=this.form.value;
      this.jerseyServ.post(jersey).subscribe({
        next:()=>{
          alert('Adding confirmed')
          this.router.navigate(['/list'])
        },
        error:(error)=>{
          alert(error.message)
        }
      })

    }



  }








}
