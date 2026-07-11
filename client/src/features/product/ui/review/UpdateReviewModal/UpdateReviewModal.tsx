import { Button, Rating, Stack, TextInput } from '@mantine/core';
import { useState } from 'react';
import { useUpdateReviewMutation } from '@/entities/product/model/hooks/useReviews';

interface IUpdateReviewModalProps {
  onDelete: () => void;
  close: () => void;
  review_id: number;
  textReview: string;
  rating: number;
}

const UpdateReviewModal = ({
  onDelete,
  close,
  review_id,
  textReview,
  rating,
}: IUpdateReviewModalProps) => {
  const [review, setReview] = useState<string>(textReview);
  const [rate, setRate] = useState<number>(rating);
  const updateReviewMutation = useUpdateReviewMutation();

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    await updateReviewMutation.mutate({ id: review_id, data: { review, rate } });
    close();
  };

  return (
    <Stack gap="md">
      <Rating value={rate} fractions={2} onChange={setRate} />
      <TextInput
        label="Отзыв"
        placeholder="Введите отзыв"
        required
        value={review}
        onChange={(e) => setReview(e.target.value)}
      />
      <Button onClick={handleSubmit} variant="outline">
        Отредактировать
      </Button>
      <Button onClick={onDelete} variant="outline">
        Удалить
      </Button>
    </Stack>
  );
};

export default UpdateReviewModal;
