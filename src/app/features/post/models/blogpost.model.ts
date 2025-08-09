import { Timestamp } from '@angular/fire/firestore';

export interface IBlogpost {
  title: string;
  slug: string;
  content: string;
  coverImageUrl: string;
  publishedOn: Timestamp;
  userId: string;
}
