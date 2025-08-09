import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Navbar } from '../../../services/navbar';
import { IUser } from '../../../models/user.model';
import { Blogpost } from '../../../../features/post/services/blogpost';

@Component({
  selector: 'app-logged-in-functionality',
  imports: [RouterLink],
  templateUrl: './logged-in-functionality.html',
  styleUrl: './logged-in-functionality.css',
})
export class LoggedInFunctionality {
  navbarService = inject(Navbar);
  user = input.required<IUser>();
  blogPostService = inject(Blogpost);

  createBatch() {
    this.blogPostService.batchUpload().subscribe({
      next: () => {
        alert('Batch Finished Successfully.');
      },
    });
  }
}
