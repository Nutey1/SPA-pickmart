import { Button, Paper, Rating, Stack, Text, TextInput } from '@mantine/core';
import React from 'react';
import { z } from 'zod'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCreateReviewMutation } from '@/entities/product';


interface IFormReviewProps {
  pageNumber: number
}


const schemaFormReview = z.object({
  review: z.string().min(1, 'Отзыв должен содержать информацию'),
  rate: z.number().max(5, 'Максимальный рейтинг 5').min(1, 'Минимальный рейтинг 1')
})

type FormSchemaType = z.infer<typeof schemaFormReview>

const FormReview = ({ pageNumber }: IFormReviewProps) => {

   const { register,  handleSubmit, formState: { errors }, control} = useForm<FormSchemaType>({
    resolver:  zodResolver(schemaFormReview),
    defaultValues: {
      review: '',
      rate: 5
    }
  
  })
  const createReviewMutation = useCreateReviewMutation();

  const onSubmit = async (data: FormSchemaType) => {
    await createReviewMutation.mutate({ id: pageNumber, data: { review: data.review, rate: data.rate } });
  };

  return (
    <Paper shadow="sm" radius="md" p="md" withBorder>
      <form onSubmit={handleSubmit(onSubmit)}>
      <Stack gap="md">
        <Text fw={600}>Оставить отзыв</Text>

        <Controller name='rate' control={control} render={({field}) => (
         <Rating fractions={2} onChange={field.onChange} />
        )}
        
        />
       
        {errors.rate && <Text c='red' size='sm'>{errors.rate.message}</Text>}

        <TextInput
          {...register('review')}
          error={errors.review?.message}
          radius="md"
          placeholder="Напишите ваш отзыв здесь..."
        />

        <Button
          type='submit'
          variant="filled"
          fullWidth={window.innerWidth < 768}
          style={{ alignSelf: window.innerWidth >= 768 ? 'flex-start' : 'stretch' }}
        >
          Отправить отзыв
        </Button>
      </Stack>
      </form>
    </Paper>
  );
};

export default FormReview;
