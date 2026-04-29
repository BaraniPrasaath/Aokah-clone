import { Component } from '@angular/core';
import { GettingRoles } from '../getting-roles/getting-roles';
import { GettingNumbers } from '../getting-numbers/getting-numbers';
import { GettingLocations } from '../getting-locations/getting-locations';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-parent-component',
  imports: [GettingRoles, GettingNumbers, GettingLocations, CommonModule],
  templateUrl: './parent-component.html',
  styleUrl: './parent-component.css',
})
export class ParentComponent {
  currentStep = 1;
  totalSteps = 3;

  goNext() {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
    }
  }

  goBack() {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  get progressWidth() {
    return `${(this.currentStep / this.totalSteps) * 100}%`;
  }

  submitForm() {
    console.log('Form submitted');
    alert('Form submitted successfully');
  }
}
