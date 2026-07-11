import { $api } from "@/shared/api/axios"
import { $apiAuth } from "./axios"

export const acceptEmail = async (token: string) => {
  const response = await $api.post(`api/user/register/${token}`)
  return response.data
}

export const setSeller = async () => {
  const response = await $apiAuth.post(`api/user/set-seller`, { withCredentials: true })
  return response.data
}
