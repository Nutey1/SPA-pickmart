import { Box, Button, Card, Grid, Text } from '@mantine/core';
import { usePaymentMutation } from '@/entities/profile';
import type { IOrderItemData } from '@/entities/profile';

interface IBasketInfoProps {
  items: IOrderItemData[]
}

const BasketInfo = ({ items }: IBasketInfoProps) => {
  const paymentMutation = usePaymentMutation();

  const handlePayment = () => {
    paymentMutation.mutate();
  };

  const { amount, quantity } = items.reduce(
    (acc, item) => {
      return {
        amount: item.quantity * item.product.price + acc.amount,
        quantity: item.quantity + acc.quantity,
      };
    },
    { amount: 0, quantity: 0 }
  );

  return (
    <Card mt="md" padding="sm" withBorder orientation="horizontal">
      <Grid>
        <Grid.Col span={{ base: 12, sm: 3, lg: 3 }}>
          <Box mt="xs">
                <Text>{amount} ₽</Text>
                <Text fz="xs" c="dimmed">
                  Стоимость заказа
                </Text>
                <Text>{quantity}</Text>
                <Text fz="xs" c="dimmed">
                  Товаров в корзине
                </Text>
          </Box>
        </Grid.Col>
        <Grid.Col>
          <Box mt="sm">
            <Button
              loading={paymentMutation.isPending}
              onClick={handlePayment}
              disabled={!items || items?.length === 0}
              variant="outline"
              m="sm"
              color="gray"
            >
              Перейти к оплате
            </Button>
          </Box>
        </Grid.Col>
      </Grid>
    </Card>
  );
};

export default BasketInfo;
