import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../../services/category';
import { Category } from '../../../models/blog.model';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class CategoriesComponent implements OnInit {
  categories: Category[] = [];
  isLoading = true;
  errorMessage = '';
  showForm = false;
  isEditMode = false;
  isSaving = false;
  
  currentCategory: Category = {
    name: '',
    description: ''
  };

  constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.isLoading = true;
    this.categoryService.getAllCategories().subscribe({
      next: (data) => {
        this.categories = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to load categories';
        this.isLoading = false;
        console.error('Error loading categories:', error);
      }
    });
  }

  openCreateForm(): void {
    this.isEditMode = false;
    this.currentCategory = { name: '', description: '' };
    this.showForm = true;
  }

  openEditForm(category: Category): void {
    this.isEditMode = true;
    this.currentCategory = { ...category };
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
    this.currentCategory = { name: '', description: '' };
    this.errorMessage = '';
  }

  onSubmit(): void {
    if (!this.currentCategory.name) {
      this.errorMessage = 'Category name is required';
      return;
    }

    this.isSaving = true;
    this.errorMessage = '';

    if (this.isEditMode && this.currentCategory.id) {
      this.categoryService.updateCategory(this.currentCategory.id, this.currentCategory).subscribe({
        next: () => {
          this.loadCategories();
          this.closeForm();
          this.isSaving = false;
        },
        error: (error) => {
          this.errorMessage = 'Failed to update category';
          this.isSaving = false;
          console.error('Error updating category:', error);
        }
      });
    } else {
      this.categoryService.createCategory(this.currentCategory).subscribe({
        next: () => {
          this.loadCategories();
          this.closeForm();
          this.isSaving = false;
        },
        error: (error) => {
          this.errorMessage = 'Failed to create category';
          this.isSaving = false;
          console.error('Error creating category:', error);
        }
      });
    }
  }

  deleteCategory(id: number | undefined): void {
    if (!id) return;
    
    if (confirm('Are you sure you want to delete this category? This may affect associated blogs.')) {
      this.categoryService.deleteCategory(id).subscribe({
        next: () => {
          this.loadCategories();
        },
        error: (error) => {
          alert('Failed to delete category. It may be in use by blogs.');
          console.error('Error deleting category:', error);
        }
      });
    }
  }
}