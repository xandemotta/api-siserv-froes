import { useRouter } from 'expo-router'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { FlatList, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { EmptyList } from '@/components/ui/empty-list'
import { Input } from '@/components/ui/input'
import { SafeScreen } from '@/components/ui/safe-screen'
import { showErrorMessage } from '@/lib/toast/toasts'
import { MenuHeader } from '@/components/ui/menu-header'
import { ProductCard } from '@/components/products/product-card'
import { IProduct } from '@/types/entities/product'
import { useProducts } from '@/hooks/products/use-products'

export default function ProductsRegistered() {
    const { push } = useRouter()

    const qtde = 10
    // const pending = 'T'

    const { bottom } = useSafeAreaInsets()
    const [productToSearch, setProductToSearch] = useState('')
    const [filteredProducts, setFilteredProducts] = useState([])

    // const {
    //     products,
    //     productsTotal,
    //     productsLength,

    //     refetchProducts,
    //     fetchNextPageProducts,
    //     hasNextPageProducts,
    //     isFetchingNextPageProducts,
    //     isLoadingProducts,
    //     isErrorProducts,
    // } = useProductsPaginated(qtde, pending)

    const {
        products,
        productsLength,

        refetchProducts,
        isFetchingProducts,
        isLoadingProducts,
        isErrorProducts,
    } = useProducts()

    const productsMemo = useMemo(
        () =>
            products.filter(
                (item) =>
                    (item.barpro != 'SEM GTIN' && item.barpro != null) ||
                    item.barprocx != null
            ),
        [products]
    )

    // console.log(productsLength)

    const renderItem = useCallback(
        ({ item }: { item: IProduct }) => {
            //     if (!item || !item?.nopro) return null
            //     if (
            //         // item.nopro === parseInt(productToSearch) &&
            //         (item.barpro != 'SEM GTIN' && item.barpro != null) ||
            //         item.barprocx != null
            //     ) {
            let productJSON = JSON.stringify(item)
            let codeJSON = JSON.stringify({ code: null })
            return (
                <ProductCard
                    item={item}
                    onPress={() =>
                        push(
                            `/(drawer)/warehouse/(products)/product/${productJSON}/${codeJSON}`
                        )
                    }
                />
            )
            // }

            // if (
            //     (productToSearch == '' &&
            //         item.barpro != 'SEM GTIN' &&
            //         item.barpro != null) ||
            //     item.barprocx != null
            // ) {
            //     let productJSON = JSON.stringify(item)
            //     let codeJSON = JSON.stringify({ code: null })
            //     return (
            //         <ProductCard
            //             item={item}
            //             onPress={() =>
            //                 push(
            //                     `/(drawer)/warehouse/(products)/product/${productJSON}/${codeJSON}`
            //                 )
            //             }
            //         />
            //     )
            // }

            // return null
        },
        [productToSearch, productsMemo]
    )

    useEffect(() => {
        if (productToSearch) {
            const searchResults = productsMemo.filter((product: IProduct) => {
                return (
                    product?.barpro?.includes(productToSearch) ||
                    product?.codcli
                        ?.toLowerCase()
                        .includes(productToSearch.toLowerCase()) ||
                    product?.nopro === parseInt(productToSearch) ||
                    product?.descricao
                        ?.toLowerCase()
                        .includes(productToSearch.toLowerCase())
                )
            })
            if (
                JSON.stringify(searchResults) !==
                JSON.stringify(filteredProducts)
            ) {
                setFilteredProducts(searchResults)
            }
        } else {
            if (
                JSON.stringify(productsMemo) !==
                JSON.stringify(filteredProducts)
            ) {
                setFilteredProducts(productsMemo)
            }
        }
    }, [productToSearch, productsMemo])

    useEffect(() => {
        if (isErrorProducts) {
            showErrorMessage(
                'Falha na comunicação',
                'Verifique sua conexão com a internet e tente novamente.'
            )
        }
    }, [isErrorProducts])

    return (
        <SafeScreen>
            <MenuHeader />
            <Input>
                <Input.Field
                    placeholder="Pesquisar produtos"
                    onChangeText={setProductToSearch}
                    autoCorrect={false}
                    autoCapitalize="none"
                    returnKeyType="next"
                    enablesReturnKeyAutomatically
                    value={productToSearch}
                />
            </Input>

            <View className={`flex-1 mt-2 mb-[${bottom}px]`}>
                <FlatList
                    data={filteredProducts}
                    keyExtractor={(_, index) => `item-${index}`}
                    showsVerticalScrollIndicator={false}
                    renderItem={renderItem}
                    ListEmptyComponent={
                        <EmptyList
                            isLoading={isFetchingProducts || isLoadingProducts}
                        />
                    }
                    // contentContainerClassName="gap-2" Aqui faz ter espaços extras quando não se quer renderizar o item
                    refreshing={isFetchingProducts || isLoadingProducts}
                    onRefresh={refetchProducts}
                    initialNumToRender={10}
                />
            </View>
        </SafeScreen>
    )
}
