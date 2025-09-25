// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class AuthService {

//   constructor() { }
// }

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/app/environments/environment';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class AuthService {
databaseKey ;
  constructor(
    private http: HttpClient
  ) { 
   this.databaseKey = environment.servralUrl
  }

post_otppage(data: any): Observable<any> {
  return this.http.put<any>( `${this.databaseKey}/api/v1/crmcompanyregister/verify-otp`, data);
}

post_createtenant(data: any): Observable<any> {
  return this.http.post<any>( `${this.databaseKey}/api/v1/create-tenant/createtenant`, data);
}

post_logout(): Observable<any> {
   const token = localStorage.getItem('access-token'); // or sessionStorage or any other place you're storing it
  
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  
  return this.http.post<any>( `${this.databaseKey}/api/v1/auth/logout`,{},{ headers });
}

// Qatar Custom Login 
post_login(data: any): Observable<any> {
  return this.http.post<any>( `${this.databaseKey}/api/v1/usermanagement/login`, data);
}

post_registration(data: FormData, ): Observable<any> {
  return this.http.post<any>( `${this.databaseKey}/api/v1/usermanagement/signup`, data);
}


update_registration(data: FormData, id : any ): Observable<any> {
  return this.http.put<any>( `${this.databaseKey}/api/v1/usermanagement/edituserdetails/${id}`, data);
}

get_roles() : Observable<any>{
  return this.http.get<any>(`${this.databaseKey}/api/v1/rolemaster/list`);
}

get_portname() : Observable<any>{
  return this.http.get<any>(`${this.databaseKey}/api/v1/portmaster/list`);
}

get_userdetails(): Observable<any>{
  return this.http.get<any>(`${this.databaseKey}/api/v1/usermanagement/userdetails`)
}

get_singleuser(id : any) : Observable<any>{
  return this.http.get<any>(`${this.databaseKey}/api/v1/usermanagement/getuserbyid/${id}`);
}

get_singleuserdelete(id : any) : Observable<any>{
  return this.http.delete<any>(`${this.databaseKey}/api/v1/usermanagement/deleteuser/${id}`);
}

//  get_onedealdetails(id:any) : Observable<any>{
//     return this.http.get<any>(`${this.databaseKey}/api/v1/deal_by_id/${id}`);
//   };

// New Logs Details

post_inspectorlog(data: FormData): Observable<any> {
  return this.http.post<any>( `${this.databaseKey}/api/v1/inspectorlog`, data);
}

get_inspectorlog(status : any) : Observable<any>{
  return this.http.get<any>(`${this.databaseKey}/api/v1/inspectorlog/logdetails/${status}`);
}

get_singlelog(id : any) : Observable<any>{
  return this.http.get<any>(`${this.databaseKey}/api/v1/inspectorlog/${id}`);
}

update_inspectorlog( id: any, data: FormData): Observable<any> {
  return this.http.put<any>( `${this.databaseKey}/api/v1/inspectorlog/${id}`, data);
}

// Aproved and declined

post_approvedDeclined(id:any, data: any): Observable<any> {
  return this.http.put<any>( `${this.databaseKey}/api/v1/inspectorlog/editstorestatus/${id}`, data);
}

// Head Section Updated
update_headSection( id: any, data: FormData): Observable<any> {
  return this.http.put<any>( `${this.databaseKey}/api/v1/inspectorlog/updatelogdetailsheadsection/${id}`, data);
}

// Left Side Menu bar
get_leftsideMenubar() : Observable<any>{
  return this.http.get<any>(`${this.databaseKey}/api/V1/roleaccess`);
}

getCurrentUserRole(): string {
  const user = JSON.parse(localStorage.getItem('User Details') || '{}');
  return user.role?.role || '';
}

// Master API Items

get_reasonapi() : Observable<any>{
  return this.http.get<any>(`${this.databaseKey}/api/V1/reasonmaster`);
}

get_itemtypeapi() : Observable<any>{
  return this.http.get<any>(`${this.databaseKey}/api/V1/itemtypemaster`)
}

delete_itemapi(id : any) : Observable<any>{
  return this.http.delete<any>(`${this.databaseKey}/api/v1/inspectorlog/deleteitems/${id}`)
}

// attachementupload(){

post_attachmentitem(data: FormData): Observable<any> {
  return this.http.post<any>( `${this.databaseKey}/api/v1/inspectorlog/addimage`, data);
}


//warehouse master

get_warehouseApi() : Observable<any>{
  return this.http.get<any>(`${this.databaseKey}/api/v1/warehousemaster/warehouse`);
}

get_warehouse_rowApi(id : any) : Observable<any>{
  return this.http.get<any>(`${this.databaseKey}/api/v1/warehousemaster/warehouse/rows/${id}`);
}

get_warehouse_shelfApi(id : any) : Observable<any>{
  return this.http.get<any>(`${this.databaseKey}/api/v1/warehousemaster/warehouse/shelf/${id}`);
}

get_warehouse_sectionApi(id : any) : Observable<any>{
  return this.http.get<any>(`${this.databaseKey}/api/v1/warehousemaster/warehouse/section/${id}`);
}

get_vendortypeapi() : Observable<any>{
  return this.http.get<any>(`${this.databaseKey}/api/v1/vendormaster/list`)
}


// Ware House Management

get_warehouselog() : Observable<any>{
  return this.http.get<any>(`${this.databaseKey}/api/v1/warehousemaster/warehouse/listing/details`);
}

get_warehouse_lislog(id : any) : Observable<any>{
  return this.http.get<any>(`${this.databaseKey}/api/v1/warehousemaster/get/warehouse/item/details/${id}`);
}



}

