import { Customer } from "../../../domain/entities/customer/Customer";
import { EntryChecklist } from "../../../domain/entities/customer/EntryChecklist";
import { Vehicle } from "../../../domain/entities/Vehicle";
import type { DatabaseConnection } from "../../database/PgPromiseAdapter";

interface CustomerRepository {
  save(customer: Customer): Promise<void>;
  getByEmail(email: string): Promise<Customer | null>;
  saveEntryChecklist(entryChecklist: EntryChecklist): Promise<void>;
  getEntryChecklistById(entryChecklistId: string): Promise<EntryChecklist>;
  getAllEntryChecklist(businessId: string): Promise<EntryChecklist[]>;
  saveVehicle(vehicle: Vehicle): Promise<void>;
  getVehicleByPlate(vehiclePlate: string): Promise<Vehicle | null>;
}

class CustomerRepositoryDatabase implements CustomerRepository {

  constructor(readonly connection: DatabaseConnection) { }

  async save(customer: Customer): Promise<void> {
    await this.connection.query(`INSERT INTO customers
    (customer_id, email, name, cpf, phone)
    VALUES($1, $2, $3, $4, $5)`, [
      customer.customerId, customer.getEmail(), customer.getName(),
      customer.getCPF(), customer.getPhone()
    ]);
  }

  async getByEmail(email: string): Promise<Customer | null> {
    const [customerData] = await this.connection.query(`SELECT * FROM customers 
    WHERE email = $1`, [email]);
    if (customerData) {
      return new Customer(customerData.customer_id,
        customerData.email, customerData.name, customerData.cpf, customerData.phone,
      )
    }

    return null;
  }

  async saveEntryChecklist(entryChecklist: EntryChecklist): Promise<void> {
    await this.connection.query(`INSERT INTO entry_checklists
    (entry_checklist_id, customer_id, vehicle_id, business_id, checkin_date, observations)
    VALUES($1, $2, $3, $4, $5, $6)`, [entryChecklist.getEntryChecklistId(),
    entryChecklist.getCustomerId(), entryChecklist.getVehicleId(), entryChecklist.getBusinessId(),
    entryChecklist.getCheckinDate(), entryChecklist.getObservations()]);
  }

  async getEntryChecklistById(entryChecklistId: string): Promise<EntryChecklist> {
    const [checklistData] = await this.connection.query(`SELECT * FROM entry_checklists
    WHERE entry_checklist_id = $1`, [entryChecklistId]);

    return new EntryChecklist(
      checklistData.entry_checklist_id,
      checklistData.customer_id,
      checklistData.vehicle_id,
      checklistData.business_id,
      checklistData.checkin_date,
      checklistData.observations
    );
  }

  async getAllEntryChecklist(businessId: string): Promise<EntryChecklist[]> {
    const checklists = await this.connection.query(`SELECT * FROM entry_checklists
    WHERE business_id = $1`, [businessId]);
    return checklists;
  }

  async saveVehicle(vehicle: Vehicle): Promise<void> {
    await this.connection.query(`INSERT INTO vehicles
    (vehicle_id, customer_id, model, kilometer, plate)
    VALUES($1, $2, $3, $4, $5)`, [vehicle.getVehicleId(),
    vehicle.getCustomerId(), vehicle.getModel(),
    vehicle.getKilometer(), vehicle.getPlate()]);
  }

  async getVehicleByPlate(vehiclePlate: string): Promise<Vehicle | null> {
    const [vehicleData] = await this.connection.query(`SELECT * FROM vehicles
    WHERE plate = $1`, vehiclePlate);
    if (vehicleData) {
      return new Vehicle(
        vehicleData.vehicle_id,
        vehicleData.customer_id,
        vehicleData.model,
        vehicleData.kilometer,
        vehicleData.plate
      );
    }
    return null;
  }

}

export {
  CustomerRepository,
  CustomerRepositoryDatabase
}

