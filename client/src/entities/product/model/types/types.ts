import type { IProductDataWithId, IUserData } from "@/shared/lib/types";


export interface IProductCreationAttirbute {
    title: string;
    description: string;
    price: number;
    image: File;
}



export interface IUpdateProductParams {
    product_id: number;
    title: string;
    description: string;
    price: number;
    image?: File | null;
}

export interface IReviewData {
    review: string;
    rate: number;
}

export interface IProductsWithParams {
    limit: number
    page: number
    total: number
    totalPages: number
    products: IProductDataWithId[]
}

export interface IFetchProductData {
    limit: number;
    page: string | number;
    products: IProductDataWithId[];
    total: number;
    totalPages: number;
}

export interface IReviewItemData {
    id: number;
    product_id: number;
    rate: number;
    review: string;
    createdAt: string;
    user_id: number;
    user: IUserData;
}

export interface IWishItemData {
    id: number;
    product: IProductDataWithId;
    user_id: number;
    product_id: number;
    createdAt: string;
}

export interface ICreateCategoryAttribute {
    title: string
    description: string
}

export interface ISelectedCategory {
    id: number
    label: string
    value: string
}