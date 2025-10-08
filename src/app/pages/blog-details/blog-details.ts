import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BlogService } from '../../services/blog';
import { Blog } from '../../models/blog.model';

@Component({
  selector: 'app-blog-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './blog-details.html',
  styleUrl: './blog-details.css'
})
export class BlogDetailsComponent implements OnInit {
  blog: Blog | null = null;
  isLoading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private blogService: BlogService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadBlog(+id);
    }
  }

  loadBlog(id: number): void {
    this.blogService.getBlogById(id).subscribe({
      next: (data) => {
        this.blog = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Blog not found';
        this.isLoading = false;
        console.error('Error loading blog:', error);
      }
    });
  }

  formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}