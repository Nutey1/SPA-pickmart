import { Button, Container, Group, Stack, Text, Title } from "@mantine/core";
import { GithubLogoIcon } from "@phosphor-icons/react";
import { useNavigate } from "react-router";

const MainPage = () => {

  const navigate = useNavigate()

  return (
    <Container>
          <Stack mt={25}>
            <Title order={1}>Pickmart - онлайн маркетплей</Title>
            <Text>
              Проект не является сам по себе маркетплейсом, не предоставляющий никаких реальных услуг, всё что создано внутри не предусматривает никаких взаимоотношений между реальными люди, а лишь является
              демонстрационным проектом автора.
            </Text>
            <Group>
              <Button variant="" onClick={() => navigate('/product')}>Перейти к товарам</Button>
              <Button variant="outline" onClick={() => navigate('/register')}>Создать аккаунт</Button>
            </Group>
          </Stack>
          <Stack mt={25}>
            <Title order={1}>Изучите проект внимательно</Title>
            <Text>Для просмотра всего функционала сайта и проекта можно в README.MD файле на GITHUB</Text>
            <Group>
              <Button onClick={() => window.location.href='https://github.com/alexglow2000-design/pickmart'} leftSection={<GithubLogoIcon/>} variant="outline">Перейти к проекту</Button>
            </Group>
          </Stack>
    </Container>
  )
};

export default MainPage;
