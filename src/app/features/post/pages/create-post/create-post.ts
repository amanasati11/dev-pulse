import { Component, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Blogpost } from '../../services/blogpost';
import { MarkdownModule } from 'ngx-markdown';
import { Image } from '../../../../shared/services/image';
import { getDownloadURL } from '@angular/fire/storage';

@Component({
  selector: 'app-create-post',
  imports: [ReactiveFormsModule, MarkdownModule],
  templateUrl: './create-post.html',
  styleUrl: './create-post.css',
})
export class CreatePost {
  blogPostService = inject(Blogpost);
  imageService = inject(Image);
  contentData = signal('');

  createPostForm = new FormGroup({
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

  get title() {
    return this.createPostForm.controls.title;
  }

  get content() {
    return this.createPostForm.controls.content;
  }

  onCoverImageSelected(input: HTMLInputElement) {
    if (!input.files || input.files.length <= 0) {
      return;
    }
    const file: File = input.files[0];
    this.imageService.uploadImage(file.name, file).then((snapshot) => {
      getDownloadURL(snapshot.ref).then((downloadUrl) => {
        this.createPostForm.patchValue({
          coverImageUrl: downloadUrl,
        });
        alert('Image upload successful');
      });
    });
  }

  onContentChange() {
    this.contentData.set(this.createPostForm.getRawValue().content);
  }

  onFormSubmit() {
    if (this.createPostForm.invalid) {
      return;
    }
    const formValue = this.createPostForm.getRawValue();
    this.blogPostService.createBlogPost(
      formValue.title,
      formValue.content,
      formValue.coverImageUrl,
    );

    alert('Data saved successfully');
    this.createPostForm.reset();
  }
}
