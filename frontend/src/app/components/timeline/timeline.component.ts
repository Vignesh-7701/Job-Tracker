import { Component, Input, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NoteService } from '../../services/note.service';
import { JobNote } from '../../models/job-note';

@Component({
    selector: 'app-timeline',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './timeline.component.html',
    styleUrl: './timeline.component.css'
})
export class TimelineComponent implements OnInit, OnChanges {
    @Input() jobId!: number;
    notes: JobNote[] = [];
    newNoteContent = '';

    constructor(private noteService: NoteService) { }

    ngOnInit(): void {
        if (this.jobId) {
            this.loadNotes();
        }
    }

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['jobId'] && !changes['jobId'].firstChange) {
            this.loadNotes();
        }
    }

    loadNotes() {
        this.noteService.getNotes(this.jobId).subscribe(notes => {
            this.notes = notes;
        });
    }

    addNote() {
        if (!this.newNoteContent.trim()) return;

        this.noteService.addNote(this.jobId, this.newNoteContent).subscribe(note => {
            this.notes.unshift(note);
            this.newNoteContent = '';
        });
    }

    getIcon(type: string): string {
        switch (type) {
            case 'status_change': return 'fas fa-exchange-alt';
            case 'interview': return 'fas fa-user-clock';
            default: return 'fas fa-sticky-note';
        }
    }
}
