import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { RegisterService } from '../service/register.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  usernameOrEmail: string = '';
  password: string = '';
  forgotEmail: string = '';
  
  showForgotPasswordPopup: boolean = false;
  showMessagePopup: boolean = false;
  popupMessage: string = '';
  currentToken: number | null = null; // Store the generated token temporarily
  currentEmail: string | null = null; // Store the current email

  constructor(private http: HttpClient, private router: Router, private registerService: RegisterService) {}

  // Xử lý đăng nhập
  login() {
    this.registerService.postLogin(this.usernameOrEmail, this.password).subscribe(
      (response: any) => {
        if (response.success) {
          localStorage.setItem('currentUser', JSON.stringify(response.user));
          alert("Đăng nhập thành công!");
          this.router.navigate(['/homepage']); // Redirect to homepage
        } else {
          alert("Email hoặc mật khẩu không chính xác!");
        }
      },
      (error: any) => {
        console.error("Đăng nhập thất bại:", error);
        alert("Đăng nhập thất bại! Vui lòng kiểm tra lại thông tin.");
      }
    );
  }

  toggleForgotPasswordPopup() {
    this.showForgotPasswordPopup = !this.showForgotPasswordPopup;
  }

  handleForgotPassword() {
    this.registerService.postForgotPassword(this.forgotEmail).subscribe(
      (response: any) => {
        if (response.success) {
          this.currentToken = this.generateToken();
          this.currentEmail = this.forgotEmail;
          alert(`Mã xác nhận của bạn là: ${this.currentToken}`);
          this.toggleForgotPasswordPopup();
        } else {
          alert("Email không tồn tại trong hệ thống!");
        }
      },
      (error: any) => {
        alert("Lỗi khi gửi mã xác nhận!");
      }
    );
  }

  generateToken() {
    return Math.floor(100000 + Math.random() * 900000);
  }
}