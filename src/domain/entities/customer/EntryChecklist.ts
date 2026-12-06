import { randomUUID } from 'crypto';
class EntryChecklist {

  private entryChecklistId: string;
  private customerId: string;
  private vehicleId: string;
  private businessId: string;
  private checkinDate: Date;
  private observations: string;

  constructor(
    entryChecklistId: string,
    customerId: string,
    vehicleId: string,
    businessId: string,
    checkinDate: Date,
    observations: string
  ) {
    this.entryChecklistId = entryChecklistId;
    this.customerId = customerId;
    this.vehicleId = vehicleId;
    this.businessId = businessId;
    this.checkinDate = checkinDate;
    this.observations = observations;
  }

  static create(
    customerId: string,
    vehicleId: string,
    businessId: string,
    checkinDate: Date,
    observations: string
  ) {
    const entryChecklistId = randomUUID();
    return new EntryChecklist(
      entryChecklistId,
      customerId,
      vehicleId,
      businessId,
      checkinDate,
      observations
    );
  }

  getEntryChecklistId() {
    return this.entryChecklistId;
  }

  getCustomerId() {
    return this.customerId;
  }

  getVehicleId() {
    return this.vehicleId;
  }

  getBusinessId() {
    return this.businessId;
  }

  getCheckinDate() {
    return this.checkinDate;
  }

  getObservations() {
    return this.observations;
  }

}

export { EntryChecklist }

