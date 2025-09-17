import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router , RouterModule} from '@angular/router';
import { Diss, DissItem } from '../diss/diss';
import { Unnavbar } from '../unnavbar/unnavbar';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

@Component({
  selector: 'app-products',
   standalone: true,             
  imports: [CommonModule,Unnavbar],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class Products {

  constructor(
    private router: Router,
    private diss: Diss
  ) {}

   products: Product[] = [
    { id: 1, name: 'Brush Medium', price: 150, image: '/assets/image/brus1.PNG' },
    { id: 2, name: 'Smart Brush', price: 100, image: '/assets/image/brus3.PNG' },
    { id: 3, name: 'Black Brush Slim', price: 175, image: '/assets/image/brus4.PNG' },
    { id: 4, name: 'White Brush Slim', price: 165, image: '/assets/image/brus2.PNG' },
    { id: 5, name: 'Premium brush', price: 250, image: '/assets/image/brus5.PNG' },
    { id: 6, name: 'Toy Brush', price: 200, image: '/assets/image/brus6.PNG' },
    { id: 7, name: 'brush Wood', price: 300, image: '/assets/image/brus7.PNG' },
    { id: 8, name: 'Brush Normal', price: 150, image: '/assets/image/brus8.PNG' },
    { id: 9, name: 'Brush Proclinical 150r', price: 10000, image: '/assets/image/brus9.PNG' },
    { id: 10, name: 'Classic brush', price: 80, image: '/assets/image/brus10.PNG' }

  ];

  addToCart(product: Product) {
    // alert(`${product.name} added to cart!`);
    const dissItem: DissItem = { ...product, qty: 1 };
    this.diss.add(dissItem);
    this.router.navigate(['/cart']);
  }
}
