export interface DBTask {
  id?: number;
  done: boolean;
  title: string;
  description: string;
  profile: number;
}

export interface DBProfile {
  id?: number;
  name: string;
  doneTasks: number;
}
