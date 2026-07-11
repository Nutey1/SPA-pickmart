import { Center, Container, Title } from '@mantine/core';
import { useLocation } from 'react-router-dom';
import FormRegister from '@/features/auth/ui/FormRegister/FormRegister';
import FormAuth from '@/features/auth/ui/FormAuth/FormAuth';

const AuthPage = () => {
  const { pathname } = useLocation();

  return (
    <Container size="xl" py="xs">
      <Center p="md">
        <Title>{pathname == '/auth' ? 'Авторизация' : 'Регистрация'}</Title>
      </Center>
      {pathname == '/auth' ? (
        <FormAuth />
      ) : (
        <FormRegister/>
      )}
    </Container>
  );
};

export default AuthPage;
