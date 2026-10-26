
import { sign, verify } from 'jsonwebtoken';
import { User } from './User';
import { Permission } from '../enums/Permission';

class Employee extends User {

  private employeeId: string;
  private userEmployeeId: string;

  constructor(
    employeeId: string,
    userEmployeeId: string,
    name: string,
    email: string,
    password: string,
    permission: Permission,
  ) {
    super(employeeId, name, email, password, permission);
    this.employeeId = employeeId;
    this.userEmployeeId = userEmployeeId;
  }

  static create(
    userEmployeeId: string,
    name: string,
    email: string,
    password: string,
    permission: Permission,
  ) {
    const employeeId = crypto.randomUUID();
    return new Employee(
      employeeId,
      userEmployeeId,
      name,
      email,
      password,
      permission,
    );
  }

  public generateToken() {
    const payload = {
      employeeId: this.userId,
      name: this.name,
      email: this.getEmail(),
      permission: this.permission,
    }
    const token = sign(payload, 'webdesign', { algorithm: 'HS256' });
    return token;
  }

  public verifyToken(token: string) {
    return verify(token, 'webdesign');
  }

  public getEmployeeId() {
    return this.employeeId;
  }

  public getUserEmployeeId() {
    return this.userEmployeeId;
  }

}

export { Employee }

