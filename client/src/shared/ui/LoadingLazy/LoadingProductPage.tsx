import { Container, Divider, Grid, Paper, ScrollArea, Skeleton } from '@mantine/core';

const LoadingProductPage = () => {
  return (
    <Container size="xl" py="xs">
      <Grid>
        <Grid.Col span={{ base: 12, sm: 7, lg: 7 }}>
          <Paper shadow="sm" radius='lg' p="md" withBorder>
            <Skeleton height={300} radius="xl" />
          </Paper>
        </Grid.Col>

        <Grid.Col span={{ base: 12, sm: 5, lg: 5 }}>
          <Paper shadow="sm" radius='lg' p="md" withBorder>
            <Skeleton height={35} width={300} mt="5" radius='lg' />
            <Skeleton height={15} width={100} mt="5" radius='lg' />
            <Skeleton height={15} width={100} mt="5" radius='lg'/>
            <Skeleton height={250} mt="5" />

            <Divider mt="5" />
            <Skeleton height={50} mt="5" radius="xl" />
          </Paper>
        </Grid.Col>
      </Grid>
      <Grid>
        <Grid.Col span={12} py={{ base: 'md', sm: 'xl' }}>
          <Skeleton mt="5" height={20} radius="xl" />
          <Skeleton mt="5" height={100} radius="xl" />

          <ScrollArea h={100} scrollbarSize={12}>
            {Array(3)
              .fill(null)
              .map((_, id) => (
                <Skeleton key={id} mt="5" height={150} radius="xl" />
              ))}
          </ScrollArea>
        </Grid.Col>
      </Grid>
    </Container>
  );
};

export default LoadingProductPage;