import { useState } from 'react';
import { Button, Stack, TextInput } from '@mantine/core';
import { useBlockProductAdminMutation } from '@/entities/admin/model/hooks/useAdmin';

interface IBlockProductAdminModalProps {
  onClose: () => void;
  product_id: number;
}

const BlockProductAdminModal = ({ onClose, product_id }: IBlockProductAdminModalProps) => {
  const [blockReason, setBlockReason] = useState<string>('');

  const blockProductAdminMutation = useBlockProductAdminMutation();

  const handleBlock = () => {
    blockProductAdminMutation.mutate({ blockReason, product_id });
    onClose();
  };

  return (
    <Stack gap="md">
      <TextInput
        value={blockReason}
        onChange={(e) => setBlockReason(e.target.value)}
        placeholder="Введите причину блокировки"
      />
      <Button onClick={handleBlock} variant="outline">
        Заблокировать
      </Button>
    </Stack>
  );
};

export default BlockProductAdminModal;
