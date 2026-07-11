import { Container, Grid } from '@mantine/core';
import { useState } from 'react';
import Filter from '@/features/product/ui/products/Filter/Filter';
import ProductList from '@/features/product/ui/products/ProductList/ProductList';
import type { IFilter } from '@/shared/lib/types';

const ProductsPage = () => {
  const [filters, setFilters] = useState<IFilter>({
    priceStart: 0,
    priceEnd: 100000,
    // category: null,
  });

  const filterChange = (newFilters: IFilter) => {
    setFilters({
      priceStart: newFilters.priceStart,
      priceEnd: newFilters.priceEnd,
      category: newFilters.category,
    });
  };

  return (
    <Container size="xl" py="md">
      <Grid>
        <Grid.Col span={{ base: 12, sm: 3, lg: 3 }}>
          <Filter onFilterChange={filterChange} />
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 9, lg: 9 }}>
          <ProductList priceStart={filters.priceStart} priceEnd={filters.priceEnd} />
        </Grid.Col>
      </Grid>
    </Container>
  );
};

export default ProductsPage;
