import { CustomerRepository } from "../../../infra/repository/customer/CustomerRepository";

class RegisterEntryChecklist {

  constructor(readonly customerRepository: CustomerRepository) { }

  async execute(input: Input): Promise<Output> {

  }

}

type Input = {
  customerId: string;
  vehicleId: string;
  businessId: string;
  checkinDate: Date;
  observations: string;
}

type Output = {
  entryChecklistId: string;
}

export { RegisterEntryChecklist }

