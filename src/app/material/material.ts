import { Component,inject } from '@angular/core';
import {MatSlideToggle} from '@angular/material/slide-toggle';
import {MatAutocompleteModule} from '@angular/material/autocomplete';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { AsyncPipe, CommonModule, NgIf } from '@angular/common';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {Observable} from 'rxjs';
import {map, startWith} from 'rxjs/operators';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatButtonModule} from '@angular/material/button';
import {
  MatSnackBar,
  MatSnackBarAction,
  MatSnackBarActions,
  MatSnackBarLabel,
  MatSnackBarRef,
} from '@angular/material/snack-bar';
@Component({
  selector: 'app-material',
  imports: [MatSlideToggle, MatAutocompleteModule, FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    ReactiveFormsModule,
    AsyncPipe, MatSnackBarModule, MatButtonModule, NgIf,CommonModule],
  templateUrl: './material.html',
  styleUrl: './material.css',
})
export class Material {
  myControl = new FormControl('');
 options: string[] = ['One', 'Two', 'Three'];
  filteredOptions: Observable<string[]>;
  constructor() {
    this.filteredOptions = this.myControl.valueChanges.pipe(
      startWith(''),
      map(value => this._filter(value || '')),
    );
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();

    return this.options.filter(option => option.toLowerCase().includes(filterValue));
  }

  private snackBar = inject(MatSnackBar);
   durationInSeconds = 10;
  showSnack()
  {
    this.snackBar.open('Message archived', 'Undo', {
  duration: 3000
});
  }
  buttonvar:boolean = false;
  showpopup()
  {

    if(this.buttonvar == false)
    {
      this.buttonvar = true;
    }
    else
    {
      this.buttonvar = false;
    }
    console.log("Clicked")
  }
}
