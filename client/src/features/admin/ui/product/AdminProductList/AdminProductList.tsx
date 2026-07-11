import { Modal, Paper } from '@mantine/core';
import AdminProductItem from '../AdminProductItem/AdminProductItem';
import { useDisclosure } from '@mantine/hooks';
import { useProductsAdminQuery } from '@/entities/admin';
import { useState } from 'react';
import LoadingThreeBlock from '@/shared/ui/LoadingLazy/LoadingThreeBlock';
import ErrorBlock from '@/shared/ui/ErrorBlock/ErrorBlock';
import BlockProductAdminModal from '../BlockProductAdminModal/BlockProductAdminModal';

const AdminProductList = () => {
  const filter = { priceStart: 0, priceEnd: 1000000, page: '1' };

  const { data, isLoading, error } = useProductsAdminQuery(filter);
  const [opened, { open, close }] = useDisclosure(false);
  const [productId, setProductId] = useState<number | null>(null);

  if (isLoading) return <LoadingThreeBlock/>;
  if (error) return <ErrorBlock error={error}/>;

  const handleModal = (product_id: number) => {
    setProductId(product_id);
    open();
  };

  const handleCloseModal = () => {
    setProductId(null);
    close();
  };

  return (
    <>
      <Modal
        opened={opened}
        onClose={handleCloseModal}
        title="Данные заказа"
        overlayProps={{
          backgroundOpacity: 0.55,
          blur: 3,
        }}
      >
        {productId && <BlockProductAdminModal product_id={productId} onClose={handleCloseModal} />}
      </Modal>
      <Paper mt={5} shadow="sm" radius="md" p="md" withBorder>
        {data && data.products &&
          data.products.map((product) => (
            <AdminProductItem
              key={product.id}
              onOpen={handleModal}
              id={product.id}
              title={product.title}
              description={product.description}
              status={product.status}
              blockReason={product.blockReason}
            />
          ))}
      </Paper>
    </>
  );
};

export default AdminProductList;
