import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useNotification } from "@/shared/hooks/useNotification"
import { createCategory, deleteCategory, getCategory } from "@/entities/product/api/category"
import type { ICreateCategoryAttribute } from "../types/types"

export const useCategoryQuery = () => {
    return useQuery({
        queryKey: ['category'],
        queryFn: async () => await getCategory() 
    })
}

export const useCategoryCreateMutation = () => {
    const client = useQueryClient();
    const { setNotification } = useNotification();
    return useMutation({
      mutationFn: async ({ title, description }: ICreateCategoryAttribute) => await createCategory({ title, description}),
      onSuccess: () => {
        client.invalidateQueries({ queryKey: ['category', 'category', 'products'] });
      },
      onError: (e) => setNotification(`Ошибка создания категории. ${e.message}`, 'error'),
    });
}

export const useCategoryDeleteMutation = () => {
    const client = useQueryClient();
    const { setNotification } = useNotification();
    return useMutation({
      mutationFn: async ({category_id}: { category_id : number}) => await deleteCategory(category_id),
      onSuccess: () => {
        client.invalidateQueries({ queryKey: ['category', 'category', 'products'] });
      },
      onError: (e) => setNotification(`Ошибка удаления категории. ${e.message}`, 'error'),
    });
}