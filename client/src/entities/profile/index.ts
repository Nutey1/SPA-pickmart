export { useDeleteDeviceMutation, useDeviceQuery } from './model/hooks/useDevices'
export { useCurrentOrderQuery, useDeleteOrderMutation, useHistoryOrdersQuery,
    useOrderMutation, useOrderQuery, usePaymentMutation
} from './model/hooks/useOrderQuery'
export { deleteMyDevice, getMyDevices } from './api/auth'
export { fetchOrder, fetchOrderById, fetchOrderHistory, deleteOrderById,
    getPaymentURL, addItemAtOrder
} from './api/order'
export type { IAddItemAtOrder, IAddItemData, IConfirmationData, 
    IDataAmount, IItemData, IDeviceData, IOrderData, IOrderHistoryData, 
    IOrderItemData, IOrderStatusData, IOrderStatus, IPaymentURLData, 
    IPaymentData, IRecipientData, ISuccessOrderData
} from './model/types/types'