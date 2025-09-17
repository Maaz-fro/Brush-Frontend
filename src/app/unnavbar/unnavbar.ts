import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-unnavbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './unnavbar.html',
  styleUrl: './unnavbar.css'
})
export class Unnavbar {
  title:string= 'E-Commerce-2';
   logo: string = 'assets/image/logo.png';

}
