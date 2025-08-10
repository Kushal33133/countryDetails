import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CountryService } from '../services/country.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { catchError, debounce, debounceTime, distinctUntilChanged, of, Subject, switchMap } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [CommonModule,FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'countryExplor';
  countries:any[]=[];
  selectedRegion:string="";
  inputSearch:string = "";
  searchSubject = new Subject<string>();
  isLoading: boolean = false;
noResults: boolean = false;


noDataFound = false;

constructor(private countryService: CountryService) {

this.searchSubject.pipe(
  debounceTime(500),
  switchMap(name =>
    this.countryService.getByName(name).pipe(
      catchError(err => {
        this.noDataFound = true;
        this.countries = [];
        return of([]); 
      })
    )
  )
).subscribe({
  next: (data: any) => {
    if (data && data.length > 0) {
      this.countries = data;
      this.noDataFound = false;
    } else {
      this.countries = [];
      this.noDataFound = true;
    }
  }
});

}


  ngOnInit(){
    this.countryService.getAllCountries().subscribe({
      next:(response)=>{
        this.noDataFound = false
        this.countries = response as any[]
      },
      error(err) {
        console.log(err)
      },
      
    })

  }


  onDataChanges(){
  this.countryService.getByRegion(this.selectedRegion).subscribe({
    next:(response)=>{
      this.noDataFound = false
      this.countries = response as any[];
    },
    error(err) {
      console.log(err)
    },
  })
  }

  getDataByName(value:string){
  //   this.countryService.getByName(this.inputSearch).subscribe({
  //        next:(response)=>{
  //     this.countries = response as any[];
  //   }
  //   })
  this.searchSubject.next(value)
  }


  resetFilters(){
    this.inputSearch = "";
        this.countryService.getAllCountries().subscribe({
      next:(response)=>{
        this.noDataFound = false
        this.countries = response as any[]
      },
      error(err) {
        console.log(err)
      },
      
    })
  }
}
