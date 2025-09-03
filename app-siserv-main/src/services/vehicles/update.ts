import { httpClient } from '@/lib/axios/http-client';

export async function update(vehicle: any) {
  const { data } = await httpClient.post('/updateByQr', {
    qrCode: vehicle.qrcode,
    vehicleType: vehicle.vehicleType,
  });

  return data ?? [];
}
