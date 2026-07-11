import { Box, Button, Group, Paper, Stack, Text, TextInput } from '@mantine/core';
import { PaperPlaneTiltIcon } from '@phosphor-icons/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import MessageList from '../MessageList/MessageList';
import { useAuth } from '@/entities/auth';
import type { IMessageData } from '@/entities/chat';

interface IChatProps {
  chat_id: number | null
  messages: IMessageData[]
  sendMessage: (message: string) => void
}

const Chat = ({ chat_id, messages, sendMessage }: IChatProps) => {
  const { user } = useAuth();
  const [message, setMessage] = useState<string>('');
  const viewportRef = useRef<HTMLDivElement>(null);


  const scrollDown = () => {
    if (!viewportRef.current) return;

    viewportRef.current.scrollTo({
      top: viewportRef.current.scrollHeight,
      behavior: 'auto',
    });
  };

  useEffect(() => {
    if (chat_id == null || chat_id == undefined) return;

    scrollDown();
  }, [messages, chat_id]);

  const handleSend = useCallback(() => {
    sendMessage(message);
    setMessage('');
  }, [message, sendMessage]);

  if (!chat_id && chat_id !== 0) {
    return (
      <Paper flex={1} display="flex" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Stack align="center" gap="md">
          <Text c="dimmed" size="lg">
            Выберите чат для начала общения
          </Text>
        </Stack>
      </Paper>
    );
  }

  return (
    <Paper flex={1} display="flex" style={{ flexDirection: 'column' }}>

      <Box flex={1} style={{ overflow: 'hidden' }}>
        <MessageList messages={messages} user_id={user.id!} />
      </Box>

      <Box p="md">
        <Group align="flex-end">
          <TextInput
            placeholder="Введите сообщение..."
            value={message}
            style={{ flex: 1 }}
            radius="xl"
            onChange={(e) => setMessage(e.target.value)}
          />
          <Button onClick={handleSend} radius="xl" variant="filled" color="blue">
            <PaperPlaneTiltIcon size={18} />
          </Button>
        </Group>
      </Box>
    </Paper>
  );
};

export default Chat;
