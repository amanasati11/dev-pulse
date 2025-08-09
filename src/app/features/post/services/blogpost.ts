import { inject, Injectable } from '@angular/core';
import {
  collection,
  collectionData,
  deleteDoc,
  doc,
  docData,
  Firestore,
  query,
  setDoc,
  where,
  writeBatch,
} from '@angular/fire/firestore';
import { BlogPostHelper } from '../../../core/helpers/blogpost-helper';
import { from, Observable } from 'rxjs';
import { IBlogpost } from '../models/blogpost.model';
import { User } from '../../../core/services/user';
import data from '../data/sample.json';

@Injectable({
  providedIn: 'root',
})
export class Blogpost {
  firestore = inject(Firestore);
  userService = inject(User);

  // Create Post
  createBlogPost(title: string, content: string, coverImageUrl: string) {
    // set doc
    const blogPostDocumentRef = doc(
      this.firestore,
      'blog-posts',
      BlogPostHelper.createSlug(title)
    );
    setDoc(blogPostDocumentRef, {
      title: title,
      content: content,
      publishedOn: new Date(),
      coverImageUrl: coverImageUrl,
      userId: this.userService.currentUser()?.id,
    });
  }

  // Update Post
  updateBlogPost(
    slug: string,
    title: string,
    content: string,
    coverImageUrl: string
  ) {
    // set doc
    const blogPostDocumentRef = doc(this.firestore, 'blog-posts', slug);
    setDoc(blogPostDocumentRef, {
      title: title,
      content: content,
      publishedOn: new Date(),
      coverImageUrl: coverImageUrl,
      userId: this.userService.currentUser()?.id,
    });
  }

  // Delete Post
  deleteBlogPostBySlug(slug: string): Observable<void> {
    const blogPostDocumentRef = doc(this.firestore, 'blog-posts', slug);
    const promise = deleteDoc(blogPostDocumentRef);
    return from(promise);
  }

  // Get Posts by User
  getBlogPostByUser(): Observable<IBlogpost[]> {
    const blogPostCollectionRef = collection(this.firestore, 'blog-posts');

    const queryBlogPostByFilterByUser = query(
      blogPostCollectionRef,
      where('userId', '==', this.userService.currentUser()?.id)
    );

    return collectionData(queryBlogPostByFilterByUser, {
      idField: 'slug',
    }) as Observable<IBlogpost[]>;
  }

  // Get all Blogs
  getAllBlogs(): Observable<IBlogpost[]> {
    const blogPostCollectionRef = collection(this.firestore, 'blog-posts');

    return collectionData(blogPostCollectionRef, {
      idField: 'slug',
    }) as Observable<IBlogpost[]>;
  }

  // Get Post by Slug/id
  getBlogPostBySlug(slug: string): Observable<IBlogpost> {
    const blogPostDocumentRef = doc(this.firestore, 'blog-posts', slug);
    return docData(blogPostDocumentRef, {
      idField: 'slug',
    }) as Observable<IBlogpost>;
  }

  // Batch Create
  batchUpload(): Observable<void> {
    const batch = writeBatch(this.firestore);
    const blogs = data as {
      title: string;
      content: string;
      coverImageUrl: string;
    }[];

    blogs.forEach((blog) => {
      const blogPostDocumentRef = doc(
        this.firestore,
        'blog-posts',
        BlogPostHelper.createSlug(blog.title)
      );

      batch.set(blogPostDocumentRef, {
        title: blog.title,
        content: blog.content,
        coverImageUrl: blog.coverImageUrl,
        publishedOn: new Date(),
        userId: this.userService.currentUser()?.id,
      });
    });

    return from(batch.commit());
  }
}
