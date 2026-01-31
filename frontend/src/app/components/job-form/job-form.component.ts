import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { JobService } from '../../services/job.service';

@Component({
  selector: 'app-job-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './job-form.component.html',
  styleUrl: './job-form.component.css'
})
export class JobFormComponent implements OnInit {
  jobForm: FormGroup;
  isEditMode = false;
  jobId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private jobService: JobService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.jobForm = this.fb.group({
      company: ['', Validators.required],
      position: ['', Validators.required],
      status: ['Applied', Validators.required],
      dateApplied: [new Date().toISOString().substring(0, 10)],
      interviewDate: [''],
      deadline: [''],
      notes: ['']
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.jobId = +idParam;
      this.isEditMode = true;
      this.jobService.getJobs().subscribe(jobs => {
        const job = jobs.find(j => j.id === this.jobId);
        if (job) {
          this.jobForm.patchValue({
            company: job.company,
            position: job.position,
            status: job.status,
            dateApplied: job.dateApplied ? new Date(job.dateApplied).toISOString().substring(0, 10) : '',
            interviewDate: job.interviewDate ? new Date(job.interviewDate).toISOString().slice(0, 16) : '',
            deadline: job.deadline ? new Date(job.deadline).toISOString().substring(0, 10) : '',
            notes: job.notes
          });
        }
      });
    }
  }

  onSubmit(): void {
    if (this.jobForm.valid) {
      const jobData = this.jobForm.value;

      if (this.isEditMode && this.jobId) {
        this.jobService.updateJob({ ...jobData, id: this.jobId }).subscribe(() => {
          this.router.navigate(['/jobs']);
        });
      } else {
        this.jobService.addJob(jobData).subscribe(() => {
          this.router.navigate(['/jobs']);
        });
      }
    }
  }
}
