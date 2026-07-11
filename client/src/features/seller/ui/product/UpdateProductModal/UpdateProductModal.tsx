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
import { useMemo, useState } from 'react';
import { z } from 'zod'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useCategoryQuery } from '@/entities/product';
import { useUpdateSellerProductMutation } from '@/entities/seller';
import type { ISelectedCategory } from '@/entities/product';
import type { ICategoryData } from '@/shared/lib/types';

interface IProductUpdateProps {
  product_id: number
  title: string
  description: string
  price: number
  image: string
}

interface IUpdateProductModalProps {
  close: () => void
  product: IProductUpdateProps
}

const schemaFormUpdateProduct = z.object({
  title: z.string().min(6, 'В названии должно быть минимум 6 символов'),
  description: z.string().min(6, 'В описании должно быть минимум 6 символов'),
  price: z.number({message: 'Должно быть числом'}),
  image: z.instanceof(File).optional()
})

type FormSchemaType = z.infer<typeof schemaFormUpdateProduct>

const UpdateProductModal = ({ close, product }: IUpdateProductModalProps) => {

  const { register, handleSubmit, control, watch, formState: { errors } } = useForm<FormSchemaType>(
    {
      resolver: zodResolver(schemaFormUpdateProduct),
      defaultValues: {
        title: product.title,
        description: product.description,
        price: product.price,
      }

    })
  const { data, isLoading, } = useCategoryQuery()
  const updateSellerProductMutation = useUpdateSellerProductMutation();

  const handleUpdate = (formData: FormSchemaType) => {
    updateSellerProductMutation.mutate({
      product_id: product.product_id,
      ...formData
    });
    close();
  };

  const [selectedCategoryValue, setSelectedCategoryValue] = useState<string>('')
  const [readyCategory, setReadyCategory] = useState<ISelectedCategory[]>([]);
  // const [currentImageUrl, setCurrentImageUrl] = useState<string>(product.image);

  const categoryOptions = data?.map((category: ICategoryData) => ({
    id: category.id,
    value: category.id.toString(),
    label: category.title,
  })) || [];

  const selectedImage = watch('image');

  const previewUrl = useMemo(() => {
    if (selectedImage instanceof File) {
      return URL.createObjectURL(selectedImage);
    }

    if (product.image) {
      return `${import.meta.env.VITE_API_URL}/${product.image}`;
    }

    return null;
  }, [selectedImage, product.image]);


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
      <form onSubmit={handleSubmit(handleUpdate)}>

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
        )} />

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

        <Button type="button" onClick={handleSelectCategory} variant="light" fullWidth>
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
        )} />

        {previewUrl && (
          <img
            src={previewUrl}
            alt="preview"
            style={{
              width: 200,
              borderRadius: 8,
            }}
          />
        )}

        <Button type='submit' color="blue" fullWidth>
          Редактировать
        </Button>
      </form>
    </Stack>
  );
};

export default UpdateProductModal;
