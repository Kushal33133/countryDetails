import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CountryService {

  constructor(private http:HttpClient) { }


  getAllCountries(){
   return this.http.get("https://restcountries.com/v3.1/all?fields=name,capital,region,flags")
  }


  getByRegion(region:string){
    return this.http.get(`https://restcountries.com/v3.1/region/${region}`)
  }


  getByName(name:string){
    return this.http.get(`https://restcountries.com/v3.1/name/${name}`)
  }


}
