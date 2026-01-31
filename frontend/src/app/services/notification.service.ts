import { Injectable } from '@angular/core';
import { JobService } from './job.service';
import { JobApplication } from '../models/job-application';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Notification {
    id: number;
    message: string;
    type: 'deadline' | 'interview';
    jobId: number;
    date: Date;
}

@Injectable({
    providedIn: 'root'
})
export class NotificationService {
    private notificationsSubject = new BehaviorSubject<Notification[]>([]);
    public notifications$ = this.notificationsSubject.asObservable();

    constructor(private jobService: JobService) {
        this.checkNotifications();
    }

    checkNotifications() {
        this.jobService.getJobs().subscribe(jobs => {
            const notifications: Notification[] = [];
            const now = new Date();
            const tomorrow = new Date(now);
            tomorrow.setDate(tomorrow.getDate() + 1);

            jobs.forEach(job => {
                // Check Deadlines
                if (job.deadline) {
                    const deadlineDate = new Date(job.deadline);
                    if (deadlineDate > now && deadlineDate <= tomorrow) {
                        notifications.push({
                            id: Date.now() + Math.random(),
                            message: `Deadline for ${job.company} is tomorrow!`,
                            type: 'deadline',
                            jobId: job.id!,
                            date: deadlineDate
                        });
                    }
                }

                // Check Interviews
                if (job.interviewDate) {
                    const interviewDate = new Date(job.interviewDate);
                    if (interviewDate > now && interviewDate <= tomorrow) {
                        notifications.push({
                            id: Date.now() + Math.random(),
                            message: `Interview with ${job.company} is coming up!`,
                            type: 'interview',
                            jobId: job.id!,
                            date: interviewDate
                        });
                    }
                }
            });

            this.notificationsSubject.next(notifications);
        });
    }

    getNotificationCount(): number {
        return this.notificationsSubject.value.length;
    }
}
