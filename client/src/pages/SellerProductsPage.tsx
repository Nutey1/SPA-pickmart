import { useDisclosure } from '@mantine/hooks';
import { Button, Modal } from '@mantine/core';
import CreateProductModal from '@/features/seller/ui/product/CreateProductModal/CreateProductModal';
import ProductSellerList from '@/features/seller/ui/product/ProductSellerList/ProductsSellerList';

const SellerProductsPage = () => {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <Modal
        opened={opened}
        onClose={close}
        title="Добавить товар"
        overlayProps={{
          backgroundOpacity: 0.55,
          blur: 3,
        }}
      >
        <CreateProductModal close={close} />
      </Modal>
      <Button fullWidth my={15} onClick={open}>
        Добавить товар
      </Button>
      <ProductSellerList />
    </>
  );
};

export default SellerProductsPage;
