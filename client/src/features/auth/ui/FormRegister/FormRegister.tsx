import { Button, Group, TextInput, Container, Paper, Anchor, PasswordInput } from '@mantine/core';
import { Link } from 'react-router-dom';
import {z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '@/entities/auth';
import { useNotification } from '@/shared/hooks/useNotification';

const schemaFormRegister = z.object({
  email: z.string().email('Некорректный email'),
  password: z.string().min(6, 'Пароль должен содержать минимум 6 символов')
})

type FormSchemaType = z.infer<typeof schemaFormRegister>

const FormRegister = () => {
  const { register,  handleSubmit, formState: { errors }} = useForm<FormSchemaType>({resolver:  zodResolver(schemaFormRegister)})
  const { register: registration } = useAuth();
  const { setNotification } = useNotification()

  const onSubmit = async (data: FormSchemaType) => {
    await registration(data.email, data.password, setNotification);
};

  return (
    <Container size="xs" mt="md">
      <Paper shadow="sm" radius="md" p="md" withBorder>
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextInput label="Ваш email" {...register('email')} error={errors.email?.message} placeholder="Ваш email" withAsterisk mt="md" />
          <PasswordInput 
            mt="md"
            {...register('password')}
            placeholder="Ваш пароль"
            label="Ваш пароль"
            error={errors.password?.message}
          />
          <Group justify="flex-end" mt="md">
            <Anchor component={Link} to="/auth" variant="text">
              Уже есть аккаунт?
            </Anchor>
            <Button  type="submit">
              Зарегистрироваться
            </Button>
          </Group>
        </form>
      </Paper>
    </Container>
  );
};

export default FormRegister;
