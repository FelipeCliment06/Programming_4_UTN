import { Component, OnInit } from '@angular/core';
import Book from '../../models/book';
import { BookService } from '../../services/book-service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit{


  books : Book []=[];


  constructor(private bookServ: BookService){

  }

  ngOnInit(): void {
  this.getBooks()  
  }


  getBooks(){
    this.bookServ.get().subscribe({
      next:(data)=>{
        this.books=data;
      },
      error:(error)=>{
        alert(error.message)
      }
    })
  }

  deleteBook(id:string){
    this.bookServ.delete(id).subscribe({
      next: ()=>{
        alert("Book eliminated succesfully")
        this.getBooks();
      },
      error: (error)=>{
        alert(error.message)
      }
    })

  }









}
