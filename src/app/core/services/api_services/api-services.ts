import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiServices {

  private readonly  httpClient =inject( HttpClient )

  baseurl='https://route-posts.routemisr.com';

  singin(data:any): Observable<any>{
   return this.httpClient.post(`${this.baseurl}/users/signin`, data)
  }
  singup(data:any): Observable<any>{
    return this.httpClient.post(`${this.baseurl}/users/signup`, data)
  }
  myprofile(token:any): Observable<any>{
    return this.httpClient.get(`${this.baseurl}/users/profile-data`,{headers:{Authorization: `Bearer ${token}`}})
  }
  userprofile(token:any): Observable<any>{
    return this.httpClient.get(`${this.baseurl}/users/${token}/profile`,{headers:{Authorization: `Bearer ${token}`}})
  }
  getposts(token:any): Observable<any>{ 
    return this.httpClient.get(`${this.baseurl}/posts`,{headers:{Authorization: `Bearer ${token}`}})
  }
  gethomefeed(token:any): Observable<any>{
    return this.httpClient.get(`${this.baseurl}/posts/feed?only=following&limit=10`,{headers:{Authorization: `Bearer ${token}`}})
  }
  getpostcomments(token:any, postid:any): Observable<any>{ 
    return this.httpClient.get(`${this.baseurl}/posts//${postid}/comments?page=1&limit=10`,{headers:{Authorization: `Bearer ${token}`}})
  }
  CreateComment(token: any, postid: any, data: FormData): Observable<any> {
  return this.httpClient.post(
    `${this.baseurl}/posts//${postid}/comments`,
    data,
    { headers: { Authorization: `Bearer ${token}` } }
  );
 }
  GetCommentReplies(token:any, postid:any, commentid:any): Observable<any>{ 
    return this.httpClient.get(`${this.baseurl}/posts//${postid}/comments//${commentid}/replies?page=1&limit=10`,{headers:{Authorization: `Bearer ${token}`}})
  }
  changePassword(token:any, postid:any ): Observable<any>{ 
    return this.httpClient.get(`${this.baseurl}/posts//${postid}/comments?page=1&limit=10`,{headers:{Authorization: `Bearer ${token}`}})
  }
  UploadProfilePhoto(token:any, data:any): Observable<any>{ 
    return this.httpClient.post(`${this.baseurl}/users/upload-photo`, data, {headers:{Authorization: `Bearer ${token}`}})
  }


  getNotifications(token: any): Observable<any> {
  return this.httpClient.get(
    `${this.baseurl}/notifications?unread=false&page=1&limit=10`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
 }

getUnreadCount(token: any): Observable<any> {
  return this.httpClient.get(
    `${this.baseurl}/notifications/unread-count`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
 }

 markNotificationAsRead(token: any, id: string): Observable<any> {
  return this.httpClient.patch(
    `${this.baseurl}/notifications//${id}/read`, // ✅ double slash like other endpoints
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
 }

 markAllNotificationsAsRead(token: any): Observable<any> {
  return this.httpClient.patch(
    `${this.baseurl}/notifications/read-all`, // ✅ not mark-all-read
    {},
    { headers: { Authorization: `Bearer ${token}` } }
  );
 }
 updatePost(token: any, postid: string, formData: FormData): Observable<any> {
  return this.httpClient.put(
    `${this.baseurl}/posts//${postid}`,
    formData,
    { headers: { Authorization: `Bearer ${token}` } }
  );
 }

 deletePost(token: any, postid: string): Observable<any> {
  return this.httpClient.delete(
    `${this.baseurl}/posts//${postid}`,
    { headers: { Authorization: `Bearer ${token}` } }
  );
 }


  createpost(token: any, formData: FormData): Observable<any> {
   return this.httpClient.post(`${this.baseurl}/users/change-password`, formData, {
    headers: { Authorization: `Bearer ${token}` }
  });
  
}

}
