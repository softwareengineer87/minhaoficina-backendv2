import { EntranceOS } from "../../../domain/entities/note/EntranceOS";
import type { Note } from "../../../domain/entities/note/Note";
import { Part } from "../../../domain/entities/note/Part";
import { Vehicle } from "../../../domain/entities/Vehicle";
import type { DatabaseConnection } from "../../database/PgPromiseAdapter";

export interface NoteRepository {
  saveNote(note: Note): Promise<void>;
  savePart(part: Part): Promise<void>;
  saveVehicle(vehicle: Vehicle): Promise<void>;
  get(noteId: string): Promise<Note[]>;
  saveOs(entranceOs: EntranceOS): Promise<void>;
}

class NoteRepositoryDatabase implements NoteRepository {

  constructor(readonly connection: DatabaseConnection) { }

  async saveNote(note: Note): Promise<void> {
    await this.connection.query(`INSERT INTO notes 
    (note_id, business_id, customer_id, observation, date) 
    VALUES($1, $2, $3, $4, $5)`, [note.noteId,
    note.businessId, note.customerId, note.observation, note.date]);
  }

  async savePart(part: Part): Promise<void> {
    await this.connection.query(`INSERT INTO parts 
    part_id, note_id, name, price, quantity
    VALUES($1, $2, $3, $4, $5)`, [part.getPartId(),
    part.getNoteId(), part.getName(), part.getPrice(),
    part.getQuantity()]);
  }

  async saveVehicle(vehicle: Vehicle): Promise<void> {
    await this.connection.query(`INSERT INTO vehicles
    (vehicle_id, customer_id, model, kilometer, plate)
    VALUES($1, $2, $3, $4, $5)`, [vehicle.getVehicleId(),
    vehicle.getCustomerId(), vehicle.getModel(),
    vehicle.getKilometer(), vehicle.getPlate()]);
  }

  async get(noteId: string): Promise<Note[]> {
    const notes = await this.connection.query(`SELECT * FROM notes
    WHERE note_id = $1`, [noteId]);

    return notes;
  }

  async saveOs(entranceOs: EntranceOS): Promise<void> {
    await this.connection.query(`INSERT INTO os
    (os_id, customer_id, business_id, email, name, cpf, phone, text)
    VALUES($1, $2, $3, $4, $5, $6, $7, $8)`,
      [entranceOs.getOsId(), entranceOs.getCustomerId(), entranceOs.businessId,
      entranceOs.getEmail(), entranceOs.getName(),
      entranceOs.getCpf(), entranceOs.getPhone(), entranceOs.getText()]);
  }
}

export { NoteRepositoryDatabase }

