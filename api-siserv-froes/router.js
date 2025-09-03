import { Router } from "express";

import { redirecionarApp } from "./useCases/app/redirecionarApp.js";
import { login } from "./useCases/login/login.js";

//Usuarios
import { buscarUsuario } from "./useCases/usuarios/buscarUsuario.js";

//Cadastros
import { listarEmails } from "./useCases/cadastros/listarEmails.js";

//Produtos
import { atualizarProduto } from "./useCases/produtos/atualizarProduto.js";
import { listarProdutos } from "./useCases/produtos/listarProdutos.js";
import { listarProdutosPaginado } from "./useCases/produtos/listarProdutosPaginado.js";

//Enderecamento
import { enderecosAptos } from "./useCases/enderecos/enderecosAptos.js";
import { enderecosBlocos } from "./useCases/enderecos/enderecosBlocos.js";
import { enderecosLista } from "./useCases/enderecos/enderecosLista.js";
import { enderecosNiveis } from "./useCases/enderecos/enderecosNiveis.js";
import { enderecosRuas } from "./useCases/enderecos/enderecosRuas.js";
import { listaArmazens } from "./useCases/enderecos/listaArmazens.js";
import { verificaEndereco } from "./useCases/enderecos/verificaEndereco.js";

//Pallets
import { consultaPallet } from "./useCases/pallets/consultaPallet.js";
import { contadorPallets } from "./useCases/pallets/contadorPallets.js";
import { enderecarPallet } from "./useCases/pallets/enderecarPallet.js";
import { iniciarTransferencia } from "./useCases/pallets/iniciarTransferencia.js";
import { listaPallets } from "./useCases/pallets/listaPallets.js";
import { listaPalletsProdutos } from "./useCases/pallets/listaPalletsProdutos.js";
import { listaPalletsTransferencia } from "./useCases/pallets/listaPalletsTransferencia.js";
import { listaTarefaPallets } from "./useCases/pallets/listaTarefaPallets.js";

//Tarefas
import { checklistTarefa } from "./useCases/tarefas/checklistTarefa.js";
import { contadorTarefas } from "./useCases/tarefas/contadorTarefas.js";
import { listarTarefaItens } from "./useCases/tarefas/listarTarefaItens.js";
import { listarTarefas } from "./useCases/tarefas/listarTarefas.js";

//Romaneios
import { atualizarRomaneio } from "./useCases/romaneios/atualizarRomaneio.js";
import { concluirConferencia } from "./useCases/romaneios/concluirConferencia.js";
import { conferirVolumes } from "./useCases/romaneios/conferirVolumes.js";
import { contadorRomaneios } from "./useCases/romaneios/contadorRomaneios.js";
import { listaRomaneios } from "./useCases/romaneios/listaRomaneios.js";
import { listarVolumes } from "./useCases/romaneios/listarVolumes.js";
import { romaneioTarefa } from "./useCases/romaneios/romaneioTarefa.js";

//Separacao
import { buscarSerialSeparacao } from "./useCases/separacoes/buscarSerialSeparacao.js";
import { concluirSeparacao } from "./useCases/separacoes/concluirSeparacao.js";
import { consultarSeparacao } from "./useCases/separacoes/consultarSeparacao.js";
import { contadorSeparacoes } from "./useCases/separacoes/contadorSeparacoes.js";
import { inserirSerialSeparacaoItem } from "./useCases/separacoes/inserirSerialSeparacaoItem.js";
import { listaSeparacoes } from "./useCases/separacoes/listaSeparacoes.js";
import { listarSerialSeparacao } from "./useCases/separacoes/listarSerialSeparacao.js";
import { listarSerialSeparacaoItem } from "./useCases/separacoes/listarSerialSeparacaoItem.js";
import { reverterSeparacao } from "./useCases/separacoes/reverterSeparacao.js";
import { reverterSerialSeparacaoItem } from "./useCases/separacoes/reverterSerialItensSeparacao.js";
import { separarItensSeparacao } from "./useCases/separacoes/separarItensSeparacao.js";
import { serialPalletSeparacao } from "./useCases/separacoes/serialPalletSeparacao.js";
import { serialProdutoSeparacao } from "./useCases/separacoes/serialProdutoSeparacao.js";
import { serialSeparacao } from "./useCases/separacoes/serialSeparacao.js";
import { utilizarSerialSeparacao } from "./useCases/separacoes/utilizarSerialSeparacao.js";

