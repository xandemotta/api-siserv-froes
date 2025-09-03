import { executeQuery } from "../../config/database.js";

async function login(req, res) {
  const { usuario, senha } = req.body;

  if (!usuario) {
    return res
      .status(400)
      .send({ message: "Precisa ser informado um USUARIO" });
  }

  if (!senha) {
    return res.status(400).send({ message: "Precisa ser informado um SENHA" });
  }

  try {
    let ssql = " SELECT ";
    ssql += " CAST(USUARIO AS varchar(40) character SET WIN1252)USUARIO, ";
    ssql += " SENHA, ";
    ssql += " CAST(NOMUSU AS varchar(40) character SET WIN1252)NOMUSU, ";
    ssql += " CAST(TIPO AS varchar(20) character SET WIN1252)TIPO, ";
    ssql += " noseparador ";
    ssql += " FROM USUARIO ";
    ssql += " WHERE USUARIO.usuario = ? ";
    ssql += " AND USUARIO.senha = ? ";

    executeQuery(ssql, [usuario, senha], function (err, result) {
      if (err) {
        res.status(500).json(err);
      } else if (result[0] !== undefined) {
        res.status(200).json(result);
      } else {
        res.status(204).send({
          error: true,
          message: "Usuário ou senha não encontrado / inválido",
        });
      }
    });
  } catch (error) {
    res.sendStatus(500);
  }
}

export { login };
