import { Box, Paper, Text } from '@mantine/core';
import { memo, type ReactNode } from 'react';

interface MessageBubbleProps {
  children: ReactNode;
  isOwn: boolean;
}

const MessageItem = memo(({ children, isOwn }: MessageBubbleProps) => {
  return (
    <Box display="flex" style={{ justifyContent: isOwn ? 'flex-end' : 'flex-start' }}>
      <Paper
        style={{ overflowWrap: 'anywhere' }}
        p="sm"
        radius="lg"
        bg={isOwn ? 'gray' : 'blue'}
        maw="70%"
        withBorder
      >
        <Text mah="70%" size="sm">
          {children}
        </Text>
      </Paper>
    </Box>
  );
});

export default MessageItem;