//Checklist
import { concluirChecklist } from "./useCases/checklists/concluirChecklist.js";
import { deletarImagemChecklist } from "./useCases/checklists/deletarImagemChecklist.js";
import { inserirImagemChecklist } from "./useCases/checklists/inserirImagemChecklist.js";
import { inserirListaImagemChecklist } from "./useCases/checklists/inserirListaImagemChecklist.js";
import { listaImagemChecklist } from "./useCases/checklists/listaImagemChecklist.js";
import { listaTarefaChecklist } from "./useCases/checklists/listaTarefaChecklist.js";
import { listarDatasChecklist } from "./useCases/checklists/listarDatasChecklist.js";
import { reverterChecklist } from "./useCases/checklists/reverterChecklist.js";
import { salvarChecklist } from "./useCases/checklists/salvarChecklist.js";
import { verificarFotosChecklist } from "./useCases/checklists/verificarFotosChecklist.js";

//Frota
import { inserirFrotaLogin } from "./useCases/frota/inserirFrotaLogin.js";
import { inserirLocalizacao } from "./useCases/frota/inserirLocalizacao.js";
import { inserirManutPneu } from "./useCases/frota/inserirManutPneu.js";
import { inserirManutPneuLista } from "./useCases/frota/inserirManutPneuLista.js";
import { inserirManutPrev } from "./useCases/frota/inserirManutPrev.js";
import { inserirManutPrevItem } from "./useCases/frota/inserirManutPrevItem.js";
import { inserirSolicManut } from "./useCases/frota/inserirSolicManut.js";
import { inserirSolicManutComImagens } from "./useCases/frota/inserirSolicManutComImagens.js";
import { listarFrotaLogin } from "./useCases/frota/listarFrotaLogin.js";
import { listarLocalizacao } from "./useCases/frota/listarLocalizacao.js";
import { listarManut } from "./useCases/frota/listarManut.js";
import { listarManutAgend } from "./useCases/frota/listarManutAgend.js";
import { listarManutPneu } from "./useCases/frota/listarManutPneu.js";
import { listarManutPrev } from "./useCases/frota/listarManutPrev.js";
import { listarPneus } from "./useCases/frota/listarPneus.js";
import { listarSolicManut } from "./useCases/frota/listarSolicManut.js";
import { listarSolicManutImagens } from "./useCases/frota/listarSolicManutImagens.js";
import { obterChassi } from "./useCases/frota/obterChassi.js";
import { updateManutPrev } from "./useCases/frota/updateManutPrev.js";
import { updateManutPrevItem } from "./useCases/frota/updateManutPrevItem.js";

//Depot
import { contadorContainer } from "./useCases/depot/contadorContainer.js";
import { enderecarContainer } from "./useCases/depot/enderecarContainer.js";
import { listarContainers } from "./useCases/depot/listarContainers.js";

