import { Button, Divider, Group, Stack, Text } from '@mantine/core';
import { LockIcon, LockOpenIcon, SnowflakeIcon } from '@phosphor-icons/react';
import { useUnblockProductAdminMutation } from '@/entities/admin';

interface IAdminProductItemProps {
  id: number;
  onOpen: (id: number) => void;
  title: string;
  description: string;
  status: string;
  blockReason: string | null;
}

const AdminProductItem = ({
  id,
  onOpen,
  title,
  description,
  status,
}: IAdminProductItemProps) => {
  const unBlockProductAdminMutation = useUnblockProductAdminMutation();

  const handleUnblock = () => {
    unBlockProductAdminMutation.mutate({ product_id: id });
  };

  return (
    <Stack gap="xs">
      <Group justify="space-between" wrap="nowrap">
        <Text size="sm" fw={500}>
          № {id} | {title} | {description}
        </Text>

        <Group gap="xs" wrap="nowrap">
          {status == 'active' ? (
            <Button
              variant="outline"
              color="red"
              leftSection={<LockIcon size={15} />}
              onClick={() => onOpen(id)}
              size="compact-sm"
            />
          ) : (
            <Button
              variant="outline"
              color="white"
              leftSection={<LockOpenIcon size={15} />}
              onClick={handleUnblock}
              size="compact-sm"
            />
          )}

          <Button
            variant="outline"
            color="blue"
            leftSection={<SnowflakeIcon size={15} />}
            size="compact-sm"
          />
        </Group>
      </Group>

      <Divider my="xs" />
    </Stack>
  );
};

export default AdminProductItem;
