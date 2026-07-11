import { useState } from 'react';
import { Button, Stack, TextInput } from '@mantine/core';
import { useBlockUserMutation } from '@/entities/admin';

interface IBlockUserAdminModalProps {
  onClose: () => void;
  user_id: number;

}

const BlockUserAdminModal = ({ onClose, user_id }: IBlockUserAdminModalProps) => {
  const [blockReason, setBlockReason] = useState('');

  const blockProductAdminMutation = useBlockUserMutation();

  const handleBlock = () => {
    blockProductAdminMutation.mutate({ blockReason, user_id });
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

export default BlockUserAdminModal;