//Viagens
import { aceitarViagem } from "./useCases/viagem/aceitarViagem.js";
import { ativarEtapa } from "./useCases/viagem/ativarEtapa.js";
import { atualizarEtapa } from "./useCases/viagem/atualizarEtapa.js";
import { atualizarViagem } from "./useCases/viagem/atualizarViagem.js";
import { avancarEtapa } from "./useCases/viagem/avancarEtapa.js";
import { calculaDistancia } from "./useCases/viagem/calculaDistancia.js";
import { cancelarEtapa } from "./useCases/viagem/cancelarEtapa.js";
import { deletarItensEtapaResp } from "./useCases/viagem/deletarItensEtapaResp.js";
import { inserirComprovanteViagem } from "./useCases/viagem/inserirComprovanteViagem.js";
import { inserirDespesaViagem } from "./useCases/viagem/inserirDespesaViagem.js";
import { inserirDespesasImagensViagem } from "./useCases/viagem/inserirDespesasImagensViagem.js";
import { inserirItemEtapaResp } from "./useCases/viagem/inserirItemEtapaResp.js";
import { inserirListaComprovanteViagem } from "./useCases/viagem/inserirListaComprovanteViagem.js";
import { inserirOcorrencia } from "./useCases/viagem/inserirOcorrencia.js";
import { listarComprovanteViagem } from "./useCases/viagem/listarComprovanteViagem.js";
import { listarDespesasImagensViagem } from "./useCases/viagem/listarDespesasImagensViagem.js";
import { listarDespesasViagem } from "./useCases/viagem/listarDespesasViagem.js";
import { listarEtapasNome } from "./useCases/viagem/listarEtapasNome.js";
import { listarItensEtapa } from "./useCases/viagem/listarItensEtapa.js";
import { listarItensEtapaResp } from "./useCases/viagem/listarItensEtapaResp.js";
import { listarOcorrencias } from "./useCases/viagem/listarOcorrencias.js";
import { listarVeic } from "./useCases/viagem/listarVeic.js";
import { listarViagens } from "./useCases/viagem/listarViagens.js";
import { reentregaItensEtapaResp } from "./useCases/viagem/reentregaItensEtapaResp.js";
import { reiniciarEtapa } from "./useCases/viagem/reiniciarEtapa.js";

//Torre de controle
import { acompOperacoes } from "./useCases/torredecontrole/acompanhamentoOp.js";
import { alocacaoMotorista } from "./useCases/torredecontrole/alocacaoMotorista.js";
import { calendario } from "./useCases/torredecontrole/calendario.js";
import { contasAReceber } from "./useCases/torredecontrole/contasAReceber.js";
import { ctesNaoAverbados } from "./useCases/torredecontrole/ctesNaoAverbados.js";
import { dispVeiculo } from "./useCases/torredecontrole/dispVeiculo.js";
import { documentosNaoFaturados } from "./useCases/torredecontrole/documentosNaoFaturados.js";
import { frotaDispAgend } from "./useCases/torredecontrole/frotaDispAgend.js";
import { frotaDispDisp } from "./useCases/torredecontrole/frotaDispDisp.js";
import { frotaDispEmViagem } from "./useCases/torredecontrole/frotaDispEmViagem.js";
import { frotaDispOficinaResumido } from "./useCases/torredecontrole/frotaDispOficinaResumido.js";
import { frotaDispReservado } from "./useCases/torredecontrole/frotaDispReservado.js";
import { gerencAverb } from "./useCases/torredecontrole/gerencAverb.js";
import { gerenciadorAlertas } from "./useCases/torredecontrole/gerenciadorAlertas.js";
import { gruposFrota } from "./useCases/torredecontrole/gruposFrota.js";
import { localizacaoFrota } from "./useCases/torredecontrole/localizacaoFrota.js";
import { mdfesEmAberto } from "./useCases/torredecontrole/mdfesEmAberto.js";
import { pedidosNaoFaturados } from "./useCases/torredecontrole/pedidosNaoFaturados.js";
import { programacaoDoDia } from "./useCases/torredecontrole/programacaoDoDia.js";
import { ultimasOcorrencias } from "./useCases/torredecontrole/ultimasOcorrencias.js";
import { veiculosAgendados } from "./useCases/torredecontrole/veiculosAgendados.js";
import { wmsTarefas } from "./useCases/torredecontrole/wmsTarefas.js";

//Gerenciador de aviso
import { avisoManutencaoPreventiva } from "./useCases/avisos/avisoManutencaoPreventiva.js";
import { avisoMotoristaProprietario } from "./useCases/avisos/avisoMotoristaProprietario.js";
import { avisoVeiculosFrota } from "./useCases/avisos/avisoVeiculosFrota.js";

//TMS
import { listaPedidos } from "./useCases/pedidos/listaPedidos.js";

