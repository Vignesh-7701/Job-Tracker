import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { JobService } from '../../services/job.service';
import { JobApplication } from '../../models/job-application';

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './job-list.component.html',
  styleUrl: './job-list.component.css'
})
export class JobListComponent implements OnInit {
  jobs: JobApplication[] = [];
  searchText: string = '';
  statusFilter: string = 'All';

  constructor(private jobService: JobService) { }

  ngOnInit(): void {
    this.getJobs();
  }

  getJobs(): void {
    this.jobService.getJobs().subscribe(jobs => {
      this.jobs = jobs;
    });
  }

  get filteredJobs(): JobApplication[] {
    return this.jobs.filter(job => {
      const matchesSearch = (job.company.toLowerCase().includes(this.searchText.toLowerCase()) ||
        job.position.toLowerCase().includes(this.searchText.toLowerCase()));
      const matchesStatus = this.statusFilter === 'All' || job.status === this.statusFilter;
      return matchesSearch && matchesStatus;
    });
  }

  deleteJob(id: number | undefined): void {
    if (id && confirm('Are you sure you want to delete this application?')) {
      this.jobService.deleteJob(id).subscribe(() => {
        this.getJobs();
      });
    }
  }
}
