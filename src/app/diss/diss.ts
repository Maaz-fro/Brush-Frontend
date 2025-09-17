import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface DissItem {
  id: number;
  name: string;
  price: number;
  image: string;
  qty: number;
}


@Injectable({
  providedIn: 'root'
})
export class Diss {
   private itemsSource = new BehaviorSubject<DissItem[]>([]);
  items$ = this.itemsSource.asObservable();

  add(item: DissItem) {
    const items = [...this.itemsSource.value];
    const existing = items.find(i => i.id === item.id);
    if (existing) {
      existing.qty += item.qty;      
    } else {
      items.push(item);
    }
    this.itemsSource.next(items);
  }
  
   clear() {
    this.itemsSource.next([]);
  }
  
}
