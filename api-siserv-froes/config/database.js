import firebird from "node-firebird";

const dbOptions = {
  // LOCAL
  // host: '127.0.0.1',
  // database: 'C:/Siserv/database/DATABASE.GDB',
  // port: 3050,

  // MM APRESENTACAO
  // host: 'mmsoftwares.ddns.net',
  // database: 'C:/Siserv/apresentacao/database.gdb',
  // port: 3050,

  // JLOG (GLEDSON)
  // host: '192.168.25.180',
  // database: 'C:/Siserv/database/database.gdb',
  // port: 3050,

  // PORTAINER
  // host: "transportainer.ddns.net",
  // database: "c:/siserv/database/database.gdb",
  // port: 27024,

  // BRASIL SUL (GLEDSON)
  // host: '192.168.25.231',
  // database: 'C:/Siserv/DATABASE/DATABASE.GDB',
  // port: 3050,

  // AGILLOG (GLEDSON)
  // host: '192.168.25.197',
  // database: '/home/mm/databases/siserv/DATABASE.GDB',
  // port: 3050,

  // TRANSCUNHA
  // host: "transcunha.dyndns.org",
  // host: '192.168.1.249',
  // database: "E:/database/DATABASE.GDB",
  // port: 3050,

  // HAKA (GLEDSON)
  // host: '192.168.25.188',
  // database: 'C:/siserv/database/database.gdb',
  // port: 3050,

  // FORTE (GLEDSON)
  // host: '192.168.25.201',
  // database: 'C:/Siserv/Database/DATABASE.GDB',
  // port: 3050,

  // FF TRANSP (GLEDSON)
  // host: "192.168.25.240",
  // database: "C:/siserv/database/DATABASE.GDB",
  // port: 3050,

  // SAFF
  // host: '10.15.1.120',
  // database: '/root/Siserv/Database/DATABASE.GDB',
  // port: 3050,

  // QUALITY
  // host: '177.67.203.208',
  // database: 'C:/Siserv/database/DATABASE.GDB',
  // port: 3050,

  // PEZZINI
  // host: '192.168.0.7',
  // database: 'C:/Siserv/database/database.gdb',
  // port: 3050,

  // MVLOG
  // host: '189.8.101.130',
  // database: 'C:/Siserv/database/database.gdb',
  // port: 3050,

  // AF TRANSPORTES
  // host: '192.168.25.229',
  // database: 'c:/siserv/database/database.gdb',
  // port: 3050,

  // STOCKAGE
  // host: 'meu.acesso.ninja',
  // database: 'C:/Siserv/database/database.gdb',
  // port: 59464,

  // TAGLOG / TRUST
  // host: "177.200.206.86",
  // database: "C:/Siserv/database/database.gdb",
  // port: 3050,

  // SIGATRANS
  // host: "sigatrans.ddns.net",
  // database: "C:/Siserv/database/database.gdb",
  // port: 3050,

  // SOUZAS
  // host: "192.168.25.193",
  // database: "C:/Siserv/database.gdb",
  // port: 3050,

  // // MM APRESENTACAO (GLEDSON)
  host: "192.168.25.235",
  database: "C:/Siserv/apresentacao/database.gdb",
  port: 3050,

  user: "SYSDBA",
  password: "masterkey",
  lowercase_keys: true,
  role: null,
  pageSize: 4096,
};

function executeQuery(ssql, params, callback) {
  firebird.attach(dbOptions, (err, db) => {
    if (err) {
      return callback(err, []);
    }

    db.query(ssql, params, (err, result) => {
      db.detach();

      if (err) {
        return callback(err, []);
      } else {
        return callback(undefined, result);
      }
    });
  });
}

function executeQueryPromise(ssql, params) {
  return new Promise((resolve, reject) => {
    firebird.attach(dbOptions, (err, db) => {
      if (err) {
        return reject(err);
      }

      db.query(ssql, params, (err, result) => {
        db.detach();

        if (err) {
          return reject(err);
        } else {
          return resolve(result);
        }
      });
    });
  });
}

async function executeSequentialQueries(sqlParamsArray, callback) {
  firebird.attach(dbOptions, (err, db) => {
    if (err) {
      return callback(err, []);
    }

    db.transaction(firebird.ISOLATION_READ_COMMITTED, (err, transaction) => {
      if (err) {
        return callback(err, []);
      }

      executeNextQuery(0, []);

      function executeNextQuery(index, results) {
        if (index >= sqlParamsArray.length) {
          transaction.commit((err) => {
            if (err) {
              transaction.rollback();
              db.detach();
              return callback(err, []);
            }
            db.detach();
            return callback(undefined, results);
          });
          return;
        }

        const sqlParams = sqlParamsArray[index];
        const sql = sqlParams.sql;
        const params = sqlParams.params;

        transaction.query(sql, params, (err, result) => {
          if (err) {
            transaction.rollback();
            db.detach();
            return callback(err, [], sql);
          }

          results.push(result);
          executeNextQuery(index + 1, results);
        });

        // try {
        //     transaction.query(sql, params, function (err, result) {
        //         if (err) {
        //             console.error(
        //                 `Error executing query ${index + 1}:`,
        //                 err
        //             )
        //             transaction.rollback()
        //             db.detach()
        //             return callback(err, [])
        //         }

        //         console.log(
        //             `Query ${index + 1} executed successfully.`
        //         )
        //         results.push(result)
        //         executeNextQuery(index + 1, results)
        //     })
        // } catch (error) {
        //     console.error(
        //         `Exception caught while executing query ${
        //             index + 1
        //         }:`,
        //         error
        //     )
        //     transaction.rollback()
        //     db.detach()
        //     return callback(error, [])
        // }
      }
    });
  });
}

export {
  dbOptions,
  executeQuery,
  executeQueryPromise,
  executeSequentialQueries,
};
