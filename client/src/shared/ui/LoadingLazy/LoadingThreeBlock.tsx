import { Container,  Grid,  Skeleton } from '@mantine/core';

const LoadingThreeBlock = () => {
  return (
    <Container size="xl" py="xs">
      <Grid>
        <Grid.Col span={12} py={{ base: 'md', sm: 'xl' }}>
            <Skeleton  mt="5" height={250} radius="lg" />
            <Skeleton  mt="5" height={250} radius="lg" />
            <Skeleton  mt="5" height={250} radius="lg" />
        </Grid.Col>
      </Grid>
    </Container>
  );
};

export default LoadingThreeBlock;