import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BLOG_POSTS, BlogPost } from '../../../data/blog.data';

@Component({
  selector: 'app-blog-list',
  imports: [RouterLink],
  templateUrl: './blog-list.html',
})
export class BlogListComponent {
  readonly posts: BlogPost[] = BLOG_POSTS;
}
