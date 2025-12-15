import { Component } from '@angular/core';
import { Apiservice } from '../../apiservice';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  products:any[]=[];
    constructor(private apiservice:Apiservice){}
    ngOnInit() {
      this.apiservice.getProduct().subscribe((data:any)=>{
        this.products =data;
        console.log(data);
      }
    )};
  

}
