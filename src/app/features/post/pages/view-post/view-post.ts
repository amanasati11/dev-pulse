import { Component, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Blogpost } from '../../services/blogpost';
import { filter, switchMap } from 'rxjs';
import { DatePipe } from '@angular/common';
import { BlogPostHelper } from '../../../../core/helpers/blogpost-helper';
import { MarkdownComponent } from 'ngx-markdown';

@Component({
  selector: 'app-view-post',
  imports: [DatePipe, MarkdownComponent],
  templateUrl: './view-post.html',
  styleUrl: './view-post.css',
})
export class ViewPost {
  private blogPostService = inject(Blogpost);
  slug = input<string | undefined>(undefined);
  slug$ = toObservable(this.slug);
  convertTimestampToDate = BlogPostHelper.convertTimestampToDate;

  blogPost = toSignal(
    this.slug$.pipe(
      filter((slug) => slug !== undefined),
      switchMap((slug) => this.blogPostService.getBlogPostBySlug(slug))
    )
  );
}
