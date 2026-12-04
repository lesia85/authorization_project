// описание объекта сессии, который кладется в хранилище
export interface Session {
  email: string;
  loggedInAt: string;
  remember: boolean;
}
