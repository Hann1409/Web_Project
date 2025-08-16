import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: false,
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent implements OnInit {
  
  constructor() { }

  ngOnInit(): void {
    // Có thể thêm logic khởi tạo nếu cần
  }
}
