export { useCreateSellerProductMutation, useDeleteSellerProductMutation, useSellerAllOrdersQuery, 
    useSellerAllProductsQuery, useSellerOrderByIdQuery, useSellerProductByIdQuery,
    useUpdateSellerProductMutation, useUpdateSellerStatusOrderMutation
} from './model/hooks/useSeller'
export { fetchSellerAllOrders, fetchSellerAllProducts, fetchSellerOrderById, fetchSellerProductById, 
    createSellerProduct, updateSellerProduct, updateSellerStatusOrderById, deleteSellerProductById
} from './api/seller'
export type { IDataOrderBySeller } from './model/types/types'