import { Button, Divider, Group, Stack, Text } from '@mantine/core';
import { SnowflakeIcon, TrashIcon } from '@phosphor-icons/react';
import ComboBox from '@/shared/ui/ComboBox/ComboBox';
import { useState } from 'react';

interface IUserItemProps {
  id: number;
  email: string;
  role: 'ADMIN' | 'SELLER' | 'USER';
  status: string;
  createdAt: string;
  blockReason: string | null;
}

const UserItem = ({
  id,
  email,
  role: initRole,
}: IUserItemProps) => {
  const [role, setRole] = useState<string>(initRole);
  const roles = ['ADMIN', 'SELLER', 'USER'];

  return (
    <Stack gap="xs">
      <Group justify="space-between" wrap="nowrap">
        <Text size="sm" fw={500}>
          № {id} | {email}
        </Text>

        <Group gap="xs" wrap="nowrap">
          <ComboBox values={roles} value={role} setValue={setRole} text="Изменить роль" />

          <Button
            variant="outline"
            color="red"
            leftSection={<TrashIcon size={15} />}
            size="compact-sm"
          />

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

export default UserItem;