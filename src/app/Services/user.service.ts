import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../Interfaces/user';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { LoginUser } from '../Interfaces/login-user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private httpClient : HttpClient) { }

  signUp(userData : User): Observable<any>{
    return this.httpClient.post(`${environment.baseUrl}/api/v1/users/signUp`, userData)
  }

  signIn(userData : LoginUser): Observable<any>{
    return this.httpClient.post(`${environment.baseUrl}/api/v1/users/signIn`, userData)
  }
}
