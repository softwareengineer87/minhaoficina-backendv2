import { Part } from "./Part";

class Note {

  noteId: string;
  businessId: string;
  customerId: string;
  observation: string;
  date: string;
  parts: Part[];

  constructor(
    noteId: string,
    businessId: string,
    customerId: string,
    observation: string,
    date: string,
  ) {
    this.noteId = noteId;
    this.businessId = businessId;
    this.customerId = customerId;
    this.observation = observation;
    this.date = date;
    this.parts = [];
  }

  static create(
    businessId: string,
    customerid: string,
    observation: string,
    date: string
  ) {
    const noteId = crypto.randomUUID();
    return new Note(
      noteId,
      businessId,
      customerid,
      observation,
      date
    );
  }

  addPart(part: Part) {
    this.parts.push(part);
  }

}

export { Note }

