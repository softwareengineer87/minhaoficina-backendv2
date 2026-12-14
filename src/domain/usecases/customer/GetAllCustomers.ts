import { DatabaseConnection } from "../../../infra/database/PgPromiseAdapter";

class GetAllCustomers {

  constructor(readonly connection: DatabaseConnection) { }

  async execute() {
    const customers = await this.connection.query(`SELECT * FROM customers`, []);
    return customers;
  }

}

export { GetAllCustomers }

