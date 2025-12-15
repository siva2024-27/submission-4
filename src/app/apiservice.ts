import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  constructor(private http: HttpClient) { }
  getProduct() {
    return this.http.get<any>("https://dummyjson.com/products").pipe(
      map((res: any) => {
        return res.products;
      })
    )
  }
  getsingleProducts(id: string) {
    return this.http.get(`https://dummyjson.com/products/${id}`);
  }
}
