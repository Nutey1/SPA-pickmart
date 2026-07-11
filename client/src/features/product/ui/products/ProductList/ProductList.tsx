import { Container, Group, SimpleGrid, Pagination } from '@mantine/core';
import ProductItem from '../ProductItem/ProductItem';
import { useSearchParams } from 'react-router';
import { useProductsQuery } from '@/entities/product';
import LoadingThreeBlock from '@/shared/ui/LoadingLazy/LoadingThreeBlock';
import ErrorBlock from '@/shared/ui/ErrorBlock/ErrorBlock';

interface IProductListProps {
  priceStart: number;
  priceEnd: number;
}

const ProductList = ({ priceStart, priceEnd }: IProductListProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;
  const { data, isLoading, error } = useProductsQuery({
    priceStart,
    priceEnd,
    page: String(currentPage),
  });


  const handlePagination = (page: number) => {
    setSearchParams((prev) => {
      prev.set('page', page.toString());
      return prev;
    });
  };

  if (isLoading) return <LoadingThreeBlock/>;
  if (error) return <ErrorBlock error={error}/>;

  return (
    <Container size="xl" py="sm">
      <Group justify="center" align="center">
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3, lg: 4 }} spacing="md" verticalSpacing="lg">
          {data &&
            data.products.map((product) => (
              <ProductItem
                key={product.id}
                id={product.id}
                title={product.title}
                image={product.image}
              />
            ))}
        </SimpleGrid>
        {data && data.totalPages > 1 && (
          <Pagination value={currentPage} onChange={handlePagination} total={data.totalPages} />
        )}
      </Group>
    </Container>
  );
};

export default ProductList;