//WMS
import { gerencMovArmazem } from "./useCases/torredecontrole/gerencMovArmazem.js";
import { blocosArmazem } from "./useCases/wms/blocosArmazem.js";
import { enderecosArmazem } from "./useCases/wms/enderecosArmazem.js";
import { estoqueDisponivelComEnderecamento } from "./useCases/wms/estoqueDisponivelComEnderecamento.js";
import { mapaArmazem } from "./useCases/wms/mapaArmazem.js";
import { nivelArmazem } from "./useCases/wms/nivelArmazem.js";
import { paramCliente } from "./useCases/wms/paramCliente.js";
import { validarEndereco } from "./useCases/wms/validarEndereco.js";

//Monitor
import { acompanhamentoFluxo } from "./useCases/fluxooperacao/acompanhamentoFluxo.js";
import { fluxos } from "./useCases/fluxooperacao/fluxo.js";
import { despesa } from "./useCases/monitor/despesa.js";
import { faturamento } from "./useCases/monitor/faturamento.js";
import { media } from "./useCases/monitor/media.js";
import { preventiva } from "./useCases/monitor/preventiva.js";
import { preventivasExecutadas } from "./useCases/monitor/preventivasExecutadas.js";
import { veiculos } from "./useCases/monitor/veiculos.js";

//Ordem de Compra
import { autorizarOrdemCompra } from "./useCases/ordemdecompra/autorizarOrdemCompra.js";
import { itensOrdemCompra } from "./useCases/ordemdecompra/itensOrdemCompra.js";
import { ordemCompra } from "./useCases/ordemdecompra/ordemCompra.js";
import { recusarOrdemCompra } from "./useCases/ordemdecompra/recusarOrdemCompra.js";

//Autorizar Outros Pags - Cobs
import { autorizarOutrosPags } from "./useCases/outrospagcob/autorizarOutrosPags.js";
import { autorizarOutrosRecs } from "./useCases/outrospagcob/autorizarOutrosRecs.js";
import { listarOutrosPags } from "./useCases/outrospagcob/listarOutrosPag.js";
import { listarOutrosRec } from "./useCases/outrospagcob/listarOutrosRec.js";

//Reconhecer doc
import { reconhecerDoc } from "./useCases/reconhecerDoc/reconhecerDoc.js";

//Inserir Comprovante
import { inserirComprovante } from "./useCases/comprovantes/inserirComprovante.js";
import { inserirComprovanteLista } from "./useCases/comprovantes/inserirComprovanteLista.js";

//Siweb
import { fretes } from "./useCases/siweb/fretes.js";
import { fretesGerencMov } from "./useCases/siweb/fretesGerencMov.js";
import { fretesXmes } from "./useCases/siweb/fretesXmes.js";
import { listArquivos } from "./useCases/siweb/listArquivos.js";
import { listComprovantes } from "./useCases/siweb/listComprovantes.js";
import { listFollows } from "./useCases/siweb/listFollows.js";
import { localizacaoOperacaoVazio } from "./useCases/siweb/localizacaoOperacaoVazio.js";
import { movimentacaoOperacaoVazio } from "./useCases/siweb/movimentacaoOperacaoVazio.js";
import { operacoesVazio } from "./useCases/siweb/operacoesVazio.js";
import { statuses } from "./useCases/siweb/statuses.js";
import { programacao } from "./useCases/torredecontrole/programacao.js";
import { consultaVersao } from "./useCases/versoes/consultaVersao.js";

//Sascar
import { status } from "./useCases/api/status.js";
import { obterPosicoesSascar } from "./useCases/sascar/obterPosicoesSascar.js";
import { monitorVeiculos } from "./useCases/torredecontrole/monitorVeiculos.js";

//Feriados
import { obterFeriados } from "./useCases/feriados/obterFeriados.js";

//Geradores
import { jsonToHtml } from "./useCases/geradores/jsonToHtml.js";
import { generateQRCode } from "./useCases/qrcode/gerarQRCode.js";

//Auth

//Database
import { queryDatabase } from "./useCases/database/queryDatabase.js";

const router = Router();

router.get("/status", status);
router.get("/app", redirecionarApp);
router.post("/login", login);

