import { httpClient } from '@/lib/axios/http-client';
import { IFleetLogin } from '@/types/entities/auth';

export async function logVehicle({
  placa,
  cpfmot,
  tipo,
  datalogin,
}: IFleetLogin) {
  const { data } = await httpClient.post('/frota/login/inserir', {
    placa,
    cpfmot,
    tipo,
    datalogin,
  });

  return data;
}
