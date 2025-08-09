import { Component, inject } from '@angular/core';
import { Blogpost } from '../../../post/services/blogpost';
import { toSignal } from '@angular/core/rxjs-interop';
import { BlogPostHelper } from '../../../../core/helpers/blogpost-helper';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [DatePipe, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  blogPostService = inject(Blogpost);
  blogPosts = toSignal(this.blogPostService.getAllBlogs());
  convertTimestampToDate = BlogPostHelper.convertTimestampToDate;
}
