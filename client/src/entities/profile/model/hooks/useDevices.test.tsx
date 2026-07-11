import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider, } from '@tanstack/react-query';
import { useDeviceQuery,  } from './useDevices';
import type { Mock } from 'vitest'
import { getMyDevices } from '../../api/auth';
import { useNotification } from "../../../../shared/hooks/useNotification";

vi.mock('../http/auth', () => ({
    getMyDevices: vi.fn(),
}));
vi.mock('./useNotification');

const mockedGetDevices = vi.mocked(getMyDevices)
const mockedUseNotifcation = vi.mocked(useNotification)

describe('ТЕСТ useDevice', () => {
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


    it('нормально загружает устройства', async () => {
        const mockCategories = [
            { id: 1, browser: 'Chrome', ip_address: '123.123.123.123'},
            { id: 2, browser: 'FireFox', ip_address: '321.321.321.321'},
        ]

        mockedGetDevices.mockResolvedValueOnce(mockCategories as any)

        const { result } = renderHook(() => useDeviceQuery(), { wrapper})


        await waitFor(() => {
            expect(result.current.isSuccess).toBe(true)
        })

        expect(result.current.data).toEqual(mockCategories)
        expect(mockedGetDevices).toHaveBeenCalledTimes(1)
    })

    it('не нормально загружает устройства', async () => {
        const error = new Error('Ошибка')
        mockedGetDevices.mockRejectedValueOnce(error)

        const { result } = renderHook(() => useDeviceQuery(), { wrapper })

        await waitFor(() => {
            expect(result.current.isError).toBe(true)
        })

        expect(result.current.error).toBeDefined()
    })

})

