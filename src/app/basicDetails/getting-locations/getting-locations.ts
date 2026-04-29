import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-getting-locations',
  imports: [CommonModule],
  templateUrl: './getting-locations.html',
  styleUrl: './getting-locations.css',
})
export class GettingLocations {
  @Output() back = new EventEmitter<void>();
  @Output() submitForm = new EventEmitter<void>();
}
