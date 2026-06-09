import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BLOG_POSTS, BlogPost } from '../../../data/blog.data';

@Component({
  selector: 'app-blog-detail',
  imports: [RouterLink],
  templateUrl: './blog-detail.html',
})
export class BlogDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);

  readonly post = signal<BlogPost | null>(null);

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');
    this.post.set(BLOG_POSTS.find(p => p.slug === slug) ?? null);
  }
}
