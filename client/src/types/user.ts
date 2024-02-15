export interface ProfileSignUp {
  name: string;
  email: string;
  password: string;
}

export interface UserParams {
  userId: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  password?: string;
  about: string;
  created: string;
  updated: string;
}
