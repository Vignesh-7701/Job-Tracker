import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkDragDrop, moveItemInArray, transferArrayItem, DragDropModule } from '@angular/cdk/drag-drop';
import { JobService } from '../../services/job.service';
import { JobApplication } from '../../models/job-application';

@Component({
  selector: 'app-kanban-board',
  standalone: true,
  imports: [CommonModule, DragDropModule],
  templateUrl: './kanban-board.component.html',
  styleUrl: './kanban-board.component.css'
})
export class KanbanBoardComponent implements OnInit {
  applied: JobApplication[] = [];
  interviewing: JobApplication[] = [];
  offer: JobApplication[] = [];
  rejected: JobApplication[] = [];

  constructor(private jobService: JobService) { }

  ngOnInit(): void {
    this.jobService.getJobs().subscribe(jobs => {
      this.applied = jobs.filter(j => j.status === 'Applied');
      this.interviewing = jobs.filter(j => j.status === 'Interviewing');
      this.offer = jobs.filter(j => j.status === 'Offer');
      this.rejected = jobs.filter(j => j.status === 'Rejected');
    });
  }

  drop(event: CdkDragDrop<JobApplication[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      const job = event.previousContainer.data[event.previousIndex];
      const newStatus = this.getStatusFromListId(event.container.id);

      if (newStatus) {
        job.status = newStatus;
        this.jobService.updateJob(job).subscribe();
      }

      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex,
      );
    }
  }

  getStatusFromListId(id: string): 'Applied' | 'Interviewing' | 'Offer' | 'Rejected' | null {
    switch (id) {
      case 'applied-list': return 'Applied';
      case 'interviewing-list': return 'Interviewing';
      case 'offer-list': return 'Offer';
      case 'rejected-list': return 'Rejected';
      default: return null;
    }
  }
}
