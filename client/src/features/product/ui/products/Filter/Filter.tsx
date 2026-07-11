import {
  Container,
  Group,
  RangeSlider,
  Select,
  Text,
  Title,
  Paper,
  Stack,
  Button,
} from '@mantine/core';
import { useState } from 'react';
import { useCategoryQuery } from '@/entities/product';
import { formatPrice } from '@/shared/lib/formatPrice';
import type { IFilter } from '@/shared/lib/types';

interface IFilterProps {
  onFilterChange: (data: IFilter) => void
}

const Filter = ({ onFilterChange }: IFilterProps) => {

  const { data } = useCategoryQuery()

  const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
  const [category, setCategory] = useState<string | null>(null);


  const formattedData = data?.map((item) => ({
    value: item.title,
    label: item.title,
  }));

  const handleApplyFilters = () => {
    if (onFilterChange) {
      onFilterChange({
        priceStart: priceRange[0],
        priceEnd: priceRange[1]
        // category,
      });
    }
  };

  const handleReset = () => {
    setPriceRange([0, 100000]);
    setCategory(null);
    if (onFilterChange) {
      onFilterChange({
        priceStart: 0,
        priceEnd: 1000000,
        // category: null,
      });
    }
  };

  return (
    <Container size="lg" py="md">
      <Paper shadow="xs" p="md" withBorder>
        <Stack gap="md">
          <Title order={3} style={{ textDecoration: 'none', color: 'inherit' }}>
            Фильтр
          </Title>

          {data && <Select
            label="Категория"
            placeholder="Выберите категорию"
            data={formattedData}
            value={category}
            onChange={setCategory}
            clearable
          />}
          

          <div>
            <Text size="sm" fw={500} mb="xs">
              Ценовой диапазон
            </Text>
            <Text size="sm" c="dimmed" mb="md">
              от {formatPrice(priceRange[0])} ₽ до {formatPrice(priceRange[1])} ₽
            </Text>
            <RangeSlider
              min={0}
              max={100000}
              step={1000}
              value={priceRange}
              onChange={setPriceRange}
              marks={[
                { value: 0, label: '0₽' },
                { value: 50000, label: '50K₽' },
                { value: 100000, label: '100K₽' },
              ]}
              label={formatPrice}
            />
          </div>

          <Group justify="space-between">
            <Button variant="subtle" onClick={handleReset}>
              Сбросить
            </Button>
            <Button onClick={handleApplyFilters}>Применить</Button>
          </Group>
        </Stack>
      </Paper>
    </Container>
  );
};

export default Filter;
