import { ChangeDetectorRef, Component } from '@angular/core';
import { Api } from '../api-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-productdetails',
  imports: [],
  templateUrl: './productdetails.html',
  styleUrl: './productdetails.css',
})
export class Productdetails {
  product: any;
  id: number =0;
  constructor(private apiservice: Api, private cdr: ChangeDetectorRef,private route: ActivatedRoute){}
  ngOnInit(){
    this.id = this.route.snapshot.params['id'];
    this.apiservice.getProductById(this.id).subscribe((data: any)=>{
      this.product = data;
      this.cdr.detectChanges();
    })
  }
}
