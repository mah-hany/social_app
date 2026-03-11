import { Comment, CommentCreator } from './../../../core/interfaces/posts/posts';
import { Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { ApiServices } from '../../../core/services/api_services/api-services';
import { isPlatformBrowser } from '@angular/common';
import { Posts } from '../../../core/interfaces/posts/posts';
import { Userprofile } from '../../../core/interfaces/userprofile/userprofile';

@Component({
  selector: 'app-myposts',
  imports: [],
  templateUrl: './myposts.html',
  styleUrl: './myposts.css',
})
export class Myposts implements OnInit {

  private readonly apiServices = inject(ApiServices)
  private readonly platformId = inject(PLATFORM_ID)

    token: any
  userdata: Userprofile | null = null;
  postid: any
  posts: Posts[] = [];
  comments:Comment[] = [];

  commentsMap = new Map<string, Comment[]>(); 
  openComments = new Set<string>(); 

  ngOnInit(): void {
     if (isPlatformBrowser(this.platformId)) {
       if (localStorage.getItem('token')) {
         this.token = localStorage.getItem('token');
         this.apiServices.myprofile(this.token).subscribe({
           next: (res) => {
             this.userdata = res.data.user;
           },
           error: (err) => {
             console.log(err);
           }
         })
       }
     };

     if (isPlatformBrowser(this.platformId)) {
      if (localStorage.getItem('token')) {
        this.token = localStorage.getItem('token');
        this.apiServices.gethomefeed(this.token).subscribe({
          next: (res) => {
            this.posts = res.data.posts;
          },
          error: (err) => {
            console.log(err);
          }
        })
      }
    };
  }

  getcomment(postid: any){
        // Toggle close if already open
    if (this.openComments.has(postid)) {
      this.openComments.delete(postid);
      return;
    }

    // If already fetched, just open it
    if (this.commentsMap.has(postid)) {
      this.openComments.add(postid);
      return;
    }
    if (isPlatformBrowser(this.platformId)) {
      if (localStorage.getItem('token')) {
        this.token = localStorage.getItem('token');
        this.apiServices.getpostcomments(this.token, postid).subscribe({
          next: (res) => {
            this.comments = res.data.comments;
            this.commentsMap.set(postid, res.data.comments); // ✅ store per post
            this.openComments.add(postid);  
            console.log(res.data.comments);

          },
          error: (err) => {
            console.log(err);
          }
        })
      }
    };
  }

}
