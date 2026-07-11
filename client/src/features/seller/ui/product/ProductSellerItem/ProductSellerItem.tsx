import { Box, Button, Card, Grid, Image, Modal, Spoiler, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { ArrowBendDownLeftIcon, ArrowBendLeftDownIcon } from '@phosphor-icons/react';
import { useNavigate } from 'react-router';
import UpdateProductModal from '../UpdateProductModal/UpdateProductModal';
import { formatDate } from '@/shared/lib/formatDate';
import { formatPrice } from '@/shared/lib/formatPrice';

interface IProductSellerItemProps {
  product_id: number
  title: string
  createdAt: string
  updatedAt: string
  price: number
  image: string
  description: string
}

const ProductSellerItem = ({
  product_id,
  title,
  createdAt,
  updatedAt,
  price,
  image,
  description,
}: IProductSellerItemProps) => {
  const navigate = useNavigate();
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <Card mt="md" padding="sm" withBorder orientation="horizontal">
      <Modal
        opened={opened}
        onClose={close}
        title="Редактирование товара"
        overlayProps={{
          backgroundOpacity: 0.55,
          blur: 3,
        }}
      >
        <UpdateProductModal
          product={{ product_id, title, description, price, image }}
          close={close}
        />
      </Modal>
      <Grid>
        <Grid.Col span={{ base: 12, sm: 3, lg: 3 }}>
          <Card.Section inheritPadding px="xs">
            <Image
              radius="md"
              src={image}
              height={160}
              alt="Norway"
            />
          </Card.Section>
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 9, lg: 9 }}>
          <Card.Section inheritPadding px="xs" withBorder>
            <Text fz="xl">{title}</Text>
            <Grid>
              <Grid.Col span={{ base: 12, sm: 5, lg: 5 }}>
                <Box mt="xs">
                  <Text>{formatDate(createdAt)}</Text>
                  <Text fz="xs" c="dimmed">
                    Добавлен
                  </Text>
                  <Text>{formatDate(updatedAt)}</Text>
                  <Text fz="xs" c="dimmed">
                    Изменён
                  </Text>
                  <Text>{formatPrice(price)}</Text>
                  <Text fz="xs" c="dimmed">
                    Цена
                  </Text>
                  <Spoiler maxHeight={50} showLabel="Расскрыть" hideLabel="Скрыть">
                    <Text size="sm" lh={1.6}>
                      {description}
                    </Text>
                  </Spoiler>
                </Box>
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6, lg: 6 }}>
                <Box mt="sm">
                  <Button
                    onClick={() => open()}
                    variant="outline"
                    m="sm"
                    color="gray"
                    leftSection={<ArrowBendDownLeftIcon />}
                  >
                    Редактировать
                  </Button>
                  {/* <Button variant="outline" m="sm" color="gray" leftSection={<SnowflakeIcon />}>
                    Заморозить
                  </Button> */}
                  <Button
                    onClick={() => navigate(`/product/${product_id}`)}
                    variant="outline"
                    m="sm"
                    color="gray"
                    leftSection={<ArrowBendLeftDownIcon />}
                  >
                    Перейти к товару
                  </Button>
                </Box>
              </Grid.Col>
            </Grid>
          </Card.Section>
        </Grid.Col>
      </Grid>
    </Card>
  );
};

export default ProductSellerItem;
