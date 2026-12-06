import Elysia from "elysia";
import { DatabaseConnection } from "../infra/database/PgPromiseAdapter"
import { RegisterEntryChecklist } from "../domain/usecases/customer/RegisterEntryChecklist";
import { CustomerRepositoryDatabase } from "../infra/repository/customer/CustomerRepository";

interface CustomerRoutesOptions {
  connection: DatabaseConnection;
}

function customerRoutes({ connection }: CustomerRoutesOptions) {
  const customerRepository = new CustomerRepositoryDatabase(connection);
  const registerEntryChecklist = new RegisterEntryChecklist(customerRepository);
  return new Elysia({ prefix: 'customers' })
    .post('/register-entry-checklist:/business_id', async ({ body, params, set }) => {
      try {
        const { business_id } = params as { business_id: string };
        const {
          checkinDate,
          observations,
          name,
          email,
          cpf,
          phone,
          model,
          kilometer,
          plate
        } = body as {
          checkinDate: Date,
          observations: string,
          name: string,
          email: string,
          cpf: string,
          phone: string,
          model: string,
          kilometer: number,
          plate: string
        }
        const inputEntryChecklist = {
          businessId: business_id,
          checkinDate,
          observations,
          name,
          email,
          cpf,
          phone,
          model,
          kilometer,
          plate
        }
        const { entryChecklistId } = await registerEntryChecklist.execute(inputEntryChecklist);
        set.status = 201;
        return {
          entryChecklistId,
          message: 'Checklist de entrada registrado com sucesso!'
        }
      } catch (error: any) {
        set.status = 500;
        console.error(`Erro ao cadastrar: ${error.message}`);
        return {
          statusCode: 500,
          message: error.message || 'Erro interno no servidor',
          error: true
        }
      }
    })
}

export { customerRoutes }

