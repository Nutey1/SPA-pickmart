import { Group, Button, Card, Text, Image, Rating } from '@mantine/core';
import { useNavigate } from 'react-router-dom';

interface IProductItemProps {
  id: number;
  title: string;
  image: string;
}

const ProductItem = ({ id, title, image }: IProductItemProps) => {
  const navigate = useNavigate();

  return (
    <Card shadow="sm" padding="lg" withBorder>
      <Card.Section>
        <Image src={image} height={160} alt="Norway" />
      </Card.Section>

      <Group justify="space-between" mt="md" mb="xs">
        <Text fw={500}>{title}</Text>
      </Group>

      <Button color="blue" fullWidth mt="md" onClick={() => navigate(`/product/${id}`)}>
        На страницу товара
      </Button>
    </Card>
  );
};

export default ProductItem;
