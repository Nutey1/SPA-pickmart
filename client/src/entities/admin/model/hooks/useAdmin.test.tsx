import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider, } from '@tanstack/react-query';
import { useUserQuery,  } from './useAdmin';
import type { Mock } from 'vitest'
import { getUsers } from "../../api/admin";
import { useNotification } from "../../../../shared/hooks/useNotification";

vi.mock('../http/admin', () => ({
    getUsers: vi.fn(),
}));
vi.mock('./useNotification');

const mockedGetUsers = vi.mocked(getUsers)
const mockedUseNotification = vi.mocked(useNotification)

describe('ТЕСТ useAdmin', () => {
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
        vi.clearAllMocks()
    })


    it('нормально загружает пользователей', async () => {
        const mockUsers= [
            { id: 1, email: '123@mail.ru', status: 'active'},
            { id: 1, title: '1234@mail.ru', status: 'frozen'},
        ]

        mockedGetUsers.mockResolvedValueOnce(mockUsers as any)

        const { result } = renderHook(() => useUserQuery(), { wrapper})

        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)
        })

        expect(result.current.data).toEqual(mockUsers)
        expect(mockedGetUsers).toHaveBeenCalledTimes(1)
    })

    it('не нормально загружает пользователей', async () => {
        const error = new Error('Ошибка')
        mockedGetUsers.mockRejectedValueOnce(error)

        const { result } = renderHook(() => useUserQuery(), { wrapper })

        await waitFor(() => {
            expect(result.current.isError).toBe(true)
        })

        expect(result.current.error).toBeDefined()
    })

})

