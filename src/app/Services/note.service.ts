import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { SetAddNote } from '../Interfaces/set-add-note';

@Injectable({
  providedIn: 'root'
})
export class NoteService {

  constructor(private httpClient:HttpClient) { }

  setAddNote(noteData:SetAddNote):Observable<any>{
    return this.httpClient.post(`${environment.baseUrl}/api/v1/notes`, noteData )
  }

  setGetNote():Observable<any>{
    return this.httpClient.get(`${environment.baseUrl}/api/v1/notes`)
  }

  setUpdatedNote(id:string , noteData:any):Observable<any>{
    return this.httpClient.put(`${environment.baseUrl}/api/v1/notes/${id}` , noteData  )
  }

  setDeletedNote(id:string):Observable<any>{
    return this.httpClient.delete(`${environment.baseUrl}/api/v1/notes/${id}`)
  }
}
