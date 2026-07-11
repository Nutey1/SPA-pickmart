import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider, } from '@tanstack/react-query';
import { useCategoryQuery,  } from './useCategory';
import type { Mock } from 'vitest'
import { getCategory } from "../../api/category";
import { useNotification } from "../../../../shared/hooks/useNotification";

vi.mock('../http/category', () => ({
    getCategory: vi.fn(),
}));
vi.mock('./useNotification');

const mockedGetCategory = vi.mocked(getCategory)
const mockedUseNotifcation = vi.mocked(useNotification)

describe('ТЕСТ useCategory', () => {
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
        vi.clearAllMocks()
    })


    it('нормально загружает категории', async () => {
        const mockCategories = [
            { id: 1, title: 'Авто', description: 'Категория авто'},
            { id: 1, title: 'Техника', description: 'Категория техники'},
        ]

        mockedGetCategory.mockResolvedValueOnce(mockCategories as any)

        const { result } = renderHook(() => useCategoryQuery(), { wrapper})

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)
        })

        expect(result.current.data).toEqual(mockCategories)
        expect(mockedGetCategory).toHaveBeenCalledTimes(1)
    })

    it('не нормально загружает категории', async () => {
        const error = new Error('Ошибка')
        mockedGetCategory.mockRejectedValueOnce(error)

        const { result } = renderHook(() => useCategoryQuery(), { wrapper })

        await waitFor(() => {
            expect(result.current.isError).toBe(true)
        })

        expect(result.current.error).toBeDefined()
    })

})

