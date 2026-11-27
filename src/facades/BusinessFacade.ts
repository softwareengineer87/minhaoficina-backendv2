import Elysia from "elysia";
import { DatabaseConnection } from "../infra/database/PgPromiseAdapter";
import { BusinessRepositoryDatabase } from "../infra/repository/business/BusinessRepository";
import { BusinessController } from "../adapters/business/BusinessController";

class BusinessFacade {

  private businessRepository: BusinessRepositoryDatabase;
  private businessController: BusinessController;

  constructor(
    readonly connection: DatabaseConnection,
    readonly app: Elysia
  ) {

    this.businessRepository = new BusinessRepositoryDatabase(this.connection);
    this.businessController = new BusinessController(this.app, this.businessRepository);
  }

  execute() {
    this.businessController.save();
    this.businessController.signIn();
    this.businessController.makeLogo();
    this.businessController.update();
    this.businessController.getById();
    this.businessController.getLogo();
    this.businessController.saveNotification();
    this.businessController.getNotifications();
  }
}

export { BusinessFacade }

