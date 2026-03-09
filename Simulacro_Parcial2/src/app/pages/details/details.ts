import { Component, OnInit } from '@angular/core';
import Book from '../../models/book';
import { BookService } from '../../services/book-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit{

  book ?: Book

  constructor(private bookServ:BookService, private route:ActivatedRoute){
  }

  ngOnInit(): void {
    const id= this.route.snapshot.params['id']
    this.bookServ.getXid(id).subscribe({
      next:(data)=>{
        this.book=data
      },
      error:(error)=>{
        alert(error.message)
      }
    })
  }

}
