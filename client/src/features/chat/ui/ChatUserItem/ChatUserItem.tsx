import { Box, Group, Text } from "@mantine/core"

interface IChatUserItemProps {
    onChangeChat: (chat_id: number) => void
    email: string
    chat_id: number
    active: boolean
}

const ChatUserItem = ({ onChangeChat, email, chat_id, active }: IChatUserItemProps) => {
    return (
        <Box
            onClick={() => onChangeChat(chat_id)}
            p="sm"
            bg={active ? 'gray' : ''}
            style={{ cursor: 'pointer' }}
        >
            <Group wrap="nowrap">
                <Box style={{ flex: 1 }}>
                    <Text size="sm" fw={active ? 600 : 400}>
                        {email}
                    </Text>
                </Box>
            </Group>
        </Box>
    )
}

export default ChatUserItem