//Auth
// router.post('/auth/login', loginSiservAuth)

//Database
router.get("/database/query", queryDatabase);

//Usuarios
router.post("/usuarios/buscar", buscarUsuario);

//Cadastros
router.post("/cadastros/emails/listar", listarEmails);

//Produtos
router.get("/produtos/lista", listarProdutos);
router.get("/produtos/listaPaginado", listarProdutosPaginado);
router.post("/produtos/atualizar", atualizarProduto);

//Enderecamento
router.post("/enderecos/lista", enderecosLista);
router.post("/enderecos/ruas", enderecosRuas);
router.post("/enderecos/blocos", enderecosBlocos);
router.post("/enderecos/niveis", enderecosNiveis);
router.post("/enderecos/aptos", enderecosAptos);
router.post("/enderecos/verificar", verificaEndereco);
router.get("/enderecos/listaArmazens", listaArmazens);

//Pallets
router.get("/pallets/contador", contadorPallets);
router.get("/pallets/lista", listaPallets);
router.get("/pallets/listaProdutos", listaPalletsProdutos);
router.get("/pallets/listaTarefas", listaTarefaPallets);
router.get("/pallets/listaTransferencias", listaPalletsTransferencia);
router.post("/pallets/consulta", consultaPallet);
router.post("/pallets/iniciarTransferencia", iniciarTransferencia);
router.post("/pallets/enderecar", enderecarPallet);

//Tarefas
router.get("/tarefas/contador", contadorTarefas);
router.post("/tarefas/checklistTarefa", checklistTarefa);
router.get("/tarefas/listar", listarTarefas);
router.post("/tarefas/listarItens", listarTarefaItens);

//Romaneios
router.get("/romaneios/contador", contadorRomaneios);
router.post("/romaneios/lista", listaRomaneios);
router.post("/romaneios/atualizar", atualizarRomaneio);
router.post("/romaneios/tarefa", romaneioTarefa);
router.post("/romaneios/tarefa/concluir", concluirConferencia);
router.post("/romaneios/volumes/listar", listarVolumes);
router.post("/romaneios/volumes/conferir", conferirVolumes);

//Separacoes
router.get("/separacoes/contador", contadorSeparacoes);
router.get("/separacoes/lista", listaSeparacoes);
router.post("/separacoes/consulta", consultarSeparacao);
router.post("/separacoes/serial", serialSeparacao);
router.post("/separacoes/serial/pallet", serialPalletSeparacao);
router.post("/separacoes/serial/produto", serialProdutoSeparacao);
router.post("/separacoes/serial/buscar", buscarSerialSeparacao);
router.post("/separacoes/serial/listar", listarSerialSeparacao);
router.post("/separacoes/serial/listarItens", listarSerialSeparacaoItem);
router.post("/separacoes/serial/inserirItens", inserirSerialSeparacaoItem);
router.post("/separacoes/serial/reverterItens", reverterSerialSeparacaoItem);
router.post("/separacoes/serial/utilizar", utilizarSerialSeparacao);
router.post("/separacoes/separarItensSeparacao", separarItensSeparacao);
router.post("/separacoes/concluirSeparacao", concluirSeparacao);
router.post("/separacoes/reverterSeparacao", reverterSeparacao);

//Checklist
router.get("/checklist/listaTarefas", listaTarefaChecklist);
router.post("/checklist/listaImagem", listaImagemChecklist);
router.post("/checklist/inserirImagem", inserirImagemChecklist);
router.post("/checklist/inserirListaImagens", inserirListaImagemChecklist);
router.post("/checklist/deletarImagem", deletarImagemChecklist);
router.post("/checklist/listarDatas", listarDatasChecklist);
router.post("/checklist/salvar", salvarChecklist);
router.post("/checklist/concluir", concluirChecklist);
router.post("/checklist/reverter", reverterChecklist);
router.post("/checklist/verificarFotos", verificarFotosChecklist);

//Depot
router.get("/depot/contador", contadorContainer);
router.get("/depot/listarContainer", listarContainers);
router.post("/depot/enderecar", enderecarContainer);

