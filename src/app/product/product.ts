import { ChangeDetectorRef, Component } from '@angular/core';
import { Card } from '../card/card';
import { Api } from '../api-service';
@Component({
  selector: 'app-product',
  imports: [Card],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  products: any[] = [];
  constructor(private apiservice: Api,private cdr : ChangeDetectorRef) { }
  ngOnInit() {
    this.apiservice.getProducts().subscribe((data : any) => {
      this.products = data;
      this.cdr.detectChanges();
    });
  }
}