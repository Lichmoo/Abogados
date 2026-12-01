import { Component, computed, input, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-formulario',
  styleUrl: './formulario.css',
  templateUrl: './formulario.html',
})
export class Formulario {
  fields = input<any[]>([]);
  submitForm = output<any>();

  form = computed(() => {
    const group: Record<string, FormControl> = {};

    this.fields().forEach((field) => {
      const validators = field.required ? [Validators.required] : [];
      const initialValue = field.value !== undefined && field.value !== null ? field.value : '';

      group[field.key] = new FormControl(initialValue, validators);
    });

    return new FormGroup(group);
  });

  onSubmit() {
    const currentForm = this.form();
    if (currentForm.valid) {
      this.submitForm.emit(currentForm.value);
      currentForm.reset();
    }
  }
}