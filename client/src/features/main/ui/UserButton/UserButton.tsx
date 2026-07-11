import { Group, Text, UnstyledButton } from '@mantine/core';
import { CaretRightIcon } from '@phosphor-icons/react';

interface IUserButtonProps extends React.ComponentProps<'button'> {
  name: string;
  email: string;
}

const UserButton = ({  name, email, ...others }: IUserButtonProps) => {
  return (
    <UnstyledButton
      style={{
        padding: 'var(--mantine-spacing-md)',
        color: 'var(--mantine-color-text)',
        borderRadius: 'var(--mantine-radius-sm)',
      }}
      {...others}
    >
      <Group>

        <div style={{ flex: 1 }}>

          <Text c="dimmed" size="xs">
            {email}
          </Text>
        </div>

        <CaretRightIcon size={16} />
      </Group>
    </UnstyledButton>
  );
};

export default UserButton;
