import Elysia from "elysia";
import { StockController } from "../adapters/stock/StockController";
import { DatabaseConnection } from "../infra/database/PgPromiseAdapter";
import { StockRepository, StockRepositoryDadabase } from "../infra/repository/stock/StockRepository";

class StockFacade {

  private stockRepository: StockRepository;
  private stockController: StockController;

  constructor(
    readonly connection: DatabaseConnection,
    readonly app: Elysia
  ) {
    this.stockRepository = new StockRepositoryDadabase(this.connection);
    this.stockController = new StockController(this.app, this.stockRepository);
  }

  execute() {
    this.stockController.save();
    this.stockController.update();
    this.stockController.getAll(this.connection);
    this.stockController.deleteStock();
    this.stockController.search();
  }
}

export { StockFacade }

