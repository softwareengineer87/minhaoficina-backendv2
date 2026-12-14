import { DatabaseConnection } from "../../../infra/database/PgPromiseAdapter";
import { EntryChecklist } from "../../entities/customer/EntryChecklist";
import { Pagination } from "../../Pagination";
import { Stack } from "../../Stack";

class GetAllEntryChecklist {

  constructor(readonly connection: DatabaseConnection) { }

  async execute(
    businessId: string,
    page: number,
    name?: string
  ): Promise<Output> {
    const LIMIT = 10;
    const items = await this.connection.query(`SELECT ec.*, c.*, v.* FROM entry_checklists AS ec
    JOIN customers AS c ON c.customer_id = ec.customer_id
    JOIN vehicles AS v ON v.customer_id = c.customer_id
    WHERE ec.business_id = $1`, [businessId]);
    const pagination = new Pagination(LIMIT);
    pagination.paginator(page, items);
    let checklists: EntryChecklist[] = [];
    if (name) {
      checklists = await this.connection.query(`SELECT ec.*, c.*, v.* FROM entry_checklists AS ec
      JOIN customers AS c ON c.customer_id = ec.customer_id
      JOIN vehicles AS v ON v.customer_id = c.customer_id
      WHERE ec.business_id = $1 AND name ILIKE $2 LIMIT $3 OFFSET $4`,
        [businessId, `%${name}%`, LIMIT, pagination.offset]);
    } else {
      checklists = await this.connection.query(`SELECT ec.*, c.*, v.* FROM entry_checklists AS ec
      JOIN customers AS c ON c.customer_id = ec.customer_id
      JOIN vehicles AS v ON v.customer_id = c.customer_id
      WHERE ec.business_id = $1 LIMIT $2 OFFSET $3`,
        [businessId, LIMIT, pagination.offset]);
    }
    const stack = new Stack();
    for (let i = 0; i < checklists.length; i++) {
      stack.push(checklists[i]);
    }
    return {
      checklists: stack.getItems(),
      pagination
    }
  }
}

type Output = {
  checklists: EntryChecklist[],
  pagination: PaginationType
}

type PaginationType = {
  actualPage: number;
  lastPage: number;
  totalItems: number;
  prevPage: number;
  nextPage: number;
  totalPages: number;
  offset: number;
}

export { GetAllEntryChecklist }

