import { Elysia, t } from "elysia";
import { DatabaseConnection } from "../infra/database/PgPromiseAdapter";
import { BusinessRepositoryDatabase } from "../infra/repository/business/BusinessRepository";
import { Signup } from "../domain/usecases/business/Signup";
import { GetByEmail } from "../domain/usecases/business/GetByEmail";
import { SignIn } from "../domain/usecases/business/SignIn";
import { Cloudinary } from "../adapters/Cloudinary";
import { MakeLogo } from "../domain/usecases/business/MakeLogo";
import { CloudinaryModel } from "../adapters/CloudinaryModel";
import { GetLogo } from "../domain/usecases/business/GetLogo";
import { Update } from "../domain/usecases/business/Update";
import { GetById } from "../domain/usecases/business/GetById";
import { SaveNotification } from "../domain/usecases/business/SaveNotification";
import { GetNotifications } from "../domain/usecases/business/GetNotifications";

interface BusinessOptions {
  connection: DatabaseConnection;
}

export default function businessRoutes({ connection }: BusinessOptions) {

  const businessRepository = new BusinessRepositoryDatabase(connection);

  return new Elysia({ prefix: '/business' })
    .post('/signup', async ({ body, set }) => {
      try {
        const signup = new Signup(businessRepository);
        const { name, email, password } = body as {
          name: string, email: string, password: string
        };
        const inputSignup = {
          name,
          email,
          password
        }
        const getByEmail = new GetByEmail(businessRepository);
        await getByEmail.execute(email);
        set.status = 201;
        const { businessId } = await signup.execute(inputSignup);
        return {
          businessId,
          message: 'Empresa cadastrada com sucesso!'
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
    .post('/sign-in', async ({ body, set }) => {
      const signIn = new SignIn(businessRepository);
      try {
        const { email, password } = body as {
          email: string, password: string
        };
        const { token, payload } = await signIn.execute(email, password);
        set.status = 201;
        return {
          token,
          payload,
          message: 'Login efetuado com sucesso! Você está sendo redirecionado.'
        }
      } catch (error: any) {
        set.status = 401;
        console.error(`Erro no login: ${error.message}`);
        return {
          statusCode: 500,
          message: error.message || 'Erro interno no servidor',
          error: true
        }
      }
    })
    .post('/logo/:business_id', async ({ body, params, set }) => {
      try {
        const cloudinary = new Cloudinary();
        const makeLogo = new MakeLogo(businessRepository);
        const { business_id } = params as { business_id: string };
        const photo = body as { imagem: File };
        const arrayBuffer = await photo.imagem.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);
        const uploadResult: CloudinaryModel = await cloudinary.upload(buffer, 'minhaoficina');

        const { logoId } = await makeLogo.execute(
          business_id,
          uploadResult.secure_url,
          uploadResult.public_id
        );
        return {
          logoId,
          message: 'Logotipo salvo com sucesso!'
        }

      } catch (error: any) {
        set.status = 500;
        return {
          statusCode: 500,
          message: error.message || 'Erro interno no servidor',
          error: true
        }
      }
    }, {
      body: t.Object({
        imagem: t.File({
          type: ['image/jpeg', 'image/png', 'image/webp'],
          maxSize: '5m' // Opcional: limite de tamanho
        })
      })
    })
    .get('/logo/:business_id', async ({ params, set }) => {
      try {
        const { business_id } = params as { business_id: string };
        const getLogo = new GetLogo(businessRepository);
        const { logoId, businessId, url } = await getLogo.execute(business_id);
        return {
          logoId,
          businessId,
          url
        }
      } catch (error: any) {
        set.status = 500;
        return {
          statusCode: 500,
          message: error.message || 'Erro interno no servidor',
          error: true
        }
      }
    })
    .put('/update/:business_id', async ({ body, params, set }) => {
      try {
        const update = new Update(businessRepository);
        const {
          name,
          email,
          password
        } = body as {
          name: string,
          email: string,
          password: string
        };
        const { business_id } = params as { business_id: string };
        const businessData: any = {
          name,
          email
        }
        if (password) {
          businessData.password = await Bun.password.hash(password);
        }
        const { businessId } = await update.execute(business_id, businessData);
        set.status = 201;
        return {
          businessId,
          message: 'Empresa atualizada com sucesso!'
        }
      } catch (error: any) {
        set.status = 500;
        return {
          statusCode: 500,
          message: error.message || 'Erro interno no servidor',
          error: true
        }
      }
    })
    .get('/getbyid/:business_id', async ({ params, set }) => {
      console.log('business get id');
      try {
        const getById = new GetById(businessRepository);
        const { business_id } = params;
        const business = await getById.execute(business_id);
        set.status = 200;
        return business;
      } catch (error: any) {
        set.status = 500;
        return {
          statusCode: 500,
          message: error.message || 'Erro interno no servidor',
          error: true
        }
      }
    })
    .post('/notifications/:business_id', async ({ body, params, set }) => {
      try {
        const notification = new SaveNotification(businessRepository);
        const { title } = body as { title: string };
        const { business_id } = params as { business_id: string };
        const inputNotification = {
          title,
          businessId: business_id
        }
        const { notificationId } = await notification.execute(inputNotification);
        set.status = 201;
        return {
          notificationId,
          message: 'Notificação salva!'
        }
      } catch (error: any) {
        set.status = 500;
        console.error(`Erro ao salvar notificacao: ${error.message}`);
        return {
          statusCode: 500,
          message: error.message || 'Erro interno no servidor',
          error: true
        }
      }
    })
    .get('/notifications/:business_id', async ({ params, set }) => {
      try {
        const getNotifications = new GetNotifications(businessRepository);
        const { business_id } = params as { business_id: string };
        const notifications = await getNotifications.execute(business_id);
        set.status = 200;
        return notifications;

      } catch (error: any) {
        set.status = 500;
        console.error(`Erro ao buscar notificacoes: ${error.message}`);
        return {
          statusCode: 500,
          message: error.message || 'Erro interno no servidor',
          error: true
        }
      }
    });
}