//Frota
router.get("/frota/obterChassi/:placa", obterChassi);
router.post("/frota/listarPneus", listarPneus);
router.post("/frota/inserirManutPneu", inserirManutPneu);
router.post("/frota/inserirManutPneuLista", inserirManutPneuLista);
router.post("/frota/listarManutPneu", listarManutPneu);
router.post("/frota/listarSolicManut", listarSolicManut);
router.post("/frota/inserirSolicManut", inserirSolicManut);
router.post("/frota/listarSolicManutImagens", listarSolicManutImagens);
router.post("/frota/listarManut", listarManut);
router.post("/frota/listarManutAgend", listarManutAgend);
router.post("/frota/inserirManutPrev", inserirManutPrev);
router.post("/frota/listarManutPrev", listarManutPrev);
router.post("/frota/inserirManutPrevItem", inserirManutPrevItem);
router.post("/frota/updateManutPrevItem", updateManutPrevItem);
router.post("/frota/updateManutPrev", updateManutPrev);
router.post("/frota/login/inserir", inserirFrotaLogin);
router.post("/frota/login/listar", listarFrotaLogin);
router.post("/frota/solicManut/imagens/inserir", inserirSolicManutComImagens);
router.post("/frota/localizacao/listar", listarLocalizacao);
router.post("/frota/localizacao/inserir", inserirLocalizacao);

//Viagens
router.post("/viagem/inserirItemEtapaResp", inserirItemEtapaResp);

router.post("/viagem/aceitar", aceitarViagem);
router.post("/viagem/etapa/nomes", listarEtapasNome);
router.post("/viagem/etapa/ativar", ativarEtapa);
router.post("/viagem/etapa/reiniciar", reiniciarEtapa);
router.post("/viagem/etapa/avancar", avancarEtapa);
router.post("/viagem/etapa/cancelar", cancelarEtapa);

router.post("/viagem/listarItensEtapaResp", listarItensEtapaResp);
router.post("/viagem/listarItensEtapa", listarItensEtapa);
router.post("/viagem/listarViagens", listarViagens);
router.post("/viagem/calculaDistancia", calculaDistancia);
router.post("/viagem/atualizar", atualizarViagem);
router.post("/viagem/atualizarEtapa", atualizarEtapa);
router.post("/viagem/listarVeic", listarVeic);
router.post("/viagem/comprovante/inserir", inserirComprovanteViagem);
router.post("/viagem/comprovante/inserirLista", inserirListaComprovanteViagem);
router.post("/viagem/comprovante/listar", listarComprovanteViagem);
router.post("/viagem/ocorrencia/inserir", inserirOcorrencia);
router.post("/viagem/ocorrencia/listar", listarOcorrencias);
router.post("/viagem/deletarItensEtapaResp", deletarItensEtapaResp);
router.post("/viagem/reentregaItensEtapaResp", reentregaItensEtapaResp);
router.post("/viagem/despesas/inserir", inserirDespesaViagem);
router.post("/viagem/despesas/imagens/inserir", inserirDespesasImagensViagem);
router.get("/viagem/despesas/listar", listarDespesasViagem);
router.get("/viagem/despesas/imagens/listar", listarDespesasImagensViagem);

//Torre de controle
router.get("/torre/acompOperacoes", acompOperacoes);
router.get("/torre/calendario", calendario);
router.get("/torre/dispVeiculo", dispVeiculo);
router.get("/torre/frotaDispAgend", frotaDispAgend);
router.get("/torre/frotaDispDisp", frotaDispDisp);
router.get("/torre/frotaDispEmViagem", frotaDispEmViagem);
router.get("/torre/frotaDispReservado", frotaDispReservado);
router.get("/torre/localizacaoFrota", localizacaoFrota);
router.get("/torre/gruposFrota", gruposFrota);
router.get("/torre/frotaDispOficinaResumido", frotaDispOficinaResumido);
router.get("/torre/gerenciadorAlertas", gerenciadorAlertas);
router.post("/torre/programacaoDoDia", programacaoDoDia);
router.get("/torre/veiculosAgendados", veiculosAgendados);
router.post("/torre/gerencMovArmazem", gerencMovArmazem);
router.post("/torre/gerencAverb", gerencAverb);
router.get("/torre/pedidosNaoFaturados", pedidosNaoFaturados);
router.get("/torre/documentosNaoFaturados", documentosNaoFaturados);
router.post("/torre/ultimasOcorrencias", ultimasOcorrencias);
router.get("/torre/programacao", programacao);
router.get("/torre/alocacaoMotorista", alocacaoMotorista);
router.get("/torre/mdfesEmAberto", mdfesEmAberto);
router.get("/torre/ctesNaoAverbados", ctesNaoAverbados);
router.get("/torre/contasAReceber", contasAReceber);
router.post("/torre/wmsTarefas", wmsTarefas);
router.post("/torre/monitorVeiculos", monitorVeiculos);

