import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { Cart } from './cart/cart';
import { About } from './about/about';
import { Fake } from './fake/fake';




export const routes: Routes = [
   { path: '', component: Home },
   { path: 'home', component: Home },

  { path: 'products', component: Products },
  { path: 'cart', component: Cart },
  { path: 'about', component: About },
  { path: 'fake', component: Fake }



];


