import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JobApplication } from '../models/job-application';

@Injectable({
  providedIn: 'root'
})
export class JobService {
  private apiUrl = 'http://localhost:5001/api/jobs';

  constructor(private http: HttpClient) { }

  getJobs(): Observable<JobApplication[]> {
    return this.http.get<JobApplication[]>(this.apiUrl);
  }

  addJob(job: JobApplication): Observable<JobApplication> {
    return this.http.post<JobApplication>(this.apiUrl, job);
  }

  updateJob(job: JobApplication): Observable<JobApplication> {
    const url = `${this.apiUrl}/${job.id}`;
    return this.http.put<JobApplication>(url, job);
  }

  deleteJob(id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete(url);
  }
}
