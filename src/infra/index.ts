
import { Elysia } from 'elysia';
import cors from '@elysiajs/cors';
import createSql from '../infra/database/create.sql';
import { PgPromiseAdapter } from './database/PgPromiseAdapter';
import { cookie } from '@elysiajs/cookie';
import businessRoutes from '../routes/businessRoutes';
import { noteRoutes } from '../routes/noteRoutes';
import { stockRoutes } from '../routes/stockRoutes';
const app = new Elysia()

app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

app.use(cookie());

const connection = new PgPromiseAdapter();
// connection.executeScript('./database/create.sql');
connection.query('./create-r4tpv548.sql', []).catch(console.error);
app.use(businessRoutes({ connection }));
app.use(noteRoutes({ connection }));
app.use(stockRoutes({ connection }));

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

app.ws('ws', {
  open(ws) {
    ws.subscribe('notification');
    console.log(`cliente ${ws.id} entrou.`);
    ws.publish('chat-geral', {
      system: true,
      text: 'Novo usuario conectado',
      message: ws.data
    })
  },

  message(ws, message) {
    const { id } = ws.data.query;
    ws.publish('notification', {
      id,
      message,
      time: Date.now()
    });
    ws.send({
      message
    });
    console.log(message);
  },

  // close(ws) {
  //   console.log(`cliente ${ws.id} saiu.`);
  // }

});

const PORT = Number(process.env.PORT);
app.listen(3333, () => {
  console.log(`Server running at ${app.server?.url}`)
});

