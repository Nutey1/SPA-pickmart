
import { Text } from '@mantine/core';
import ErrorBlock from '@/shared/ui/ErrorBlock/ErrorBlock';
import LoadingThreeBlock from '@/shared/ui/LoadingLazy/LoadingThreeBlock';
import { useOrderQuery } from '@/entities/profile';
import BasketInfo from '@/features/profile/ui/basket/BasketInfo/BasketInfo';
import BasketList from '@/features/profile/ui/basket/BasketList/BasketList';

const BasketPage = () => {

  const { data, isLoading, error } = useOrderQuery();

  if (isLoading) return <LoadingThreeBlock/>;
  if (error) return <ErrorBlock error={error}/>;

  if(!data) return <Text size='xl'>Ваша корзина пуста</Text>

  return (
    <>
      <BasketInfo items={data.items} />
      <BasketList items={data.items} />
    </>
  );
};

export default BasketPage;
