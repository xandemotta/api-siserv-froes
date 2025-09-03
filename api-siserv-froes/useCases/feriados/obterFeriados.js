import axios from "axios";

async function obterFeriados(req, res) {
  const year = new Date().getFullYear();

  try {
    const response = await axios.get(
      `https://brasilapi.com.br/api/feriados/v1/${year}`
    );

    const feriadosComDiaSemana = response.data.map((feriado) => {
      const data = new Date(feriado.date + "T00:00:00Z");

      const diasSemana = [
        "Domingo",
        "Segunda-feira",
        "Terça-feira",
        "Quarta-feira",
        "Quinta-feira",
        "Sexta-feira",
        "Sábado",
      ];

      const diaSemana = diasSemana[data.getUTCDay()];

      // Verifica se é quinta-feira, sexta-feira ou sábado
      const isQuintaFeira = data.getUTCDay() === 4;
      const isSextaFeira = data.getUTCDay() === 5;
      const isSabado = data.getUTCDay() === 6;

      let fluxoFinanceiro = "D+2";
      if (isQuintaFeira || isSextaFeira) {
        fluxoFinanceiro = "D+4";
      } else if (isSabado) {
        fluxoFinanceiro = "D+3";
      }

      // Formata a data para pt-BR
      const dataFormatada = data.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });

      return {
        ...feriado,
        date: dataFormatada,
        diaSemana,
        fluxoFinanceiro,
      };
    });

    return res.status(200).json({
      error: false,
      data: feriadosComDiaSemana,
    });
  } catch (error) {
    return res.status(200).json({
      error: true,
      message: "Falha ao obter feriados da Brasil API",
      error_message: error.toString(),
    });
  }
}

export { obterFeriados };
