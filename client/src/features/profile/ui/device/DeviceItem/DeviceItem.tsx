import { Paper, Text, Group, Stack, ThemeIcon, Divider, Button } from '@mantine/core';
import {
  BrowserIcon,
  CalendarBlankIcon,
  ClockIcon,
  LaptopIcon,
  MapPinIcon,
  TrashIcon,
} from '@phosphor-icons/react';
import { formatDate } from '@/shared/lib/formatDate';

interface IDeviceItemProps {
  id: number
  browser: string
  ip_address: string
  createdAt: string
  expiresAt: string
  onDelete: (id: number) => void
}

const DeviceItem = ({ id, browser, ip_address, createdAt, expiresAt, onDelete }: IDeviceItemProps) => {
  return (
    <Paper shadow="sm" radius="md" p="md" my="5" withBorder>
      <Stack gap="sm">
        <Group justify="space-between">
          <Group gap="xs">
            <ThemeIcon size="md" radius="xl" variant="light" color="blue">
              <LaptopIcon size={16} />
            </ThemeIcon>
            <Text fw={600} size="sm">
              Устройство #{id}
            </Text>
          </Group>
        </Group>

        <Button
          variant="subtle"
          color="red"
          size="compact-sm"
          leftSection={<TrashIcon size={14} />}
          onClick={() => onDelete(id)}
        >
          Удалить
        </Button>

        <Divider />

        <Stack gap="xs">
          <Group gap="xs">
            <BrowserIcon size={14} color="gray" />
            <Text size="sm" c="dimmed">
              Браузер:
            </Text>
            <Text size="sm" fw={500}>
              {browser}
            </Text>
          </Group>

          <Group gap="xs">
            <MapPinIcon size={14} color="gray" />
            <Text size="sm" c="dimmed">
              Адрес:
            </Text>
            <Text size="sm" fw={500}>
              {ip_address}
            </Text>
          </Group>

          <Group gap="xs">
            <CalendarBlankIcon size={14} color="gray" />
            <Text size="sm" c="dimmed">
              Создан:
            </Text>
            <Text size="sm" fw={500}>
              {formatDate(createdAt)}
            </Text>
          </Group>

          <Group gap="xs">
            <ClockIcon size={14} color="gray" />
            <Text size="sm" c="dimmed">
              Истекает:
            </Text>
            <Text size="sm" fw={500}>
              {formatDate(expiresAt)}
            </Text>
          </Group>
        </Stack>
      </Stack>
    </Paper>
  );
};

export default DeviceItem;
