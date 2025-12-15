import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Apiservice } from '../../apiservice';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  // repeat=Array.from({length:6});
  products:any[]=[];
constructor(private apiservice1:Apiservice ){}
ngOnInit() {
  this.apiservice1.getProduct().subscribe((data:any)=>{
    this.products =data;
    console.log(data)

  });
}

}

