import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BlogService } from '../../../../services/blog';
import { CategoryService } from '../../../../services/category';
import { Blog, Category } from '../../../../models/blog.model';

@Component({
  selector: 'app-blog-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './blog-forms.html',
  styleUrl: './blog-forms.css',
  providers: [BlogService, CategoryService]
})
export class BlogFormComponent implements OnInit {
  blog: Blog = {
    title: '',
    content: '',
    categoryId: 0,
    createdDate: new Date(),
    author: '',
    imageUrl: ''
  };
  categories: Category[] = [];
  isEditMode = false;
  isLoading = false;
  isSaving = false;
  errorMessage = '';
  blogId?: number;

  constructor(
    private blogService : BlogService,
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.blogId = +id;
      this.loadBlog(this.blogId);
    }
  }

  loadCategories(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (data: Category[]) => {
        this.categories = data;
      },
      error: (error: any) => {
        console.error('Error loading categories:', error);
      }
    });
  }

  loadBlog(id: number): void {
    this.isLoading = true;
    this.blogService.getBlogById(id).subscribe({
      next: (data: Blog) => {
        this.blog = data;
        this.isLoading = false;
      },
      error: (error: any) => {
        this.errorMessage = 'Failed to load blog';
        this.isLoading = false;
        console.error('Error loading blog:', error);
      }
    });
  }

  onSubmit(): void {
    if (!this.blog.title || !this.blog.content || !this.blog.categoryId) {
      this.errorMessage = 'Please fill in all required fields';
      return;
    }

    this.isSaving = true;
    this.errorMessage = '';

    if (this.isEditMode && this.blogId) {
      this.blogService.updateBlog(this.blogId, this.blog).subscribe({
        next: () => {
          this.router.navigate(['/admin/blogs']);
        },
        error: (error: any) => {
          this.errorMessage = 'Failed to update blog';
          this.isSaving = false;
          console.error('Error updating blog:', error);
        }
      });
    } else {
      this.blogService.createBlog(this.blog).subscribe({
        next: () => {
          this.router.navigate(['/admin/blogs']);
        },
        error: (error: any) => {
          this.errorMessage = 'Failed to create blog';
          this.isSaving = false;
          console.error('Error creating blog:', error);
        }
      });
    }
  }
}