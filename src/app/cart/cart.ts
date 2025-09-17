import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Diss, DissItem } from '../diss/diss';
import { Unav1} from '../unav1/unav1';
import { Router } from '@angular/router';




@Component({
  selector: 'app-cart',
  standalone:true,
  imports: [CommonModule,Unav1],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
  items: DissItem[] = [];
  total = 0;

  constructor(private diss: Diss, private router: Router) {
    this.diss.items$.subscribe(list => {
      this.items = list;
      this.total = list.reduce((sum, i) => sum + i.price * i.qty, 0);
    });
  }

 
  

  

  clearCart() {
    this.diss.clear();
  }

goToProducts() {
  this.router.navigate(['/products']);
}


}



