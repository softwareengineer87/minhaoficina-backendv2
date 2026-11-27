import Elysia from "elysia";
import { DatabaseConnection } from "../infra/database/PgPromiseAdapter";
import { Create } from "../domain/usecases/stock/Create";
import { StockRepositoryDadabase } from "../infra/repository/stock/StockRepository";
import { Update } from "../domain/usecases/stock/Update";
import { GetAll } from "../domain/usecases/stock/GetAll";
import { Delete } from "../domain/usecases/stock/Delete";
import { Search } from "../domain/usecases/stock/Search";

interface StockRoutesOptions {
  connection: DatabaseConnection;
}

export function stockRoutes({ connection }: StockRoutesOptions) {

  const stockRepository = new StockRepositoryDadabase(connection);

  return new Elysia({ prefix: 'stocks' })
    .post('/:business_id', async ({ body, params, set }) => {
      try {
        const { business_id } = params as { business_id: string };
        const {
          title,
          price,
          quantity,
          minimum_stock
        } = body as {
          title: string,
          price: number,
          quantity: number,
          minimum_stock: number
        };
        const createStock = new Create(stockRepository);
        const inputStock = {
          businessId: business_id,
          title,
          price,
          quantity,
          minimumStock: minimum_stock
        }
        const { productId } = await createStock.execute(inputStock);
        set.status = 201;
        return {
          productId,
          message: 'Produto cadastrado com sucesso!',
          error: false
        }
      } catch (error: any) {
        set.status = 500;
        console.log(`Erro ao cadastrar peca: ${error.message}`);
        return {
          statusCode: 500,
          message: error.message || 'Erro interno no servidor',
          error: true
        }
      }
    })
    .put('/:product_id/:business_id', async ({ body, params, set }) => {
      try {
        const { product_id, business_id } = params as
          { product_id: string, business_id: string };
        const {
          title,
          price,
          quantity,
          minimum_stock
        } = body as {
          title: string,
          price: number,
          quantity: number,
          minimum_stock: number
        };
        const updateStock = new Update(stockRepository);
        const createdAt = new Date();
        const inputStock = {
          businessId: business_id,
          title,
          price,
          quantity,
          minimumStock: minimum_stock,
          createdAt
        }
        const { productId } = await updateStock.execute(product_id, inputStock);
        set.status = 201;
        return {
          productId,
          message: 'Produto atualizado com sucesso!',
          error: false
        }
      } catch (error: any) {
        set.status = 500;
        console.log(`Erro ao atualizar peça: ${error.message}`);
        return {
          statusCode: 500,
          message: error.message || 'Erro interno no servidor',
          error: true
        }
      }
    })
    .get('/:business_id', async ({ params, query, set }) => {
      try {
        const { business_id } = params as { business_id: string };
        const { page, title } = query;
        const LIMIT = 10;
        const convertPage = Number(page);
        const getAll = new GetAll(connection);
        const { stocks, pagination, allStocks } = await getAll.execute(
          business_id,
          LIMIT,
          convertPage,
          title
        );
        return {
          stocks,
          pagination,
          allStocks
        }
      } catch (error: any) {
        set.status = 500;
        console.log(`Erro ao buscar produtos: ${error.message}`);
        return {
          statusCode: 500,
          message: error.message || 'Erro interno no servidor',
          error: true
        }
      }
    })
    .delete('/:product_id', async ({ params, set }) => {
      try {
        const { product_id } = params as { product_id: string };
        const deleteProduct = new Delete(stockRepository);
        const { productId } = await deleteProduct.execute(product_id);
        return {
          message: 'Produto deletado com sucesso!',
          productId,
          error: false
        }
      } catch (error: any) {
        set.status = 500;
        console.log(`Erro ao deletar produto: ${error.message}`);
        return {
          statusCode: 500,
          message: error.message || 'Erro interno no servidor',
          error: true
        }
      }
    })
    .get('/search/:business_id', async ({ params, query, set }) => {
      try {
        const { business_id } = params as
          { business_id: string };
        const { title } = query as { title: string }
        const search = new Search(stockRepository);
        const stocks = await search.execute(business_id, title);
        set.status = 200;
        return stocks
      } catch (error: any) {
        set.status = 500;
        console.log(`Erro ao realizar pesquisa: ${error.message}`);
        return {
          statusCode: 500,
          message: error.message || 'Erro interno no servidor',
          error: true
        }
      }
    });
}

