import { Center, Container, ScrollArea, Text } from '@mantine/core';
import OrderSellerItem from '@/features/seller/ui/order/OrderSellerItem/OrderSellerItem';
import LoadingThreeBlock from '@/shared/ui/LoadingLazy/LoadingThreeBlock';
import { useSellerAllOrdersQuery } from '@/entities/seller';
import ErrorBlock from '@/shared/ui/ErrorBlock/ErrorBlock';

const OrderSellerList = () => {
  const { data, isLoading, error } = useSellerAllOrdersQuery();

  if (isLoading) return <LoadingThreeBlock />;
  if (error) return <ErrorBlock error={error} />;

  return (
    <Container>
      <ScrollArea h={1000} scrollbarSize={12}>
        {data && data.length > 0 ? data.map((item) => (
          <OrderSellerItem
            key={item.order_item_id}
            order_item_id={item.order_item_id}
            title={item.title}
            quantity={item.quantity}
            price={item.price}
            status={item.item_status}
            createdAt={item.createdAt}
          />
        )) :
          <Center>
            <Text size='xl' mt='25' >У вас нет заказов</Text>
          </Center>}
      </ScrollArea>
    </Container>
  );
};

export default OrderSellerList;
