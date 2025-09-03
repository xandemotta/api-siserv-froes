import { createWorker } from "tesseract.js";

async function reconhecer(base64Image) {
  try {
    const worker = await createWorker("por");
    const ret = await worker.recognize(base64Image);
    await worker.terminate();
    return ret.data.text;
  } catch (err) {
    return res
      .status(500)
      .send({
        message:
          "Falha na leitura da imagem, tente uma imagem com qualidade melhor.",
        body: err,
      });
  }
}

export { reconhecer };
