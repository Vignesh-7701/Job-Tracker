import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JobNote } from '../models/job-note';

@Injectable({
    providedIn: 'root'
})
export class NoteService {
    private apiUrl = 'http://localhost:5001/api/jobs';

    constructor(private http: HttpClient) { }

    getNotes(jobId: number): Observable<JobNote[]> {
        return this.http.get<JobNote[]>(`${this.apiUrl}/${jobId}/notes`);
    }

    addNote(jobId: number, content: string): Observable<JobNote> {
        return this.http.post<JobNote>(`${this.apiUrl}/${jobId}/notes`, { content, type: 'note' });
    }
}
