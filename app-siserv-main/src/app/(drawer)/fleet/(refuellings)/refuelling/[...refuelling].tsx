import clsx from 'clsx';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Text, View } from 'react-native';

import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { formatDate } from '@/utils/formatters/format-date';

export default function Refuelling() {
  const { refuelling } = useLocalSearchParams<{
    refuelling: string[];
  }>();

  const { setParams } = useRouter();

  const noabastaut = refuelling[0];
  const datareg = refuelling[1];
  const placacav = refuelling[2];
  const nomot = refuelling[3] || '';
  const total = refuelling[4];
  const obs = refuelling[5] || '';
  const noposto = refuelling[6] || 0;
  const nomposto = refuelling[7];
  const nf = refuelling[8] || 0;
  const km = refuelling[9] || 0;
  const situacao = refuelling[10];
  const valorsolicitado = refuelling[11];
  const valorautorizado = refuelling[12];
  const valortotalpedidos = refuelling[13];
  const cancelado = refuelling[14];
  const dataabast = refuelling[15];
  const numero = refuelling[16];

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerTitle: `Abastecimento N.º ${noabastaut}`,
        }}
      />

      <Screen>
        <Card>
          <Card.Header>
            <View
              className={clsx(
                'flex-row items-center justify-center gap-1 w-full rounded-lg',
                {
                  'bg-yellow-600': situacao === '1',
                  'bg-green-600': situacao === '2',
                  'bg-red-600': situacao === '3',
                },
              )}
            >
              <Card.Title>{noabastaut} -</Card.Title>

              <Text className="text-[13px] leading-[20px] font-subtitle text-zinc-300">
                {situacao === '1'
                  ? 'Pendente'
                  : situacao === '2'
                    ? 'Abastecido'
                    : situacao === '3'
                      ? 'Cancelado'
                      : 'Sem status'}
              </Text>
            </View>
          </Card.Header>

          <Card.Content>
            {placacav || datareg ? (
              <View className="flex-row justify-between">
                {placacav ? (
                  <View>
                    <Card.Subtitle>Placa</Card.Subtitle>

                    <Card.Title>{placacav}</Card.Title>
                  </View>
                ) : null}

                {datareg ? (
                  <View>
                    <Card.Subtitle>Data</Card.Subtitle>

                    <Card.Title>{formatDate(datareg).toString()}</Card.Title>
                  </View>
                ) : null}
              </View>
            ) : null}

            {nf || km ? (
              <View className="flex-row justify-between">
                {nf ? (
                  <View>
                    <Card.Subtitle>NF</Card.Subtitle>

                    <Card.Title>{nf}</Card.Title>
                  </View>
                ) : null}

                {km ? (
                  <View>
                    <Card.Subtitle>KM</Card.Subtitle>

                    <Card.Title>{km}</Card.Title>
                  </View>
                ) : null}
              </View>
            ) : null}

            {total ? (
              <View className="flex-row justify-between">
                {total ? (
                  <View>
                    <Card.Subtitle>Total</Card.Subtitle>

                    <Card.Title>{total}</Card.Title>
                  </View>
                ) : null}
              </View>
            ) : null}

            {nomposto ? (
              <Card.Header>
                <View className="gap-2 p-2">
                  {nomposto ? (
                    <View>
                      <Card.Subtitle>Local</Card.Subtitle>

                      <Card.Title className="text-base text-white font-title line-clamp-4">
                        {nomposto}
                      </Card.Title>
                    </View>
                  ) : null}
                </View>
              </Card.Header>
            ) : null}
          </Card.Content>
        </Card>
      </Screen>
    </>
  );
}
