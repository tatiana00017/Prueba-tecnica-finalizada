import { Component } from '@angular/core';
import { PostComponent } from './components/post/post.component';
 
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PostComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {}
 
 