import { Elysia, t } from "elysia";
import { DatabaseConnection } from "../infra/database/PgPromiseAdapter";
import { NoteRepositoryDatabase } from "../infra/repository/note/NoteRepository";
import { CustomerRepositoryDatabase } from "../infra/repository/customer/CustomerRepository";
import { MakeNote } from "../domain/usecases/note/MakeNote";
import { GetAllNotes } from "../domain/usecases/note/GetAllNotes";
import { SaveOs } from "../domain/usecases/note/SaveOs";
import { GetEntranceOs } from "../domain/usecases/note/GetEntranceOs";


interface NoteRoutesOptions {
  connection: DatabaseConnection;
}

export function noteRoutes({ connection }: NoteRoutesOptions) {
  const noteRepository = new NoteRepositoryDatabase(connection);
  const customerRepository = new CustomerRepositoryDatabase(connection);

  return new Elysia({ prefix: '/notes' })
    .post('/:business_id', async ({ body, params, set }) => {
      try {
        const { business_id } = params as { business_id: string };
        const { email, name, cpf, phone, model, kilometer, plate, observation, date, } = body as {
          email: string, name: string, cpf: string, phone: string, model: string, kilometer: number, plate: string, observation: string,
          date: string,
        };
        const inputMakeNote = {
          businessId: business_id,
          email,
          name,
          cpf,
          phone,
          model,
          kilometer,
          plate,
          observation,
          date,
        }
        const makeNote = new MakeNote(noteRepository, customerRepository);
        const { noteId } = await makeNote.execute(inputMakeNote);
        set.status = 201;
        return {
          noteId,
          message: 'Nota cadastrada com sucesso!'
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
    .get('/:business_id', async ({ query, params, set }) => {
      try {
        const getAllNotes = new GetAllNotes(connection);
        const { search, page } = query as { search: string, page: string };
        const { business_id } = params as { business_id: string };
        const convertPage = Number(page);
        let notes;
        if (page) {
          notes = await getAllNotes.execute(business_id, convertPage);
        } else if (search) {
          const lowerSearch = search.toLocaleLowerCase();
          notes = await getAllNotes.execute(business_id, convertPage, lowerSearch);
        } else {
          notes = getAllNotes.execute(business_id);
        }
        set.status = 200;
        return notes;
      } catch (error: any) {
        set.status = 500;
        return {
          statusCode: 500,
          message: error.message || 'Error interno no servidor',
          error: true
        }
      }
    })
    .get('/', async ({ query, params, set }) => {
      try {
        const getAllNotes = new GetAllNotes(connection);
        const { search, page } = query as { search: string, page: string };
        const { business_id } = params as { business_id: string };
        const convertPage = Number(page);
        const lowerSearch = search.toLocaleLowerCase();
        let notes;
        if (page) {
          notes = await getAllNotes.execute(business_id, convertPage);
        } else if (search) {
          notes = await getAllNotes.execute(business_id, convertPage, lowerSearch);
        } else {
          notes = getAllNotes.execute(business_id);
        }
        set.status = 200;
        return notes;
      } catch (error: any) {
        set.status = 500;
        return {
          statusCode: 500,
          message: error.message || 'Error interno no servidor',
          error: true
        }
      }
    })
    .post('/os/:business_id', async ({ body, params, set }) => {
      try {
        const { business_id } = params as { business_id: string };
        const {
          email,
          name,
          cpf,
          phone,
          text
        } = body as {
          email: string,
          name: string,
          cpf: string,
          phone: string,
          text: string,
        };
        const inputOs = {
          businessId: business_id,
          email,
          name,
          cpf,
          phone,
          text
        }
        const entranceOs = new SaveOs(noteRepository, customerRepository);
        const { osId } = await entranceOs.execute(inputOs);
        set.status = 201;
        return {
          osId,
          message: 'Os de entrada cadastrada com sucesso!'
        }
      } catch (error: any) {
        set.status = 500;
        console.error(`Erro ao cadastrar os: ${error.message}`);
        return {
          statusCode: 500,
          message: error.message || 'Erro interno no servidor',
          error: true
        }
      }
    })
    .get('/os/:business_id', async ({ params, query, set }) => {
      try {
        const getEntrances = new GetEntranceOs(connection);
        const { name, page } = query as { name: string, page: string };
        const { business_id } = params as { business_id: string };
        const convertPage = Number(page);
        let entrances;
        if (name) {
          const lowerName = name.toLocaleLowerCase();
          entrances = await getEntrances.execute(business_id, convertPage, lowerName);
        } else {
          entrances = await getEntrances.execute(business_id, convertPage);
        }
        set.status = 200;
        return entrances;
      } catch (error: any) {
        set.status = 500;
        return {
          statusCode: 500,
          message: error.message || 'Error interno no servidor',
          error: true
        }
      }
    })
}

