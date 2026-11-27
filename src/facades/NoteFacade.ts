import Elysia from "elysia";
import { NoteController } from "../adapters/note/NoteController";
import { DatabaseConnection } from "../infra/database/PgPromiseAdapter";
import { CustomerRepository, CustomerRepositoryDatabase } from "../infra/repository/customer/CustomerRepository";
import { NoteRepository, NoteRepositoryDatabase } from "../infra/repository/note/NoteRepository";

class NoteFacade {

  private customerRepository: CustomerRepository;
  private noteRepository: NoteRepository;
  private noteController: NoteController;

  constructor(
    readonly connection: DatabaseConnection,
    readonly app: Elysia
  ) {
    this.customerRepository = new CustomerRepositoryDatabase(this.connection);
    this.noteRepository = new NoteRepositoryDatabase(this.connection);
    this.noteController = new NoteController(this.app, this.noteRepository, this.customerRepository, this.connection);
  }

  execute() {
    this.noteController.save();
    this.noteController.saveOs();
    this.noteController.getEntrancesOs(this.connection);
    this.noteController.allNotes();
  }

}

export { NoteFacade }

