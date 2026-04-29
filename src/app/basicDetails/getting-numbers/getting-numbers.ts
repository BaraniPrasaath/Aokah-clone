import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-getting-numbers',
  imports: [CommonModule],
  templateUrl: './getting-numbers.html',
  styleUrl: './getting-numbers.css',
})
export class GettingNumbers {
  @Output() next = new EventEmitter<void>();
  @Output() back = new EventEmitter<void>();
}
