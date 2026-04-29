import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-getting-roles',
  imports: [CommonModule],
  templateUrl: './getting-roles.html',
  styleUrl: './getting-roles.css',
})
export class GettingRoles {
  @Output() next = new EventEmitter<void>();
}
