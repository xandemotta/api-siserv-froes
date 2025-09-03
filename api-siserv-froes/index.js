import cors from "cors";
import express from "express";

import { router } from "./router.js";
import { formatDateTimeFirebird } from "./utils/formatDate.js";

import * as dotenv from "dotenv";

dotenv.config();

// Instance Express
const app = express();

// Middleware JSON
app.use(express.json({ limit: "50mb" }));

// Middleware CORS
app.use(cors());

// Router
app.use(router);

// LOCAL
// const port = 19000

// SAFF
// const port = 3000;

// TRANSCUNHA
// const port = 19020;

// QUALITY  (VPS)
// const port = 9001

// FF TRANSP (GLEDSON)
// const port = 4020;

// SIGATRANS (GLEDSON)
// const port = 4030;

// PORTAINER (GLEDSON)
// const port = 4040;

// JLOG (GLEDSON)
// const port = 4045

// BRASIL SUL (GLEDSON)
// const port = 4050

// HAKA (GLEDSON)
// const port = 4070

// AGILLOG (GLEDSON)
// const port = 4080

// AF TRANSPORTES (GLEDSON)
// const port = 4085

// MVLOG (VPS)
// const port = 4090

// STOCKAGE (VPS)
// const port = 4095

// FORTE - (GLEDSON)
// const port = 19060;

// PEZZINI
// const port = 19040

// TAGLOG / TRUST (VPS)
// const port = 5000;

// SOUZAS (GLEDSON)
// const port = 4095;

// MM Softwares (GLEDSON)
const port = 4060;

// // Elite (GLEDSON)
// const port = 4061;

const date = new Date();
const dataAtual = formatDateTimeFirebird(date);

// const taskTime = 2; // minutes

// const task = cron.schedule(`*/${taskTime} * * * *`, () => {
//   console.log(
//     `[${dataAtual}]: Executando tarefas a cada ${taskTime} minutos ...`
//   );
// obterPosicoesSascarTarefa()
// inserirDocsTarefa();
// inserirFinancTarefa();
// });

// task.start();

app.listen(port, () => {
  console.log(`[${dataAtual}]: Server is running on port: ${port}`);
});
