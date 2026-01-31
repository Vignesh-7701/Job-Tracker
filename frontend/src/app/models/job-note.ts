export interface JobNote {
    id?: number;
    content: string;
    type: 'note' | 'status_change' | 'interview';
    jobId: number;
    createdAt?: Date;
}
