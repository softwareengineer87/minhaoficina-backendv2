import { CustomerRepository } from "../../../infra/repository/customer/CustomerRepository";
import type { NoteRepository } from "../../../infra/repository/note/NoteRepository";
import { Customer } from "../../entities/customer/Customer";
import { Note } from "../../entities/note/Note";
import { Vehicle } from "../../entities/Vehicle";

class MakeNote {

  constructor(
    readonly noteRepository: NoteRepository,
    readonly customerRepository: CustomerRepository
  ) { }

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
    await this.customerRepository.saveVehicle(vehicle);
    const note = Note.create(
      input.businessId,
      customerEmail!.customerId,
      input.observation,
      input.date
    );
    await this.noteRepository.saveNote(note);
    return {
      noteId: note.noteId
    }
  }

}

type Input = {
  businessId: string;
  email: string;
  name: string;
  cpf: string;
  phone: string;
  model: string;
  kilometer: number;
  plate: string;
  observation: string;
  date: string;
}

type Output = {
  noteId: string;
}

export { MakeNote }

