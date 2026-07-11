import { Center, Container, Modal, ScrollArea, Text } from '@mantine/core';
import OrderItem from '../OrderItem/OrderItem';
import { useDisclosure } from '@mantine/hooks';
import ProductByOrderModal from '../ProductByOrderModal/ProductByOrderModal';
import { useState } from 'react';
import LoadingThreeBlock from '@/shared/ui/LoadingLazy/LoadingThreeBlock';
import ErrorBlock from '@/shared/ui/ErrorBlock/ErrorBlock';
import { useHistoryOrdersQuery } from '@/entities/profile';

const OrderList = () => {
  const { data, isLoading, error } = useHistoryOrdersQuery();
  const [selectedIdOrder, setSelectedIdOrder] = useState<number | null>(null);
  const [opened, { open, close }] = useDisclosure(false);

  if (isLoading) return <LoadingThreeBlock />;
  if (error) return <ErrorBlock error={error} />;

  const handleModal = (order_id: number) => {
    setSelectedIdOrder(order_id);
    open();
  };

  return (
    <Container>
      <Modal
        opened={opened}
        onClose={close}
        title="Данные заказа"
        overlayProps={{
          backgroundOpacity: 0.55,
          blur: 3,
        }}
      >
        {selectedIdOrder && <ProductByOrderModal order_id={selectedIdOrder} />}
      </Modal>
      <ScrollArea h={1000} scrollbarSize={12}>
        {data && data?.length > 0 ?
          data.map((order) => (
            <OrderItem
              key={order.id}
              handleModal={handleModal}
              order_id={order.id}
              status={order.status}
              codePayment={order.codePayment}
              createdAt={order.createdAt}
              updatedAt={order.updatedAt}
            />
          )) :
          <Center>
            <Text size='xl' mt='25' >У вас нет заказов</Text>
          </Center>
          }
      </ScrollArea>
    </Container>
  );
};

export default OrderList;
