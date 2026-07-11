import { Center, Container, ScrollArea, Text } from '@mantine/core';
import BasketItem from '../BasketItem/BasketItem';
import { IOrderItemData } from '@/entities/profile/model/types/types';

interface IBasketListProps {
  items: IOrderItemData[]
}

const BasketList = ({items}: IBasketListProps ) => {

  return (
    <Container>
      <ScrollArea h={1000} scrollbarSize={12}>
        {items.length > 0 ?
          items.map((item) => (
            <BasketItem
              key={item.id}
              item_id={item.id}
              product_id={item.product_id}
              image={item.product.image}
              title={item.product.title}
              quantity={item.quantity}
              price={item.product.price}
            />
          )) : 
          <Center>
            <Text size='xl' mt='25' fw='bold'>Корзина пустая</Text>
          </Center>}
      </ScrollArea>
    </Container>
  );
};

export default BasketList;
