import Elysia from "elysia";
import { DatabaseConnection } from "../infra/database/PgPromiseAdapter"
import { RegisterEntryChecklist } from "../domain/usecases/customer/RegisterEntryChecklist";
import { CustomerRepositoryDatabase } from "../infra/repository/customer/CustomerRepository";
import { GetAllEntryChecklist } from "../domain/usecases/customer/GetAllEntryChecklist";
import { GetEntryChecklistById } from "../domain/usecases/customer/GetEntryChecklistById";
import { GetAllCustomers } from "../domain/usecases/customer/GetAllCustomers";

interface CustomerRoutesOptions {
  connection: DatabaseConnection;
}

function customerRoutes({ connection }: CustomerRoutesOptions) {
  const customerRepository = new CustomerRepositoryDatabase(connection);
  return new Elysia({ prefix: 'customers' })
    .post('/register-entry-checklist/:business_id', async ({ body, params, set }) => {
      try {
        const registerEntryChecklist = new RegisterEntryChecklist(customerRepository);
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
    .get('/entry-checklists/:business_id', async ({ query, params, set }) => {
      try {
        const getAllChecklists = new GetAllEntryChecklist(connection);
        const { name, page } = query as { name: string, page: string };
        const { business_id } = params as { business_id: string };
        const convertPage = Number(page);
        let checklists;
        if (name) {
          const lowerName = name.toLocaleLowerCase();
          checklists = await getAllChecklists.execute(business_id, convertPage, lowerName);
        } else {
          checklists = await getAllChecklists.execute(business_id, convertPage);
        }
        set.status = 200;
        return checklists;
      } catch (error: any) {
        set.status = 500;
        console.error(`Erro ao buscar checklists: ${error.message}`);
        return {
          statusCode: 500,
          message: error.message || 'Erro interno no servidor',
          error: true
        }
      }
    })
    .get('/entry-checklist/:entry_checklist_id', async ({ params, set }) => {
      try {
        const { entry_checklist_id } = params as { entry_checklist_id: string };
        const getEntryChecklistById = new GetEntryChecklistById(customerRepository);
        const { entryChecklist } = await getEntryChecklistById.execute(entry_checklist_id);
        set.status = 200;
        return entryChecklist;
      } catch (error: any) {
        set.status = 500;
        console.error(`Erro ao buscar checklist: ${error.message}`);
        return {
          statusCode: 500,
          message: error.message || 'Erro interno no servidor',
          error: true
        }
      }
    })
    .get('/', async ({ set }) => {
      try {
        const getAllCustomers = new GetAllCustomers(connection);
        const customers = await getAllCustomers.execute();
        set.status = 200;
        return customers;
      } catch (error: any) {
        set.status = 500;
        console.error(`Erro ao retornar os clientes: ${error.message}`);
        return {
          statusCode: 500,
          message: error.message || 'Erro interno no servidor',
          error: true
        }
      }
    });
}

export { customerRoutes }

