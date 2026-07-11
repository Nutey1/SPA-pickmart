import { Button, Grid, Paper, Stack, Text } from "@mantine/core"
import { useAuth } from "@/entities/auth/model/hooks/useAuth"
import { StorefrontIcon, TrashIcon } from "@phosphor-icons/react"

const Settings = () => {

    const { user, setSeller } = useAuth()
    return (
        <Grid mt='15'>
            <Grid.Col span={{ base: 12, sm: 7, lg: 7 }}>
                <Paper shadow="sm" radius="md" p="md" withBorder>
                    <Stack>
                        <Text size='lg' fw='bold'>Почта: <span style={{ fontWeight: '400' }}>{user.email}</span></Text>
                        <Text size='lg' fw='bold'>Статус: <span style={{ fontWeight: '400' }}>{user.role}</span></Text>
                    </Stack>
                </Paper>
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 5, lg: 5 }}>
                <Stack>
                    {user.role == 'USER' && <Button mt='5' leftSection={<StorefrontIcon size={17} />} variant='outline' onClick={() => setSeller()}>Стать продавцом</Button>}
                    {user.role && <Button disabled mt='5' leftSection={<TrashIcon size={17} />} onClick={() => setSeller()}>Удалить аккаунт</Button>}
                </Stack>
            </Grid.Col>
        </Grid>
    )
}

export default Settings