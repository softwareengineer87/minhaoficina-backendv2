
class Part {

  private partId: string;
  private noteId: string;
  private name: string;
  private price: number;
  private quantity: number;

  constructor(
    partId: string,
    noteId: string,
    name: string,
    price: number,
    quantity: number
  ) {
    if (noteId === '' || noteId === undefined) {
      throw new Error('Cadastre o lancamento primeiro.');
    }
    if (name === '') {
      throw new Error('O nome e origatorio.');
    }
    if (String(price) === '') {
      throw new Error('O preco e obrigatorio.');
    }
    if (quantity < 1 || String(quantity) === '') {
      throw new Error('A quantidade precisa ser maior ou igual a 1');
    }
    this.partId = partId;
    this.noteId = noteId;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }

  static create(
    noteId: string,
    name: string,
    price: number,
    quantity: number
  ) {
    const partId = crypto.randomUUID();
    return new Part(
      partId,
      noteId,
      name,
      price,
      quantity
    );
  }

  calculateTotal() {
    return this.price * this.quantity;
  }

  getPartId() {
    return this.partId;
  }

  getNoteId() {
    return this.noteId;
  }

  getName() {
    return this.name;
  }

  getPrice() {
    return this.price;
  }

  getQuantity() {
    return this.quantity;
  }

}

export { Part }

