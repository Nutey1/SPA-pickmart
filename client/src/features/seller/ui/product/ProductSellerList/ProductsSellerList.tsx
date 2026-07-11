import { Center, Container, ScrollArea, Text } from '@mantine/core';
import ProductSellerItem from '../ProductSellerItem/ProductSellerItem';
import LoadingThreeBlock from '@/shared/ui/LoadingLazy/LoadingThreeBlock';
import ErrorBlock from '@/shared/ui/ErrorBlock/ErrorBlock';
import { useSellerAllProductsQuery } from '@/entities/seller';
const ProductSellerList = () => {
  const { data, isLoading, error } = useSellerAllProductsQuery();

  if (isLoading) return <LoadingThreeBlock />;
  if (error) return <ErrorBlock error={error} />;

  return (
    <Container>
      <ScrollArea h={1000} scrollbarSize={12}>
        {data && data.length > 0 ?
          data.map((product) => (
            <ProductSellerItem
              key={product.id}
              title={product.title}
              description={product.description}
              price={product.price}
              image={product.image}
              createdAt={product.createdAt}
              updatedAt={product.updatedAt}
              product_id={product.id}
            />
          )) :
          <Center>
            <Text size='xl' mt='25' >У вас нет товаров</Text>
          </Center>}
      </ScrollArea>
    </Container>
  );
};

export default ProductSellerList;
