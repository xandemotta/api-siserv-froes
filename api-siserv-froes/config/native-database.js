import {
  createNativeClient,
  getDefaultLibraryFilename,
} from "node-firebird-driver-native";

// Configurações do banco (mantendo a mesma estrutura)
const dbOptions = {
  // Exemplo ativo (ajuste conforme necessário)
  host: "transportainer.ddns.net",
  database: "c:/siserv/database/database.gdb",
  port: 27024,

  user: "SYSDBA",
  password: "masterkey",
  role: null,
  charset: "UTF8",
  pageSize: 4096,
};

// Cria o cliente uma única vez
const client = createNativeClient(getDefaultLibraryFilename());

/**
 * Executa uma query com callback (estilo node-firebird original)
 * @param {string} ssql SQL a ser executado
 * @param {Array} params Parâmetros da query
 * @param {Function} callback Função de retorno (err, result)
 */
async function executeQuery(ssql, params, callback) {
  let attachment;
  try {
    attachment = await client.connect({
      host: dbOptions.host,
      port: dbOptions.port,
      database: dbOptions.database,
      user: dbOptions.user,
      password: dbOptions.password,
      role: dbOptions.role,
      charset: dbOptions.charset,
    });

    const transaction = await attachment.startTransaction();
    const result = await attachment.executeQuery(transaction, ssql, params);
    const rows = await result.fetch();

    await result.close();
    await transaction.commit();

    callback(null, rows);
  } catch (err) {
    callback(err, []);
  } finally {
    if (attachment) {
      try {
        await attachment.disconnect();
      } catch (disconnectErr) {
        console.error("Erro ao desconectar:", disconnectErr);
      }
    }
  }
}

/**
 * Versão com Promise da executeQuery
 * @param {string} ssql SQL a ser executado
 * @param {Array} params Parâmetros da query
 * @returns {Promise<Array>} Resultados da query
 */
function executeQueryPromise(ssql, params) {
  return new Promise((resolve, reject) => {
    executeQuery(ssql, params, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
}

/**
 * Executa múltiplas queries em sequência numa mesma transação
 * @param {Array<{sql: string, params: Array}>} sqlParamsArray Array de objetos {sql, params}
 * @param {Function} callback Função de retorno (err, results)
 */
async function executeSequentialQueries(sqlParamsArray, callback) {
  let attachment;
  let transaction;
  const results = [];

  try {
    attachment = await client.connect({
      host: dbOptions.host,
      port: dbOptions.port,
      database: dbOptions.database,
      user: dbOptions.user,
      password: dbOptions.password,
      role: dbOptions.role,
      charset: dbOptions.charset,
    });

    transaction = await attachment.startTransaction();

    for (const { sql, params } of sqlParamsArray) {
      const result = await attachment.executeQuery(transaction, sql, params);
      results.push(await result.fetch());
      await result.close();
    }

    await transaction.commit();
    callback(null, results);
  } catch (err) {
    if (transaction) {
      try {
        await transaction.rollback();
      } catch (rollbackErr) {
        console.error("Erro no rollback:", rollbackErr);
      }
    }
    callback(err, []);
  } finally {
    if (attachment) {
      try {
        await attachment.disconnect();
      } catch (disconnectErr) {
        console.error("Erro ao desconectar:", disconnectErr);
      }
    }
  }
}

export {
  dbOptions,
  executeQuery,
  executeQueryPromise,
  executeSequentialQueries,
};
