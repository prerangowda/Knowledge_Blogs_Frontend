import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BlogService } from '../../../services/blog';
import { CategoryService } from '../../../services/category';
import { Blog, Category } from '../../../models/blog.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  totalBlogs = 0;
  totalCategories = 0;
  recentBlogs: Blog[] = [];
  isLoading = true;

  constructor(
    private blogService: BlogService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.blogService.getAllBlogs().subscribe({
      next: (blogs) => {
        this.totalBlogs = blogs.length;
        this.recentBlogs = blogs.slice(0, 5);
      },
      error: (error) => console.error('Error loading blogs:', error)
    });

    this.categoryService.getAllCategories().subscribe({
      next: (categories) => {
        this.totalCategories = categories.length;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
        this.isLoading = false;
      }
    });
  }

  formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
}