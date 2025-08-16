import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RegisterService } from '../service/register.service';
import { User } from '../models/product.interface';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  username: string = '';
  email: string = '';
  password: string = '';

  constructor(private router: Router, private registerService: RegisterService) {}

  onSubmit() {
    // Kiểm tra các trường input
    if (!this.username || !this.email || !this.password) {
      alert('Vui lòng điền đầy đủ thông tin!');
      return;
    }

    // Gửi yêu cầu đăng ký đến backend
    this.registerService.postRegister({ username: this.username, email: this.email, password: this.password })
      .subscribe({
        next: (response) => {
          alert('Đăng ký thành công!');
          this.router.navigate(['/login']);
        },
        error: (error) => {
          // Check if error message exists
          const errorMessage = error.error?.error || 'An unknown error occurred';
          alert(errorMessage);
        }
      });
  }
}
