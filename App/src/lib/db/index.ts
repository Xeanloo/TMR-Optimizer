import Dexie from 'dexie';
import type { DBProfile, DBTask } from '$lib/types/db';

export class DB extends Dexie {
  tasks!: Dexie.Table<DBTask, number>;
  profiles!: Dexie.Table<DBProfile, number>;

  constructor() {
    super('DB');
    this.version(1).stores({
      tasks: '++id, profile',
      profiles: '++id, name'
    });
  }
}

export default new DB();
