import {
  Box,
  Button,
  Card,
  Grid,
  Image,
  Text,
} from '@mantine/core';
import { ArrowBendDownLeftIcon, ArrowBendLeftDownIcon } from '@phosphor-icons/react';
import { useNavigate } from 'react-router';
import { useDeleteOrderMutation } from '@/entities/profile';

interface IBasketItemProps {
  item_id: number;
  product_id: number;
  title: string;
  image: string;
  quantity: number;
  price: number;
}

const BasketItem = ({ item_id, product_id, title, image, price }: IBasketItemProps) => {
  const deleteOrderMutation = useDeleteOrderMutation();
  const navigate = useNavigate();
  const handleDelete = () => {
    deleteOrderMutation.mutate({ id: item_id });
  };

  return (
    <Card mt="md" padding="sm" withBorder orientation="horizontal">
      <Grid>
        <Grid.Col span={{ base: 12, sm: 3, lg: 3 }}>
          <Card.Section inheritPadding px="xs">
            <Image
              radius="md"
              src={image}
              height={160}
              alt={title}
            />
          </Card.Section>
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 9, lg: 9 }}>
          <Card.Section inheritPadding px="xs" withBorder>
            <Text fz="xl">{title}</Text>
            <Grid>
              <Grid.Col span={{ base: 12, sm: 4, lg: 4 }}>
                <Box mt="xs">
                  <Text>2026-03-15 18:22:42</Text>
                  <Text fz="xs" c="dimmed">
                    Добавлен
                  </Text>
                  <Text>{price}</Text>
                  <Text fz="xs" c="dimmed">
                    Цена
                  </Text>
                </Box>
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 5, lg: 5 }}>
                <Box mt="sm">
                  <Button
                    onClick={handleDelete}
                    variant="outline"
                    m="sm"
                    color="gray"
                    leftSection={<ArrowBendDownLeftIcon />}
                  >
                    Убрать из корзины
                  </Button>
                  <Button
                    onClick={() => navigate(`/product/${product_id}`)}
                    variant="outline"
                    m="sm"
                    color="gray"
                    leftSection={<ArrowBendLeftDownIcon />}
                  >
                    Перейти к товару
                  </Button>
                </Box>
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 2, lg: 2 }}>
                {/* <Box mt="sm">
                  <NumberInput
                    label="Изменить кол-во"
                    placeholder="Click the buttons"
                    handlersRef={handlersRef}
                    step={1}
                    defaultValue={quantity}
                  />
                </Box> */}
              </Grid.Col>
            </Grid>
          </Card.Section>
        </Grid.Col>
      </Grid>
    </Card>
  );
};

export default BasketItem;
