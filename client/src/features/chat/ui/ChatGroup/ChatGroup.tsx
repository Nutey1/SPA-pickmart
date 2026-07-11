import { Flex, Paper } from '@mantine/core';
import type React from 'react';

interface IChatGroupProps {
  children: React.ReactNode;
}

const ChatGroup = ({ children }: IChatGroupProps) => {
  return (
    <Paper mt={15} withBorder h={500} shadow="sm">
      <Flex h="100%">{children}</Flex>
    </Paper>
  );
};

export default ChatGroup;
