export { useCategoryQuery, useCategoryCreateMutation, useCategoryDeleteMutation } from './model/hooks/useCategory'
export { useProductsQuery, useCreateProductMutation, useDeleteProductMutation,
    useProductByIdQuery, useUpdateProductMutation
} from './model/hooks/useProductQuery'
export { useCreateReviewMutation, useDeleteReviewMutation, useReviewsQuery,
    useUpdateReviewMutation
} from './model/hooks/useReviews'
export { useAddWishlistMutation, useDeleteWishlistMutation, useWishlistQuery } from './model/hooks/useWishlist'
export { getCategory, createCategory, deleteCategory } from './api/category'
export { fetchAllProduct, fetchProductById, createProduct, updateProduct, deleteProduct} from './api/product'
export { fetchReviews, createReview, deleteReview, updateReview } from './api/reviews'
export { fetchWishlist, addWishlist, deleteWishlist } from './api/wishlist'
export type { ISelectedCategory, ICreateCategoryAttribute,
    IFetchProductData, IProductCreationAttirbute, 
    IProductsWithParams, IReviewData, IReviewItemData, 
    IUpdateProductParams, IWishItemData
} from './model/types/types'