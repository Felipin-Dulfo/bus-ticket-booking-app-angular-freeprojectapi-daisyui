import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ISearchBus, Search } from '../../model/model';
import { SearchService } from '../../services/search';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-search-result',
  imports: [DatePipe, RouterLink],
  templateUrl: './search-result.html',
  styleUrl: './search-result.css'
})
export class SearchResult {
  private activatedRoute = inject(ActivatedRoute);
  searchObj: Search = new Search();
  searchService = inject(SearchService);
  searchData: ISearchBus[] = [];

  constructor() {
    // Access route parameters
    this.activatedRoute.params.subscribe((params) => {
      // debugger;
      this.searchObj.fromLocationId = params['from'];
      this.searchObj.toLocationId = params['to'];
      this.searchObj.date = params['date'];
      this.getSearchResult();
    });
  }

  getSearchResult() {
    this.searchService.searchBus(this.searchObj.fromLocationId, this.searchObj.toLocationId, this.searchObj.date).subscribe((res: any) => {
      this.searchData = res;
      // debugger;
    })
  }
}
