import { $api } from '@/shared/api/axios';
import { $apiAuth } from '@/entities/auth';
import type { IReviewItemData } from '../model/types/types';

const URL_API = import.meta.env.VITE_API_URL;

export const fetchReviews = async (product_id: number): Promise<IReviewItemData[]> => {
    const response = await $api.get(`api/reviews/${product_id}`);
    return response.data;
};

export const createReview = async (
  product_id: number,
  { review, rate }: { review: string, rate: number }
): Promise<IReviewItemData> => {
    const response = await $apiAuth.post(
      `api/reviews/${product_id}`,
      { review, rate }
    );
    return response.data;
};

export const updateReview = async (
  review_id: number,
  { review, rate }: { review: string, rate: number }
): Promise<IReviewItemData> => {
    const response = await $apiAuth.put(
      `${URL_API}api/reviews/${review_id}`,
      { review, rate }
    );
    return response.data;
};

export const deleteReview = async (review_id: number): Promise<IReviewItemData> => {
    const response = await $apiAuth.delete(`${URL_API}api/reviews/${review_id}`, );
    return response.data;
};
