import { CustomerRepository } from "../../../infra/repository/customer/CustomerRepository";
import { Customer } from "../../entities/customer/Customer";
import { EntryChecklist } from "../../entities/customer/EntryChecklist";
import { Vehicle } from "../../entities/Vehicle";

class RegisterEntryChecklist {

  constructor(readonly customerRepository: CustomerRepository) { }

  async execute(input: Input): Promise<Output> {
    const customer = Customer.create(
      input.email,
      input.name,
      input.cpf,
      input.phone
    );
    const customerData = await this.customerRepository.getByEmail(customer.getEmail());
    if (!customerData) {
      await this.customerRepository.save(customer);
    }
    const customerEmail = await this.customerRepository.getByEmail(customer.getEmail());
    const vehicle = Vehicle.create(
      customerEmail!.customerId,
      input.model,
      input.kilometer,
      input.plate
    );
    const vehicleData = await this.customerRepository.getVehicleByPlate(input.plate);
    if (!vehicleData) {
      await this.customerRepository.saveVehicle(vehicle);
    }
    const entryChecklist = EntryChecklist.create(
      customerEmail!.customerId,
      vehicle.getVehicleId(),
      input.businessId,
      input.checkinDate,
      input.observations
    );
    await this.customerRepository.saveEntryChecklist(entryChecklist);
    return {
      entryChecklistId: entryChecklist.getEntryChecklistId()
    }
  }

}

type Input = {
  businessId: string;
  checkinDate: Date;
  observations: string;
  name: string;
  email: string;
  cpf: string;
  phone: string;
  model: string;
  kilometer: number;
  plate: string;
}

type Output = {
  entryChecklistId: string;
}

export { RegisterEntryChecklist }

