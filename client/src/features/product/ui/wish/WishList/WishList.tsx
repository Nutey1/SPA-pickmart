import { ActionIcon, Drawer, Stack, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { StarIcon } from '@phosphor-icons/react';
import WishItem from '../WishItem/WishItem';
import LoadingThreeBlock from '@/shared/ui/LoadingLazy/LoadingThreeBlock';
import ErrorBlock from '@/shared/ui/ErrorBlock/ErrorBlock';
import { useWishlistQuery } from '@/entities/product';

const WishList = () => {
  const { data, isLoading, error } = useWishlistQuery();
  const [opened, { toggle, close }] = useDisclosure(false);

  return (
    <>
      <ActionIcon size={42} onClick={toggle}  variant="outline">{<StarIcon size={17} />}</ActionIcon>
      <Drawer
        opened={opened}
        onClose={close}
        position="right"
        size="xs"
        padding="md"
        title="Избранное"
      >
        <Stack gap="sm">
          {isLoading && <LoadingThreeBlock/>}
          {error && <ErrorBlock error={error}/>}
          {data && data.length > 0 ?
            data.map((item) => (
              <>
                <WishItem
                  key={item.id}
                  onClose={close}
                  item_id={item.id}
                  title={item.product.title}
                  product_id={item.product.id}
                />
              </>
            )) :
              <Text>Нету избранных</Text>
            }
        </Stack>
      </Drawer>
    </>
  );
};

export default WishList;
