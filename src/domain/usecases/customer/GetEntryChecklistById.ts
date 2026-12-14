import { CustomerRepository } from "../../../infra/repository/customer/CustomerRepository";
import { EntryChecklist } from "../../entities/customer/EntryChecklist";

class GetEntryChecklistById {

  constructor(readonly customerRepository: CustomerRepository) { }

  async execute(entryChecklistId: string): Promise<Output> {
    const entryChecklist = await this.customerRepository.getEntryChecklistById(entryChecklistId);
    return {
      entryChecklist
    }
  }

}

type Output = {
  entryChecklist: EntryChecklist
}

export { GetEntryChecklistById }

