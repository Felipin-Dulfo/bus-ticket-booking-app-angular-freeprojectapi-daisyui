import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-search-result',
  imports: [],
  templateUrl: './search-result.html',
  styleUrl: './search-result.css'
})
export class SearchResult {
  private activatedRoute = inject(ActivatedRoute);

    constructor() {
      // Access route parameters
      this.activatedRoute.params.subscribe((params) => {
        // this.productId.set(params['id']);
        console.log(params);
      });
    }
}
