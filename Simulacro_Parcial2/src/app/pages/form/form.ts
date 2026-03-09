import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BookService } from '../../services/book-service';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { routes } from '../../app.routes';
import Book from '../../models/book';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form implements OnInit{
  genres: string[]=["Science fiction","Action","Suspense","Drama","Animated"];

  form!: FormGroup;
  
  hasId?:string;

  
  constructor(private fb:FormBuilder, private bookServ: BookService, private router : Router, private route:ActivatedRoute){

  }


  ngOnInit(): void {
    
    this.form = this.fb.group({
      title: ['', [Validators.required],],
      author:['', [Validators.required],],
      genre: ['', [Validators.required],],
      year:[0, [Validators.required, Validators.minLength(4),Validators.max(2025), Validators.maxLength(4)],],
      ATP:[]
    })

this.hasId=this.route.snapshot.params['id']

    if(this.hasId){
      this.bookServ.getXid(this.hasId).subscribe({
        next:(book)=>{
          this.form.patchValue(book)
        },
        error:(error)=>{
          alert(error.message)
        }
      })
    }

  }

  handleSubmit(){
    if(this.form.invalid){
      return;
    }

    if(!confirm("Are you sure to save this data?")){
      return
    }

    if(this.hasId){
      const book:Book={id: this.hasId, ...this.form.value}
      this.bookServ.put(book).subscribe({
        next:()=>{
          alert('Edition confirmed')
          this.router.navigate(['/list'])
        },
        error:(error)=>{
          alert(error.message)
        }
      })

    }else{
      const book: Book = this.form.value;
      this.bookServ.post(book).subscribe({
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
