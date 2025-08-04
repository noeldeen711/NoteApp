import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { NoteService } from '../../Services/note.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-note',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './update-note.component.html',
  styleUrl: './update-note.component.css'
})
export class EditNoteComponent implements OnInit {

  noteForm: FormGroup = new FormGroup({
    title: new FormControl("", [Validators.required]),
    content: new FormControl("", [Validators.required])
  });

  isLoading = false;
  errorMessage = "";
  noteId: string = "";

  constructor(
    private route: ActivatedRoute,
    private noteService: NoteService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.noteId = this.route.snapshot.paramMap.get('id')!;
    this.fetchNoteData();
  }

  fetchNoteData() {
    this.noteService.setUpdatedNote(this.noteId, this.fetchNoteData).subscribe({
      next: (res) => {
        this.noteForm.patchValue({
          title: res.note.title,
          content: res.note.content
        });
      },
      error: () => {
        this.errorMessage = "لم يتم العثور على الملاحظة.";
      }
    });
  }

  handleEditNote() {
    if (this.noteForm.valid) {
      this.isLoading = true;
      this.noteService.setUpdatedNote(this.noteId, this.noteForm.value).subscribe({
        next: () => {
          this.isLoading = false;
          this.router.navigate(['/home']);
        },
        error: () => {
          this.isLoading = false;
          this.errorMessage = "حدث خطأ أثناء تعديل الملاحظة.";
        }
      });
    }
  }
}
