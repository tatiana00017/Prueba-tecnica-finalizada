import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Post } from '../../models/post';
import { PostService } from '../../services/post.service';
 
@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.css']
})
export class PostComponent {
  post: Post = {
    title: '',
    body: '',
    userId: 1
  };
 
  response: any = null;
 
  constructor(private postService: PostService) {}
 

  getPost() {
    this.postService.getPost(1).subscribe({
      next: (data) => this.response = data,
      error: (err) => this.response = { error: 'Error al obtener post', details: err }
    });
  }
 

  createPost() {
    this.postService.createPost(this.post).subscribe({
      next: (data) => this.response = data,
      error: (err) => this.response = { error: 'Error al crear post', details: err }
    });
  }
 

  updatePost() {
    this.postService.updatePost(1, this.post).subscribe({
      next: (data) => this.response = data,
      error: (err) => this.response = { error: 'Error al actualizar post', details: err }
    });
  }
 

  deletePost() {
    this.postService.deletePost(1).subscribe({
      next: () => this.response = { message: '✅ Post eliminado correctamente' },
      error: (err) => this.response = { error: 'Error al eliminar post', details: err }
    });
  }
}
 