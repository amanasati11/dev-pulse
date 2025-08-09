import { Timestamp } from '@angular/fire/firestore';

export class BlogPostHelper {
  // example - This is a title for blog post
  // Result - this-is-a-title-for-blog-post-123
  static createSlug(title: string): string {
    const slug = title.toLowerCase().replace(/\s+/g, '-');
    const randomThreeDigitNo = Math.floor(Math.random() * 1000);
    return `${slug}-${randomThreeDigitNo}`;
  }

  static convertTimestampToDate(timestamp: Timestamp) {
    return timestamp.toDate();
  }
}
