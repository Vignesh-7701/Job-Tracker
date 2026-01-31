import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JobService } from '../../services/job.service';
import { JobApplication } from '../../models/job-application';

import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';

import { TimelineComponent } from '../timeline/timeline.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, BaseChartDirective, TimelineComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  totalApplied = 0;
  interviewing = 0;
  offers = 0;
  rejected = 0;
  upcomingInterviews: JobApplication[] = [];

  // Timeline Modal
  showTimeline = false;
  selectedJobId: number | null = null;
  selectedJobCompany = '';

  // Chart Data
  public pieChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
    }
  };
  public pieChartData: ChartData<'pie', number[], string | string[]> = {
    labels: ['Applied', 'Interviewing', 'Offers', 'Rejected'],
    datasets: [{
      data: [0, 0, 0, 0],
      backgroundColor: ['#2196F3', '#FF9800', '#4CAF50', '#F44336'],
      hoverBackgroundColor: ['#1976D2', '#F57C00', '#388E3C', '#D32F2F']
    }]
  };
  public pieChartType: ChartType = 'pie';

  constructor(private jobService: JobService) { }

  ngOnInit(): void {
    this.jobService.getJobs().subscribe(jobs => {
      this.totalApplied = jobs.length;
      const appliedCount = jobs.filter(j => j.status === 'Applied').length;
      this.interviewing = jobs.filter(j => j.status === 'Interviewing').length;
      this.offers = jobs.filter(j => j.status === 'Offer').length;
      this.rejected = jobs.filter(j => j.status === 'Rejected').length;

      // Update Chart Data
      this.pieChartData = {
        ...this.pieChartData,
        datasets: [{
          ...this.pieChartData.datasets[0],
          data: [appliedCount, this.interviewing, this.offers, this.rejected]
        }]
      };

      // Filter upcoming interviews
      const now = new Date();
      this.upcomingInterviews = jobs
        .filter(j => j.interviewDate && new Date(j.interviewDate) > now)
        .sort((a, b) => new Date(a.interviewDate!).getTime() - new Date(b.interviewDate!).getTime());
    });
  }

  openTimeline(job: JobApplication) {
    this.selectedJobId = job.id!;
    this.selectedJobCompany = job.company;
    this.showTimeline = true;
  }

  closeTimeline() {
    this.showTimeline = false;
    this.selectedJobId = null;
  }
}
