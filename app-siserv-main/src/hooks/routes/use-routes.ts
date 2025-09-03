import { useMutation } from '@tanstack/react-query'

import { routesServices } from '@/services/routes'
import { IRouteCreate } from '@/services/routes/create'
import { IPoints } from '@/services/routes/get'

export function useRoutes() {
    const {
        mutateAsync: createRouteMutateAsync,
        isPending: isPendingCreateRoute,
    } = useMutation({
        mutationFn: async (routes: IRouteCreate) => {
            return routesServices.create(routes)
        },
    })

    const { mutateAsync: getRouteMutateAsync, isPending: isPendingGetRoute } =
        useMutation({
            mutationFn: async (points: IPoints) => {
                return routesServices.get(points)
            },
        })

    const { mutateAsync: getPointsMutateAsync, isPending: isPendingGetPoints } =
        useMutation({
            mutationFn: async (points: IPoints) => {
                return routesServices.getPoints(points)
            },
        })

    return {
        createRouteMutateAsync,
        isPendingCreateRoute,

        getRouteMutateAsync,
        isPendingGetRoute,

        getPointsMutateAsync,
        isPendingGetPoints,
    }
}
