
class Vehicle {

  private vehicleId: string;
  private customerId: string;
  private model: string;
  private kilometer: number;
  private plate: string;

  constructor(
    vehicleId: string,
    customerId: string,
    model: string,
    kilometer: number,
    plate: string
  ) {
    if (model === '' || model === undefined) {
      throw new Error('O modelo é obrigatório.');
    }
    if (kilometer === undefined) {
      throw new Error('A kilometragem é obrigatória.');
    }
    if (plate === '' || plate === undefined) {
      throw new Error('A placa é obrigatória.');
    }
    this.vehicleId = vehicleId;
    this.customerId = customerId;
    this.model = model;
    this.kilometer = kilometer;
    this.plate = plate;
  }

  public static create(
    customerId: string,
    model: string,
    kilometer: number,
    plate: string
  ) {
    const vehicleId = crypto.randomUUID();
    return new Vehicle(
      vehicleId,
      customerId,
      model,
      kilometer,
      plate
    );
  }

  getVehicleId() {
    return this.vehicleId;
  }

  getCustomerId() {
    return this.customerId;
  }

  getModel() {
    return this.model;
  }

  getKilometer() {
    return this.kilometer;
  }

  getPlate() {
    return this.plate;
  }

}

export { Vehicle }

