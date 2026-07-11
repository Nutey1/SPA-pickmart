import { Box, Card, Grid, Text } from '@mantine/core';
import { useState } from 'react';
import ComboBox from '@/shared/ui/ComboBox/ComboBox';
import { useUpdateSellerStatusOrderMutation } from '@/entities/seller';
import type { IOrderStatusType } from '@/shared/lib/types';

interface IOrderSellerItem { 
  order_item_id: number
  createdAt: string
  title: string,
  status: IOrderStatusType
  quantity: number
  price: number
}

const OrderSellerItem = ({
  order_item_id,
  createdAt,
  title,
  status: initialStatus,
  quantity,
  price,
}: IOrderSellerItem) => {
  const [status, setStatus] = useState<IOrderStatusType>(initialStatus);
  const updateSellerStatusOrderMutation = useUpdateSellerStatusOrderMutation();

  const statuses: IOrderStatusType[] = ['success', 'pending', 'failed', 'delivered', 'transit'];
  const handleStatusChange = (status: IOrderStatusType) => {
    setStatus(status);
    updateSellerStatusOrderMutation.mutate({ order_id: order_item_id, status });
  };

  return (
    <Card mt="md" padding="sm" withBorder orientation="horizontal">
      <Grid>
        {/* <Grid.Col span={{ base: 12, sm: 3, lg: 3 }}>
          <Card.Section inheritPadding px="xs">
            <RingProgress
              roundCaps
              thickness={6}
              size={150}
              sections={[{ value: 100, color: 'green' }]}
              label={
                <div>
                  <Text ta="center" fz="lg">
                    75%
                  </Text>
                  <Text ta="center" fz="xs" c="dimmed">
                    Success
                  </Text>
                </div>
              }
            />
          </Card.Section>
        </Grid.Col> */}
        <Grid.Col span={{ base: 12, sm: 9, lg: 9 }}>
          <Card.Section inheritPadding px="xs" withBorder>
            <Text fw="bold" fs="xl">Заказ на товар №{order_item_id}</Text>
            <Grid>
              <Grid.Col span={{ base: 12, sm: 3, lg: 3 }}>
                <Box mt="xs">
                  <Text>{title}</Text>
                  <Text fz="xs" c="dimmed">
                    Название
                  </Text>
                  <Text>{price}</Text>
                  <Text fz="xs" c="dimmed">
                    Цена
                  </Text>
                </Box>
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 4, lg: 4 }}>
                <Box mt="xs">
                  <Text>Россия, Ростов-на-Дону, ул. Красноармейская д.11</Text>
                  <Text fz="xs" c="dimmed">
                    Адрес
                  </Text>
                  <Text>{createdAt}</Text>
                  <Text fz="xs" c="dimmed">
                    Создан
                  </Text>
                  <Text>{quantity}</Text>
                  <Text fz="xs" c="dimmed">
                    Количество
                  </Text>
                </Box>
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 3, lg: 3 }}>
                <Box mt="xs">
                  <ComboBox
                    values={statuses}
                    value={status}
                    setValue={handleStatusChange}
                    text="Выбрать"
                  />
                </Box>
              </Grid.Col>
            </Grid>
          </Card.Section>
        </Grid.Col>
      </Grid>
    </Card>
  );
};

export default OrderSellerItem;
