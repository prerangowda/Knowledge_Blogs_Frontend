import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { BlogService } from '../../services/blog';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin.html',
  styleUrls: ['./admin.css']
})
export class AdminComponent implements OnInit {
  blogs: any[] = [];
  loading = true;

  constructor(private blogService: BlogService, private authService: AuthService, private router: Router) {}

  ngOnInit() {
    this.loadBlogs();
  }

  loadBlogs() {
    this.loading = true;
    this.blogService.getAllBlogs().subscribe({
      next: (res) => {
        this.blogs = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading blogs', err);
        this.loading = false;
      }
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  editBlog(blogId: number) {
    this.router.navigate(['/edit-blog', blogId]);
  }

  deleteBlog(blogId: number) {
    if (confirm('Are you sure you want to delete this blog?')) {
      this.blogService.deleteBlog(blogId).subscribe({
        next: () => this.loadBlogs(),
        error: (err) => console.error(err)
      });
    }
  }
}
