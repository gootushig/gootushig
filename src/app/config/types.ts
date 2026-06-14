export interface Task {
    id: string;
    datetime: Date;
    customer: string;
    arrived: string | null;
    payment: string | null;
    note: string | null;
    employeeId: string | null;
    createdAt: Date;
    updatedAt: Date;
  }
  
  export interface TasksResponse {
    tasks: Task[];
    totalCount: number;
    totalPages: number;
  }
