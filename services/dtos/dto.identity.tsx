export interface RegisterDTO {
  username: string;
  surname: string;
  email: string;
  password: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}
