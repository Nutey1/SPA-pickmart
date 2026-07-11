import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider, } from '@tanstack/react-query';
import { useProductsQuery,  } from './useProductQuery';
import type { Mock } from 'vitest'
import { fetchAllProduct } from '../../api/product';
import { useNotification } from "../../../../shared/hooks/useNotification";
import type { IFilter } from "../../../../shared/lib/types";
vi.mock('../http/product', () => ({
    fetchAllProduct: vi.fn(),
}));
vi.mock('./useNotification');

const mockedGetProducts = vi.mocked(fetchAllProduct)
const mockedUseNotification = vi.mocked(useNotification)

describe('ТЕСТ useProduct', () => {
    let queryClient: QueryClient
    let mockSetNotification: Mock


    const wrapper = ({children}: { children: React.ReactNode}) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    )

    const mockFilter: IFilter = {
        priceStart: 0,
        priceEnd: 1000000
    };

    beforeEach(() => {
        queryClient = new QueryClient({
            defaultOptions: {
                queries: {
                    retry: false
                }
            }
        })
        mockSetNotification = vi.fn()
        mockedUseNotification.mockReturnValue({setNotification: mockSetNotification})
        vi.clearAllMocks()
    })


    it('нормально загружает продукты', async () => {
        const mockProducts = [
            { id: 1, title: 'Газировка', description: 'хорошая газировка', price: 100},
            { id: 2, title: 'минералка', description: 'хорошая минералка', price: 100},
        ]

        mockedGetProducts.mockResolvedValueOnce(mockProducts as any)

        const { result } = renderHook(() => useProductsQuery(mockFilter), { wrapper})


        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)
        })

        expect(result.current.data).toEqual(mockProducts)
        expect(mockedGetProducts).toHaveBeenCalledTimes(1)
    })

    it('не нормально загружает устройства', async () => {
        const error = new Error('Ошибка')
        mockedGetProducts.mockRejectedValueOnce(error)

        const { result } = renderHook(() => useProductsQuery(mockFilter), { wrapper })

        await waitFor(() => {
            expect(result.current.isError).toBe(true)
        })

        expect(result.current.error).toBeDefined()
    })

})

