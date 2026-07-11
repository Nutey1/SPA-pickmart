import { Group, Stack, Text, Image, Badge, Divider, Paper, Flex } from '@mantine/core';
import LoadingThreeBlock from '@/shared/ui/LoadingLazy/LoadingThreeBlock';
import ErrorBlock from '@/shared/ui/ErrorBlock/ErrorBlock';
import { useCurrentOrderQuery } from '@/entities/profile';

interface IProductByOrderModalProps {
  order_id: number
}

const ProductByOrderModal = ({ order_id }: IProductByOrderModalProps) => {
  const { data, isLoading, error } = useCurrentOrderQuery(order_id);

  if (isLoading) return <LoadingThreeBlock/>;
  if (error) return <ErrorBlock error={error}/>;

  console.log(data)

  return (
    <>
      {data && data.items && (
        <Stack gap="md">
          <Paper p="sm" radius="md" withBorder>
            <Flex justify="space-between" align="center">
              <Text fw={600} size="sm" c="dimmed">
                Номер заказа:
              </Text>
              <Text fw={700} size="sm">
                #{order_id}
              </Text>
            </Flex>
            <Flex justify="space-between" align="center" mt="xs">
              <Text fw={600} size="sm" c="dimmed">
                Статус:
              </Text>
              <Badge color="green" variant="light">
                {data.order.status}
              </Badge>
            </Flex>
          </Paper>

          <Divider />

          <Paper p="md" radius="md" withBorder>
            <Group justify="space-between">
              <Text fw={700} size="lg">
                Общая сумма:
              </Text>
              <Text fw={800} size="xl">
                {data.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)} ₽
              </Text>
            </Group>
          </Paper>

          <Divider label="Товары в заказе" labelPosition="center" />

          <Stack gap="md">
            {data.items.map((item) => (
              <Paper key={item.id} p="md" radius="md" withBorder>
                <Group wrap="nowrap" align="flex-start">
                  {item.product.image && (
                    <Image
                      src={item.product.image}
                      alt={item.product.title}
                      radius="md"
                      fit="cover"
                    />
                  )}

                  <Stack gap="xs" style={{ flex: 1 }}>
                    <Text fw={700} size="md" lineClamp={2}>
                      {item.product.title}
                    </Text>

                    <Group justify="space-between" align="flex-end">
                      <Stack gap={4}>
                        <Text size="xs" c="dimmed">
                          Статус:
                        </Text>
                        <Text fw={700} c="blue.7">
                          {item.status}
                        </Text>
                      </Stack>
                      <Stack gap={4}>
                        <Text size="xs" c="dimmed">
                          Цена за единицу:
                        </Text>
                        <Text fw={700} c="blue.7">
                          {item.product.price} ₽
                        </Text>
                      </Stack>

                      <Stack gap={4} align="flex-end">
                        <Text size="xs" c="dimmed">
                          Количество:
                        </Text>
                        <Badge size="lg" variant="filled" color="gray.7">
                          {item.quantity} шт.
                        </Badge>
                      </Stack>
                    </Group>

                    <Divider />

                    <Group justify="space-between">
                      <Text size="sm" fw={600} c="dimmed">
                        Итого:
                      </Text>
                      <Text fw={800} size="lg" c="blue.8">
                        {item.product.price * item.quantity} ₽
                      </Text>
                    </Group>
                  </Stack>
                </Group>
              </Paper>
            ))}
          </Stack>

          
        </Stack>
      )}
    </>
  );
};

export default ProductByOrderModal;
