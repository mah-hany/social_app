import { Comment, CommentCreator } from './../../../core/interfaces/posts/posts';
import { Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { ApiServices } from '../../../core/services/api_services/api-services';
import { isPlatformBrowser } from '@angular/common';
import { Posts } from '../../../core/interfaces/posts/posts';
import { Userprofile } from '../../../core/interfaces/userprofile/userprofile';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-feedpage',
  imports: [FormsModule],
  templateUrl: './feedpage.html',
  styleUrl: './feedpage.css',
})
export class Feedpage implements OnInit {

  private readonly apiServices = inject(ApiServices)
  private readonly platformId = inject(PLATFORM_ID)
  token: any
  userdata: Userprofile | null = null;
  postid: any
  posts: Posts[] = [];
  comments:Comment[] = [];
  openMenuPostId: string | null = null;
  editingPostId: string | null = null;
  editBody: string = '';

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
        this.apiServices.getposts(this.token).subscribe({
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
  commentTextMap = new Map<string, string>();
  getCommentText(postid: string): string {
  return this.commentTextMap.get(postid) || '';
 }
 setCommentText(postid: string, value: string) {
  this.commentTextMap.set(postid, value);
 }
 createComment(postid: string) {
  const content = this.commentTextMap.get(postid)?.trim();
  if (!content) return;

  const formData = new FormData();
  formData.append('content', content);

  if (isPlatformBrowser(this.platformId)) {
    this.token = localStorage.getItem('token');
    this.apiServices.CreateComment(this.token, postid, formData).subscribe({
      next: (res) => {
        // ✅ add new comment to the map instantly
        const existing = this.commentsMap.get(postid) || [];
        this.commentsMap.set(postid, [...existing, res.data.comment]);

        // ✅ clear input
        this.commentTextMap.set(postid, '');

        // ✅ update count on the post
        const post = this.posts.find(p => p.id === postid);
        if (post) post.commentsCount++;
      },
      error: (err) => { console.log(err); }
    });
  }
 } 

 toggleMenu(postid: string) {
  this.openMenuPostId = this.openMenuPostId === postid ? null : postid;
 }
 startEdit(post: Posts) {
  this.editingPostId = post.id;
  this.editBody = post.body;
  this.openMenuPostId = null;
 }
 cancelEdit() {
  this.editingPostId = null;
  this.editBody = '';
 }
 saveEdit(postid: string) {
  if (!this.editBody.trim()) return;
  const formData = new FormData();
  formData.append('body', this.editBody.trim());

  this.token = localStorage.getItem('token');
  this.apiServices.updatePost(this.token, postid, formData).subscribe({
    next: (res) => {
      const post = this.posts.find(p => p.id === postid);
      if (post) post.body = this.editBody.trim();
      this.cancelEdit();
    },
    error: (err) => { console.log(err); }
  });
 }
 deletePost(postid: string) {
  this.token = localStorage.getItem('token');
  this.apiServices.deletePost(this.token, postid).subscribe({
    next: () => {
      this.posts = this.posts.filter(p => p.id !== postid); // ✅ remove from list
      this.openMenuPostId = null;
    },
    error: (err) => { console.log(err); }
  });
 }



}
