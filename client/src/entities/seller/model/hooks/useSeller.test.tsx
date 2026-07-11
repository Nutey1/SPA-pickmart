import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider, } from '@tanstack/react-query';
import type { Mock } from 'vitest'
import { fetchSellerAllProducts } from "../../api/seller";
import { useNotification } from "../../../../shared/hooks/useNotification";
import { useAuth } from "../../../auth/model/hooks/useAuth";
import { useSellerAllProductsQuery } from "./useSeller";

vi.mock('../http/seller');
vi.mock('./useNotification');
vi.mock('./useAuth');

const mockedFetchAllProducts = vi.mocked(fetchSellerAllProducts);
const mockedUseNotification = vi.mocked(useNotification)
const mockedUseAuth = vi.mocked(useAuth)

describe('ТЕСТ useSeller', () => {
    let queryClient: QueryClient
    let mockSetNotification: Mock

    const wrapper = ({children}: { children: React.ReactNode}) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    )
    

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
        mockedUseAuth.mockReturnValue({
            user: {
              id: 1,
              email: 'test@test.com',
              role: 'USER',
              isAuth: true,
              accessToken: 'token',
            }
          } as any);
        vi.clearAllMocks()
    })


    it('нормально загружает товары', async () => {
        const mockProducts = [
            { id: 1, title: 'Газировка', description: 'хорошая газировка', price: 100},
            { id: 2, title: 'минералка', description: 'хорошая минералка', price: 100},
        ]


        mockedFetchAllProducts.mockResolvedValueOnce(mockProducts as any)

        const { result } = renderHook(() => useSellerAllProductsQuery(), { wrapper})

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)
        })

        expect(result.current.data).toEqual(mockProducts)
        expect(mockedFetchAllProducts).toHaveBeenCalledTimes(1)
    })

    it('не нормально загружает товары', async () => {
        const error = new Error('Ошибка')
        mockedFetchAllProducts.mockRejectedValueOnce(error)

        const { result } = renderHook(() => useSellerAllProductsQuery(), { wrapper })

        await waitFor(() => {
            expect(result.current.isError).toBe(true)
        })

        expect(result.current.error).toBeDefined()
    })

})

