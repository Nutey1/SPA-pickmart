import { Container, Grid, Text } from "@mantine/core";
import { Link } from "react-router-dom";

interface IErrorBlockProps {
  error?: Error
}

const ErrorBlock = ({ error }: IErrorBlockProps) => {

  return (
    <Container size="xl" py="xs">
      <Grid>
        <Grid.Col span={{ base: 12, sm: 7, lg: 7 }}>
          <Text size="sx">Произшла ошибка</Text>
          {error && <Text size="sm">{error?.message}</Text>}
          <Link to='/'>Вернуться на гланую</Link>
        </Grid.Col>
      </Grid>
    </Container>

  )
};

export default ErrorBlock;
