export interface IUser {
    id: number | null;
    isAuth: boolean;
    email: string | null;
    role: 'ADMIN' | 'SELLER' | 'USER' | null;
    accessToken: string | null;
}

export interface IUserRole {
    role: 'ADMIN' | 'SELLER' | 'USER' | null;
}

export interface IUserData extends Omit<IUser, 'accessToken' | 'isAuth'> {
    status: 'active' | 'frozen' | 'blocked';
    createdAt: string;
    blockReason: string | null;
}

export interface IProductData {
    title: string;
    description: string;
    price: number;
    image: string;
    blockReason: string | null
    status: 'active' | 'frozen'
    createdAt: string;
    updatedAt: string;
    user_id: number
}

export interface IProductDataWithId extends IProductData {
    id: number;
}

export interface IFilter {
    priceStart: number;
    priceEnd: number;
    category?: string;
    page?: string;
    word?: string;
}

export interface ICategoryData {
    id: number;
    title: string;
    description: string;
    createdAt: string;
    updatedAt: string;
}

export type IOrderStatusType = 'success' | 'pending' | 'failed' | 'delivered' | 'transit'


// export interface IBasketItem {}

export type IStatusNotification = 'error' | 'success' | 'warn'