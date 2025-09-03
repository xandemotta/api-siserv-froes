// export interface IRefuelling {
//   noabastaut: number;
//   datareg: string;
//   placacav: string;
//   nomot?: string;
//   total: string;
//   obs?: string;
//   noposto?: number;
//   nomposto: string;
//   nf?: number;
//   km?: number;
//   situacao: number;
//   valorsolicitado: string;
//   valorautorizado: string;
//   valortotalpedidos: string;
//   cancelado: string;
//   dataabast: string;
//   numero: number;
// }

export interface IRefuelling {
  id?: number
  id_user?: string
  id_sync?: string
  id_company?: string
  noabast?: number;
  datareg?: string;
  nf?: number;
  nocli_posto?: number;
  dataemi?: string;
  vlrtotal?: number;
  usuario?: string;
  nopg?: number;
  noparc?: number;
  km?: number;
  placacav?: string;
  nomot?: number;
  noacert?: number;
  acert_pago?: number;
  datavcto_prev?: string;
  nositveic?: number;
  ajuste?: string;
  nofre?: number;
  chavenfe?: string;
  itemterc?: number;
  noitemtertc?: number;
  noemp?: number;
  nodes?: number;
  noviagem?: number;
  isentarcob?: string;
  vlrdesconto?: number;
  codigotransacao?: string;
  integrador?: string;
  noabastaut?: number;
  obs?: string;
  nointegrador?: number;
  prelancamento?: string;
  gen_docs?: number;
  noabast_princ?: number;
  compl?: string;
  cupom?: string;
  noacertterc?: number;
  dataabast?: string;
  nfserie?: number;
}