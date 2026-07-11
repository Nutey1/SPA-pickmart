import { Box, Button, Card, Grid, Text } from '@mantine/core';
import type { IOrderStatusType } from '@/shared/lib/types';

interface IOrderItemProps {
  handleModal: (order_id: number) => void
  order_id: number
  status: IOrderStatusType
  codePayment: string
  createdAt: string
  updatedAt: string
}

const OrderItem = ({ handleModal, order_id, status, codePayment, createdAt, updatedAt }: IOrderItemProps) => {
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
                    {status}
                  </Text>
                </div>
              }
            />
          </Card.Section>
        </Grid.Col> */}
        <Grid.Col span={{ base: 12, sm: 9, lg: 9 }}>
          <Card.Section inheritPadding px="xs" withBorder>
            <Text fw='bolder' fs="xl">Заказ №{order_id}</Text>
            <Grid>
              <Grid.Col span={{ base: 12, sm: 4, lg: 4 }}>
                <Box mt="xs">
                  <Text>{createdAt}</Text>
                  <Text fz="xs" c="dimmed">
                    Создан
                  </Text>
                </Box>
                <Box mt="xs">
                  <Text>{updatedAt}</Text>
                  <Text fz="xs" c="dimmed">
                    Изменён
                  </Text>
                </Box>
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 5, lg: 5 }}>
                <Box mt="xs">
                  {/* <Text>Россия, Ростов-на-Дону, ул. Красноармейская д.11</Text>
                                    <Text fz="xs" c="dimmed">
                                                Адрес
                                    </Text> */}
                  <Text>{codePayment}</Text>
                  <Text fz="xs" c="dimmed">
                    Платёжный код
                  </Text>
                </Box>
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 2, lg: 2 }}>
                <Box mt="xs">
                  <Button onClick={() => handleModal(order_id)} variant="outline" color="gray">
                    Посмотреть товары
                  </Button>
                </Box>
              </Grid.Col>
            </Grid>
          </Card.Section>
        </Grid.Col>
      </Grid>
    </Card>
  );
};

export default OrderItem;
