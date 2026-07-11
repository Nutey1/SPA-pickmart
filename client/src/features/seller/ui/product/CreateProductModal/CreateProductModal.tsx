import {
  Button,
  FileInput,
  Group,
  NativeSelect,
  NumberInput,
  ScrollArea,
  Stack,
  Textarea,
  TextInput,
} from '@mantine/core';
import { X } from '@phosphor-icons/react';
import { useState } from 'react';
import { z } from 'zod'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCategoryQuery } from '@/entities/product';
import { useCreateSellerProductMutation } from '@/entities/seller';
import type { ISelectedCategory } from '@/entities/product';
import type { ICategoryData } from '@/shared/lib/types';

const schemaFormCreateProduct = z.object({
  title: z.string().min(6, 'В названии должно быть минимум 6 символов'),
  description: z.string().min(6, 'В описании должно быть минимум 6 символов'),
  price: z.number({ message: 'Должно быть числом'}),
  image: z.instanceof(File, { message: 'Нужна картинка товара'})
})

type FormSchemaType = z.infer<typeof schemaFormCreateProduct>

interface ICreateProductModalProps {
  close: () => void;
}

const CreateProductModal = ({ close }: ICreateProductModalProps) => {

  const { register, handleSubmit, control, formState: { errors } } = useForm<FormSchemaType>({ resolver: zodResolver(schemaFormCreateProduct) })
  const { data, isLoading, } = useCategoryQuery()

  const [selectedCategoryValue, setSelectedCategoryValue] = useState<string>('')
  const [readyCategory, setReadyCategory] = useState<ISelectedCategory[]>([]);

  const categoryOptions = data?.map((category: ICategoryData) => ({
    id: category.id,
    value: category.id.toString(),
    label: category.title,
  })) || [];

  const createPorductMutation = useCreateSellerProductMutation();

  const handleCreateProduct = (data: FormSchemaType) => {
    createPorductMutation.mutate(data);
    close();
  };

  const handleSelectCategory = () => {
    if (!selectedCategoryValue) return;
    const selectedCategory = categoryOptions.find((c) => c.value === selectedCategoryValue)
    if (selectedCategory && !readyCategory.some((c) => c.id === selectedCategory.id)) {
      setReadyCategory([...readyCategory, {
        id: selectedCategory.id, label: selectedCategory.label, value: selectedCategory.value
      }])
      setSelectedCategoryValue('')
    }
  };

  const handleDeleteCategory = (category: ISelectedCategory) => {
    setReadyCategory(readyCategory.filter((c) => c.id !== category.id));
  };

  return (
    <Stack gap="md">
      <form onSubmit={handleSubmit(handleCreateProduct)}>

        <TextInput
          label="Название товара"
          placeholder="Введите название"
          required
          {...register('title')}
          error={errors.title?.message}
        />

        <Textarea
          label="Описание товара"
          placeholder="Введите описание"
          minRows={3}
          {...register('description')}
          error={errors.description?.message}
        />


        <Controller name='price' control={control} render={({ field }) => (
          <NumberInput
            label="Цена товара"
            placeholder="0.00"
            min={0}
            step={0.5}
            value={field.value}
            onChange={(value) => field.onChange(Number(value) || 0)}
            error={errors.price?.message}
          />
        )}  
        />

      {isLoading ?
        <NativeSelect
          disabled
          label="Выберите категорию"
        />
        : <NativeSelect
          label="Выберите категорию"
          data={categoryOptions}
          value={selectedCategoryValue || ''}
          onChange={(e) => setSelectedCategoryValue(e.target.value)}
        />
      }

      <Button type='button' onClick={handleSelectCategory} variant="light" fullWidth>
        Добавить категорию
      </Button>

      {readyCategory.length > 0 && (
        <ScrollArea w="100%" offsetScrollbars>
          <Group gap="xs" wrap="nowrap">
            {readyCategory.map((c) => (
              <Button
                type='button'
                key={c.id}
                variant="outline"
                color="gray"
                size="compact-sm"
                rightSection={<X size={14} />}
                onClick={() => handleDeleteCategory(c)}
              >
                {c.label}
              </Button>
            ))}
          </Group>
        </ScrollArea>
      )}

      <Controller name='image' control={control} render={({ field }) => (
      <FileInput
        label="Картинка товара"
        placeholder="Выберите файл"
        accept="image/png,image/jpeg,image/webp"
        clearable
        value={field.value}
        onChange={field.onChange}
        error={errors.image?.message}
      />
      )}
      />

      <Button type='submit' color="blue" fullWidth>
        Добавить
      </Button>
    </form>
    </Stack >
  );
};

export default CreateProductModal;
