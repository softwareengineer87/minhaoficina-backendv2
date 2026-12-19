
import { Elysia } from 'elysia';
import cors from '@elysiajs/cors';
import createSql from '../infra/database/create.sql' with { type: 'text' };
import { PgPromiseAdapter } from './database/PgPromiseAdapter';
import { cookie } from '@elysiajs/cookie';
import businessRoutes from '../routes/businessRoutes';
import { noteRoutes } from '../routes/noteRoutes';
import { stockRoutes } from '../routes/stockRoutes';
import { customerRoutes } from '../routes/customerRoutes';
const app = new Elysia()

app.use(cors({
  origin: 'http://localhost:3000',
  // origin: 'https://dashboard-minhaoficina.vercel.app',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(cookie());

const connection = new PgPromiseAdapter();
connection.executeScript('./database/create.sql');
// try {
//   await connection.query(createSql, []).catch(console.error);
// } catch (error) {
//   console.error('Erro ao executar create.sql:', error);
// }
app.use(businessRoutes({ connection }))
  .use(noteRoutes({ connection }))
  .use(stockRoutes({ connection }))
  .use(customerRoutes({ connection }))

// app.group('/dashboard', (app) => app
//   .onBeforeHandle(({ headers, set }) => {
//     const authTokenName = headers.cookie ? headers.cookie.split('=')[0] : null;
//     const authToken = headers.cookie ? headers.cookie.split('=')[1] : null;
//     if (authTokenName !== 'minhaoficina-token') {
//       set.status = 401;
//       return {
//         message: 'Sessao expirada'
//       }
//     }
//     if (!authToken) {
//       set.status = 401;
//       return {
//         message: 'Sessao expirada'
//       }
//     }
//   })
//   .get('/profile', () => 'profile')
//   .get('/config', () => 'config')
//   .get('/notes/:business_id', ({ query, params, set }) => noteController.getNotes(query, params, set))
// )

// app.ws('ws', {
//   open(ws) {
//     ws.subscribe('notification');
//     console.log(`cliente ${ws.id} entrou.`);
//     ws.publish('chat-geral', {
//       system: true,
//       text: 'Novo usuario conectado',
//       message: ws.data
//     })
//   },
//
//   message(ws, message) {
//     const { id } = ws.data.query;
//     ws.publish('notification', {
//       id,
//       message,
//       time: Date.now()
//     });
//     ws.send({
//       message
//     });
//     console.log(message);
//   },
//
//   close(ws) {
//     console.log(`cliente ${ws.id} saiu.`);
//   }
//
// });

const PORT = Number(process.env.PORT) || 3333;
app.listen(PORT, () => {
  console.log(`Server running at ${app.server?.url}`)
});

