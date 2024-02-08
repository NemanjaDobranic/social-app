export interface ProfileSignup {
  username: string;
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
  created: string;
}
