import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-payment',
  standalone: false,
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.css'
})
export class PaymentComponent implements OnInit {
  
  constructor() { }

  ngOnInit(): void {
    // Có thể thêm logic khởi tạo nếu cần
  }
}
