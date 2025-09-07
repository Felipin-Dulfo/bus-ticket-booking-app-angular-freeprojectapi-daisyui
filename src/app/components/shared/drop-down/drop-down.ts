import { Component, input, output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';

export interface DropDownOption {
  [key: string]: any;
}

@Component({
  selector: 'app-drop-down',
  imports: [
    ReactiveFormsModule,
    MatSelectModule,
    MatFormFieldModule    
  ],
  templateUrl: './drop-down.html',
  styleUrl: './drop-down.css'
})
export class DropDown {
  control = input.required<FormControl>();    
  options = input<DropDownOption[]>([]);
  optionsProps = input<string[]>([]);
  propToBeBinded = input<string>();  
  placeholder = input<string>('Select...');

  selectionChange = output<any>();

  onSelectionChange(event: MatSelectChange) {
    this.selectionChange.emit(event.value);
  }  
}
