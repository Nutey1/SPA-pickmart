import type { IOrderStatusType } from "@/shared/lib/types"

export interface IDataOrderBySeller {
    createdAt: string
    item_status: IOrderStatusType
    order_id: number
    order_item_id: number
    order_status: IOrderStatusType
    price: number
    quantity: number
    title: string
  }
  