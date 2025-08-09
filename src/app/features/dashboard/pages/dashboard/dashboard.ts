import { Component, computed, inject } from '@angular/core';
import { DashboardStatistics } from '../../components/dashboard-statistics/dashboard-statistics';
import { Blogpost } from '../../../post/services/blogpost';
import { toSignal } from '@angular/core/rxjs-interop';
import { Timestamp } from '@angular/fire/firestore';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BlogPostHelper } from '../../../../core/helpers/blogpost-helper';

@Component({
  selector: 'app-dashboard',
  imports: [DashboardStatistics, DatePipe, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  blogPostService = inject(Blogpost);

  blogPosts = toSignal(this.blogPostService.getBlogPostByUser());
  totalBlogPosts = computed(() => {
    return this.blogPosts()?.length;
  });

  convertTimestampToDate = BlogPostHelper.convertTimestampToDate;
}
