 export interface UserType{
  id: string;
  name: string;
  avatar: string;
}

export interface TaskType {
  id: string;
  userId: string;
  title: string;
  summary: string;
  dueDate: string;
}
