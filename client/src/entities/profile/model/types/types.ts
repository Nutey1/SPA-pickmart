import { IOrderStatusType, IProductDataWithId } from "@/shared/lib/types";





export interface IDeviceData {
    id: number;
    createdAt: string;
    expiresAt: string;
    ip_address: string;
    browser: string;
    user_id: number;
}




export interface IOrderStatus {
    status: 'success' | 'pending' | 'failed' | 'delivered' | 'transit'
}

export interface IOrderStatusData {
    order_id: number;
    user_id: number
    status: IOrderStatusType
}

export interface IOrderData {
    data: IOrderStatusData;
    items: IOrderItemData[];
}

export interface IOrderItemData {
    id: number;
    order_id: number;
    product: IProductDataWithId;
    product_id: number;
    quantity: number;
    status: 'pending' | 'success' | 'error';
}

export interface ISuccessOrderData extends Omit<IOrderStatusData, 'order_id'> {
    id: number;
    codePayment: string;
    createdAt: string;
    updatedAt: string;
    user_id: number;
}

export interface IOrderHistoryData {
    order: ISuccessOrderData;
    items: IOrderItemData[];
}

export interface IItemData {
    id: number;
    order_id: number;
    product_id: number;
    quantity: number;
    status: 'pending' | 'success' | 'error';
    createdAt: string;
    updatedAt: string;
}

export interface IAddItemData {
    data: ISuccessOrderData;
    addItem: IItemData;
}

export interface IPaymentData {
    id: string;
    saved: boolean;
    status: string;
    type: string;
}

interface IPaymentMetadata {
    order_id: number;
}

export interface IDataAmount {
    currency: string;
    value: string;
}

export interface IConfirmationData {
    confirmation: string;
    confirmation_url: string;
    return_url: string;
    type: string;
}

export interface IRecipientData {
    account_id: number;
    gateway_id: number;
}

export interface IPaymentURLData {
    id: number;
    status: 'pending' | 'success' | 'error';
    amount: IDataAmount;
    confirmation: IConfirmationData;
    createdAt: string;
    recipient: IRecipientData;
    paid: boolean;
    test: boolean;
    metadata: IPaymentMetadata;
    refundable: number;
}

export interface IAddItemAtOrder {
    product_id: number;
    quantity: number;
}