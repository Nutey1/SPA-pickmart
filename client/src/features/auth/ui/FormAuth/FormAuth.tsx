import { Button, Group, TextInput, Container, Paper, Anchor, PasswordInput } from '@mantine/core';
import { Link, useNavigate } from 'react-router-dom';
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNotification } from '@/shared/hooks/useNotification';
import { useAuth } from '@/entities/auth';


const schemaFormAuth = z.object({
  email: z.string().email('Некорректный email'),
  password: z.string().min(6, 'Пароль должен содержать минимум 6 символов')
})

type FormSchemaType = z.infer<typeof schemaFormAuth>

const FormAuth = () => {

  const { register,  handleSubmit, formState: { errors }} = useForm<FormSchemaType>({resolver:  zodResolver(schemaFormAuth)})
  const { login, getUser } = useAuth();
  const { setNotification } = useNotification()
  const navigate = useNavigate()

  const onSubmit = async (data: FormSchemaType) => {
      await login(data.email, data.password, setNotification);
      const user  = getUser()
      if(user.isAuth) navigate('/product')
  };

  return (
    <Container size="xs" mt="md">
      <Paper shadow="sm" radius="md" p="md" withBorder>
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextInput
            label="Ваш email"
            {...register('email')}
            placeholder="Ваш email"
            withAsterisk
            mt="md"
            error={errors.email?.message}
          />
          <PasswordInput
            mt="md"
            {...register('password')}
            placeholder="Ваш пароль"
            label="Ваш пароль"
            error={errors.password?.message}
          />
          <Group justify="flex-end" mt="md">
            <Anchor component={Link} to="/register" variant="text">
              Нет аккаунта?
            </Anchor>
            <Button type="submit">Авторизироваться</Button>
          </Group>
        </form>
      </Paper>
    </Container>
  );
};

export default FormAuth;
