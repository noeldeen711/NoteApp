// home.component.ts
import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NoteService } from '../../Services/note.service';
import { NotesRespones } from '../../Interfaces/notes-respones';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
  private readonly noteService = inject(NoteService)
  private readonly router = inject(Router)
  notes = signal<NotesRespones[]>([])


  ngOnInit(): void {
    const token = localStorage.getItem('userToken');

    if (!token) {
      this.router.navigate(['/login']);
      return;
    }

    this.noteService.setGetNote().subscribe({
      next: (res) => {
        console.log(res);
        if (res.notes && res.notes.length > 0) {
          this.notes.set(res.notes);
        } else {
          console.warn("No notes found for this user.");
          this.notes.set([]); 
        }
      },
      error: (err) => {
        if (err.status === 404 && err.error?.msg === 'not notes found') {
          console.warn("No notes in database (404 from server).");
          this.notes.set([]);
        } else {
          console.error(err);
        }
      }
    });
  }

  deleteNote(id: string) {
    this.noteService.setDeletedNote(id).subscribe({
      next: res => {
        console.log('Note deleted');
        this.noteService.setGetNote().subscribe({
          next: (res) => {
            if (res.notes && res.notes.length > 0) {
              this.notes.set(res.notes);
            } else {
              this.notes.set([]);
            }
          },
          error: (err) => {
            console.error(err);
          }
        });

      },
      error: err => {
        console.error(err);
      }
    });
  }


}
