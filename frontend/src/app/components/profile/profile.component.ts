import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  user: any;
  selectedFile: File | null = null;
  uploadMessage: string = '';

  constructor(private authService: AuthService) { }

  ngOnInit() {
    this.user = this.authService.getUser();
  }

  getInitials(): string {
    if (!this.user || !this.user.username) return '';
    return this.user.username.substring(0, 2).toUpperCase();
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      if (file.type === 'application/pdf') {
        this.selectedFile = file;
        this.uploadMessage = '';
      } else {
        this.selectedFile = null;
        this.uploadMessage = 'Only PDF files are allowed.';
      }
    }
  }

  uploadResume() {
    if (this.selectedFile) {
      this.authService.uploadResume(this.selectedFile).subscribe({
        next: (res) => {
          this.uploadMessage = 'Resume uploaded successfully!';
          this.user.resume = res.resumePath;
          this.selectedFile = null;
        },
        error: (err) => {
          this.uploadMessage = 'Error uploading resume.';
          console.error(err);
        }
      });
    }
  }

  getResumeUrl(): string {
    return this.user?.resume ? `http://localhost:5001/${this.user.resume}` : '';
  }
}
