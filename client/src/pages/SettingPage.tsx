import { Center, Container, Text } from '@mantine/core';
import Settings from '@/features/profile/ui/settings/Settings/Settings';

const SettingPage = () => {

  return (
    <Container size="xl" py="xs">
      <Center>
        <Text size='xl' mt='25' fw='bold'>Профиль</Text>
      </Center>
      <Settings/>

    </Container>
  )
};

export default SettingPage;
