import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; 
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink,RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {
   title:string= 'E-Commerce-2';
   logo: string = 'assets/image/logo.png';

  


   
}

