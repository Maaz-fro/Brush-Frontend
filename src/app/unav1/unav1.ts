import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-unav1',
   standalone: true,
  imports: [RouterLink],
  templateUrl: './unav1.html',
  styleUrl: './unav1.css'
})
export class Unav1 {
 title:string= 'E-Commerce-2';
   logo: string = 'assets/image/logo.png';  

}
