import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NoteService } from '../../Services/note.service';

@Component({
  selector: 'app-add-note',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './add-note.component.html',
  styleUrl: './add-note.component.css'
})
export class AddNoteComponent {
  noteForm: FormGroup = new FormGroup({
    title: new FormControl("", [Validators.required]),
    content: new FormControl("", [Validators.required])
  });

  isLoading = false;
  errorMessage = "";

  constructor(private noteService: NoteService, private router: Router) {}

  handleAddNote() {
    if (this.noteForm.valid) {
      this.isLoading = true;

      this.noteService.setAddNote(this.noteForm.value).subscribe({
        next: (res) => {
          this.isLoading = false;
          this.router.navigate(['/home']);
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = err.error.message;
        }
      });
    }
  }
}
