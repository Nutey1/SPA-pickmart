import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider, } from '@tanstack/react-query';
import { useReviewsQuery,  } from './useReviews';
import type { Mock } from 'vitest'
import { fetchReviews } from '../../api/reviews';
import { useNotification } from "../../../../shared/hooks/useNotification";

vi.mock('../http/reviews', () => ({
    fetchReviews: vi.fn(),
}));
vi.mock('./useNotification');

const mockedGetReviews = vi.mocked(fetchReviews)
const mockedUseNotification = vi.mocked(useNotification)

describe('ТЕСТ useReview', () => {
    let queryClient: QueryClient
    let mockSetNotification: Mock


    const wrapper = ({children}: { children: React.ReactNode}) => (
        <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    )

    const product_id: number = 1;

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


    it('нормально загружает отзывы', async () => {
        const mockReviews = [
            { id: 1, review: 'Всё круто всё понравилоь', rate: 5},
            { id: 2, review: 'не очень', rate: 3.5},
        ]

        mockedGetReviews.mockResolvedValueOnce(mockReviews as any)

        const { result } = renderHook(() => useReviewsQuery(product_id), { wrapper})


        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)
        })

        expect(result.current.data).toEqual(mockReviews)
        expect(mockedGetReviews).toHaveBeenCalledTimes(1)
    })

    it('не нормально загружает отзывы', async () => {
        const error = new Error('Ошибка')
        mockedGetReviews.mockRejectedValueOnce(error)

        const { result } = renderHook(() => useReviewsQuery(product_id), { wrapper })

        await waitFor(() => {
            expect(result.current.isError).toBe(true)
        })

        expect(result.current.error).toBeDefined()
    })

})

