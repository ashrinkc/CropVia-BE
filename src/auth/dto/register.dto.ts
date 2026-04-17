export class RegisterDto {
  name!: string;
  email!: string;
  password!: string;
  role!: 'farmer' | 'consumer' | 'admin';
}