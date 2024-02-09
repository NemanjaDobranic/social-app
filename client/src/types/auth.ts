export interface Credential {
  email: string;
  password: string;
}

export interface Jwt {
  token: string;
  user: {
    _id: string;
    name: string;
    email: string;
  };
}
