import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider, } from '@tanstack/react-query';
import type { Mock } from 'vitest'
import { useNotification } from "../../../../shared/hooks/useNotification";
import { fetchOrder } from "../../api/order";
import { useAuth } from "../../../auth/model/hooks/useAuth";
import { useOrderQuery } from "./useOrderQuery";

vi.mock('../http/order');
vi.mock('./useNotification');
vi.mock('./useAuth');

const mockedFetchOrder = vi.mocked(fetchOrder);
const mockedUseNotifcation = vi.mocked(useNotification)
const mockedUseAuth = vi.mocked(useAuth)

describe('ТЕСТ useOrder', () => {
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
        mockedUseNotifcation.mockReturnValue({setNotification: mockSetNotification})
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


    it('нормально загружает заказ', async () => {
        const mockCategories = [
            { id: 1, product_id: 1 },
            { id: 2, product_2: 2 },
        ]

        mockedFetchOrder.mockResolvedValueOnce(mockCategories as any)

        const { result } = renderHook(() => useOrderQuery(), { wrapper})

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)
        })

        expect(result.current.data).toEqual(mockCategories)
        expect(mockedFetchOrder).toHaveBeenCalledTimes(1)
    })

    it('не нормально загружает заказ', async () => {
        const error = new Error('Ошибка')
        mockedFetchOrder.mockRejectedValueOnce(error)

        const { result } = renderHook(() => useOrderQuery(), { wrapper })

        await waitFor(() => {
            expect(result.current.isError).toBe(true)
        })

        expect(result.current.error).toBeDefined()
    })

})

