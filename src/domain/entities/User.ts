import { Email } from "../Email";
import { Password } from "../Password";

class User {
  protected userId: string;
  protected name: string;
  protected email: Email;
  protected password: Password;
  protected permission: string;

  constructor(
    userId: string,
    name: string,
    email: string,
    password: string,
    permission: string
  ) {
    if (name === '') {
      throw new Error('O nome é obrigatório.');
    }
    if (email === '') {
      throw new Error('O e-mail é obrigatório.');
    }
    if (password === '') {
      throw new Error('A senha é obrigatória.');
    }
    this.userId = userId;
    this.name = name;
    this.email = new Email(email);
    this.password = new Password(password);
    this.permission = permission;
  }

  public getEmail() {
    return this.email.getValue();
  }

  getUserId() {
    return this.userId;
  }

  getName() {
    return this.name;
  }

  getPassword() {
    return this.password;
  }

  getPermission() {
    return this.permission;
  }

}

export { User }

