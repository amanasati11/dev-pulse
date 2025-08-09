import { Component, inject, input, OnInit, signal } from '@angular/core';
import { Blogpost } from '../../services/blogpost';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MarkdownModule } from 'ngx-markdown';
import { getDownloadURL } from '@angular/fire/storage';
import { Image } from '../../../../shared/services/image';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-post',
  imports: [ReactiveFormsModule, MarkdownModule],
  templateUrl: './edit-post.html',
  styleUrl: './edit-post.css',
})
export class EditPost implements OnInit {
  blogPostService = inject(Blogpost);
  imageService = inject(Image);
  router = inject(Router);
  contentData = signal('');

  ngOnInit(): void {
    this.blogPostService.getBlogPostBySlug(this.slug() ?? '').subscribe({
      next: (blogPost) => {
        this.editPostForm.patchValue({
          title: blogPost?.title,
          content: blogPost?.content,
          coverImageUrl: blogPost?.coverImageUrl,
          slug: blogPost?.slug,
        });

        this.contentData.set(blogPost?.content);
      },
    });
  }

  editPostForm = new FormGroup({
    slug: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    title: new FormControl<string>('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.maxLength(100),
        Validators.minLength(6),
      ],
    }),
    content: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(3000)],
    }),
    coverImageUrl: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });

  slug = input<string | undefined>(undefined);

  get title() {
    return this.editPostForm.controls.title;
  }

  get content() {
    return this.editPostForm.controls.content;
  }

  onCoverImageSelected(input: HTMLInputElement) {
    if (!input.files || input.files.length <= 0) {
      return;
    }
    const file: File = input.files[0];
    this.imageService.uploadImage(file.name, file).then((snapshot) => {
      getDownloadURL(snapshot.ref).then((downloadUrl) => {
        this.editPostForm.patchValue({
          coverImageUrl: downloadUrl,
        });
        alert('Image upload successful');
      });
    });
  }

  onContentChange() {
    this.contentData.set(this.editPostForm.getRawValue().content);
  }

  onFormSubmit() {
    if (this.editPostForm.invalid) {
      return;
    }

    const rawValue = this.editPostForm.getRawValue();

    this.blogPostService.updateBlogPost(
      rawValue.slug,
      rawValue.title,
      rawValue.content,
      rawValue.coverImageUrl
    );

    // this.router.navigateByUrl('/dashboard');
  }

  onDelete(slug: string) {
    this.blogPostService.deleteBlogPostBySlug(slug).subscribe({
      next: () => {
        this.router.navigateByUrl('/dashboard');
      },
    });
  }
}
