import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; // For routerLink

interface Blog {
  id: number;
  title: string;
  content: string;
  imageUrl?: string;
  category?: string;
  author?: string;
  createdDate?: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  isLoading = true;
  errorMessage = '';

  blogs: Blog[] = [
    {
      id: 1,
      title: 'First Blog',
      content: 'This is the first blog content.',
      imageUrl: 'https://via.placeholder.com/150',
      category: 'Tech',
      author: 'Admin',
      createdDate: new Date().toISOString()
    },
    {
      id: 2,
      title: 'Second Blog',
      content: 'This is the second blog content.',
      imageUrl: 'https://via.placeholder.com/150',
      category: 'News',
      author: 'Admin',
      createdDate: new Date().toISOString()
    }
  ];

  getExcerpt(content: string, length: number = 100): string {
    return content.length > length ? content.substring(0, length) + '...' : content;
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toDateString();
  }
}
