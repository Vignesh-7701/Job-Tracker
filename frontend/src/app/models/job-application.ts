export interface JobApplication {
    id?: number;
    company: string;
    position: string;
    status: 'Applied' | 'Interviewing' | 'Offer' | 'Rejected';
    dateApplied?: Date;
    interviewDate?: Date;
    deadline?: Date;
    notes?: string;
}
