import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider, } from '@tanstack/react-query';
import type { Mock } from 'vitest'
import { fetchWishlist } from '../../api/wishlist';
import { useWishlistQuery } from "./useWishlist";
import { useNotification } from "../../../../shared/hooks/useNotification";
import { useAuth } from "../../../auth/model/hooks/useAuth";

vi.mock('../http/wishlist');
vi.mock('./useNotification');
vi.mock('./useAuth');

const mockedFetchWishlist = vi.mocked(fetchWishlist);
const mockedUseNotification = vi.mocked(useNotification)
const mockedUseAuth = vi.mocked(useAuth)

describe('ТЕСТ useWishlist', () => {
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


    it('нормально загружает избранное', async () => {
        const mockWishlist = [
            { id: 1, product_id: 1 },
            { id: 2, product_2: 2 },
        ]

        mockedFetchWishlist.mockResolvedValueOnce(mockWishlist as any)

        const { result } = renderHook(() => useWishlistQuery(), { wrapper})

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)
        })

        expect(result.current.data).toEqual(mockWishlist)
        expect(mockedFetchWishlist).toHaveBeenCalledTimes(1)
    })

    it('не нормально загружает избранное', async () => {
        const error = new Error('Ошибка')
        mockedFetchWishlist.mockRejectedValueOnce(error)

        const { result } = renderHook(() => useWishlistQuery(), { wrapper })

        await waitFor(() => {
            expect(result.current.isError).toBe(true)
        })

        expect(result.current.error).toBeDefined()
    })

})