//Gerenciador de aviso
router.get("/avisos/avisoManutencaoPreventiva", avisoManutencaoPreventiva);
router.get("/avisos/avisoMotoristaProprietario", avisoMotoristaProprietario);
router.get("/avisos/avisoVeiculosFrota", avisoVeiculosFrota);

//TMS
router.post("/tms/pedidos", listaPedidos);

//WMS
router.get("/wms/paramCliente", paramCliente);
router.get("/wms/blocosArmazem", blocosArmazem);
router.get("/wms/enderecosArmazem", enderecosArmazem);
router.get("/wms/mapaArmazem", mapaArmazem);
router.get("/wms/nivelArmazem", nivelArmazem);
router.post("/wms/validarEndereco", validarEndereco);
router.get(
  "/wms/estoqueDisponivelComEnderecamento",
  estoqueDisponivelComEnderecamento
);

//Monitor
router.get("/monitor/despesa", despesa);
router.get("/monitor/faturamento", faturamento);
router.get("/monitor/media", media);
router.get("/monitor/preventiva", preventiva);
router.get("/monitor/preventivasExecutadas", preventivasExecutadas);
router.get("/monitor/veiculos", veiculos);

//Fluxo
router.get("/fluxo/acompanhamento", acompanhamentoFluxo);
router.get("/fluxo/fluxos", fluxos);

//Ordem de Compra
router.post("/ordemCompra/listar", ordemCompra);
router.post("/ordemCompra/listarItens", itensOrdemCompra);
router.post("/ordemCompra/autorizar", autorizarOrdemCompra);
router.post("/ordemCompra/recusar", recusarOrdemCompra);

//Autorizar Outros Pags - Cobs
router.post("/gerenc/listarOutrosPags", listarOutrosPags);
router.post("/gerenc/autorizarOutrosPags", autorizarOutrosPags);
router.post("/gerenc/listarOutrosRec", listarOutrosRec);
router.post("/gerenc/autorizarOutrosRecs", autorizarOutrosRecs);

//Reconhecer Documento
router.post("/reconhecerDoc", reconhecerDoc);

//Inserir Comprovante
router.post("/comprovantes/inserir", inserirComprovante);
router.post("/comprovantesLista/inserir", inserirComprovanteLista);

//Siweb
router.post("/fretes/listar", fretes);
router.post("/fretes/listarGerencMov", fretesGerencMov);
router.post("/fretes/listArquivos", listArquivos);
router.post("/fretes/listFollows", listFollows);
router.post("/fretes/listComprovantes", listComprovantes);
router.post("/fretes/fretesPorMes", fretesXmes);
router.get("/statuses", statuses);
router.post("/operacoesVazio", operacoesVazio);
router.post("/movimentacaoOperacaoVazio", movimentacaoOperacaoVazio);
router.post("/localizacaoOperacaoVazio", localizacaoOperacaoVazio);

//Versoes
router.get("/versoes/consulta", consultaVersao);

//Sascar
router.get("/obterPosicoesSascar", obterPosicoesSascar);

//Feriados
router.get("/feriados", obterFeriados);

//Geradores
router.get("/qrcode/gerar", generateQRCode);
router.post("/json/html", jsonToHtml);

export { router };
