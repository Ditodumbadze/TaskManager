

export type userPriority = 'დაბალი' | 'საშუალო' | 'მაღალი'

export type TaskFilter = 'ყველა' | 'დასრულებული' | 'მიმდინარე';

export interface Task {
  id: number,
  title: string,
  description: string,
  complete: boolean,
  priority: userPriority,
  userId?: number | null,
}

