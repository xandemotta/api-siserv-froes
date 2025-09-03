import { useRouter } from 'expo-router'
import React, { useCallback, useEffect, useState } from 'react'
import { FlatList, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { PortOpCard } from '@/components/portops/portop-card'
import { EmptyList } from '@/components/ui/empty-list'
import { Input } from '@/components/ui/input'
import { MenuHeader } from '@/components/ui/menu-header'
import { SafeScreen } from '@/components/ui/safe-screen'
import { showErrorMessage, showWarningMessage } from '@/lib/toast/toasts'
import { ITravel } from '@/types/entities/travel'

export default function PortOpsAccepted() {
    const { push } = useRouter()
    const { bottom } = useSafeAreaInsets()

    const [travelToSearch, setTravelToSearch] = useState('')

    // const {
    //     travels,
    //     refetchTravels,
    //     isFetchingTravels,
    //     isErrorTravels,
    //     isLoadingTravels,
    // } = useTravels()

    const travels = [
        {
            id: 13,
            id_user: 'clv5ly6vo0006tsh9zu283noe',
            id_sync: 'cm7ntmskb0002djkot5pw6zkw',
            id_company: 'clv5ly6kp0000tsh99f85za43',
            noviagem: 64,
            statusviagem: 'Pendente',
            data: '2025-02-27T03:00:00.000Z',
            placacav: 'AAD7A59',
            placacar: 'ACN8D58',
            placacar2: null,
            kmpercorrer: null,
            peso_carga: 1,
            especie: 'CAIXAS',
            prod_pred: 'TESTE',
            nommot: 'MARCELO OLINDINO DA CUNHA',
            vlr_mot: 1500,
            app_situacao: 1,
            end_coleta: 'AVENIDA OSVALDO REIS N 3385 SALA 811',
            end_entrega: 'RUA DONA FRANCISCA N 7200',
            ori_coord: [-48.65417421041836, -26.918625610618637],
            dest_coord: [-48.66345942843457, -26.901884814096988],
            nocli_tom: 1003,
            nomcli_tom: '1003 TESTE NOME CNPJ',
            nomcli_contr: null,
            nomcid_ori: 'ITAJAI',
            ufcid_ori: 'SC',
            nomcid_dest: 'JOINVILLE',
            ufcid_dest: 'SC',
            tipo_reboque: 'PORTA CONTAINER 40 3 EIXOS',
            tipo_reboque2: null,
            dataagend: '2025-02-28T03:00:00.000Z',
            horaagend: '12X12',
            datacoleta: null,
            horacoleta: null,
            list_ctrc: null,
            app_justif_cancelamento: '',
            nfaemp: '1 - NOME FANTASIA EMPRESA',
            cpfmot: '005.943.879-73    ',
            controle_cntr: 'T',
            local_agend: '1167 - TESTE',
            local_vazio: '1864 - TESTE',
            datavazio: null,
            datacoletavazio: null,
            datademurge: '2025-01-25T03:00:00.000Z',
            created_at: '2025-02-27T20:52:46.000Z',
            updated_at: '2025-02-27T21:19:28.000Z',
        },
    ]

    const isErrorTravels = false
    const refetchTravels = () => null
    const isFetchingTravels = false
    const isLoadingTravels = false

    const onDelete = (travel: ITravel) => {
        showWarningMessage('Não é possivel remover viagem em andamento.')
    }

    const renderItem = useCallback(
        ({ item }: { item: ITravel }) => {
            if (
                item.noviagem === parseInt(travelToSearch) &&
                item.app_situacao >= 1 &&
                item.app_situacao < 3
            ) {
                let travelJSON = JSON.stringify(item)
                return (
                    <PortOpCard
                        data={item}
                        onDelete={onDelete}
                        onPress={() =>
                            push(
                                `/(drawer)/driver/portops/portop/${travelJSON}`
                            )
                        }
                    />
                )
            }

            if (
                travelToSearch === '' &&
                item.app_situacao >= 1 &&
                item.app_situacao < 3
            ) {
                let travelJSON = JSON.stringify(item)
                return (
                    <PortOpCard
                        data={item}
                        onDelete={onDelete}
                        onPress={() =>
                            push(
                                `/(drawer)/driver/portops/portop/${travelJSON}`
                            )
                        }
                    />
                )
            }
            return null
        },

        [travelToSearch]
    )

    useEffect(() => {
        if (isErrorTravels) {
            showErrorMessage(
                'Falha na comunicação',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorTravels])

    return (
        <SafeScreen>
            <MenuHeader />
            <Input>
                <Input.Field
                    placeholder="Pesquisar viagens"
                    onChangeText={setTravelToSearch}
                    autoCorrect={false}
                    autoCapitalize="none"
                    returnKeyType="next"
                    enablesReturnKeyAutomatically
                    value={travelToSearch}
                />
            </Input>

            <View className={`flex-1 mt-2 mb-[${bottom}px]`}>
                <FlatList
                    data={travels}
                    keyExtractor={(_, index) => `item-${index}`}
                    showsVerticalScrollIndicator={false}
                    renderItem={renderItem}
                    ListEmptyComponent={
                        <EmptyList
                            isLoading={isFetchingTravels || isLoadingTravels}
                        />
                    }
                    // contentContainerClassName="gap-2" Aqui faz ter espaços extras quando não se quer renderizar o item
                    refreshing={isFetchingTravels || isLoadingTravels}
                    onRefresh={refetchTravels}
                />
            </View>
        </SafeScreen>
    )
}
