import { Button, Divider, Group, Text } from '@mantine/core';
import { ArrowsOutLineHorizontalIcon, TrashIcon } from '@phosphor-icons/react';
import { useNavigate } from 'react-router';
import { useDeleteWishlistMutation } from '@/entities/product';

interface IWishItemProps {
  item_id: number;
  onClose: () => void;
  title: string;
  product_id: number;
}

const WishItem = ({ item_id, onClose, title, product_id }: IWishItemProps) => {
  const deleteWishlistMutation = useDeleteWishlistMutation();
  const navigate = useNavigate();

  const handleNavigate = (id: number) => {
    navigate(`/product/${id}`);
    onClose();
  };

  const handleDeleteWishList = (id: number) => {
    deleteWishlistMutation.mutate({ product_id: id });
  };

  return (
    <>
      <Group justify="space-between" wrap="nowrap">
        <Text style={{ cursor: 'pointer', flex: 1 }} size="sm" lineClamp={2}>
          {title}
        </Text>
        <Group gap="xs" wrap="nowrap">
          <Button onClick={() => handleNavigate(product_id)} variant="outline" size="compact-sm">
            <ArrowsOutLineHorizontalIcon size={15} />
          </Button>
          <Button
            onClick={() => handleDeleteWishList(item_id)}
            variant="subtle"
            size="compact-sm"
            color="red"
          >
            <TrashIcon size={15} />
          </Button>
        </Group>
      </Group>
      <Divider mb="sm" />
    </>
  );
};

export default WishItem;
