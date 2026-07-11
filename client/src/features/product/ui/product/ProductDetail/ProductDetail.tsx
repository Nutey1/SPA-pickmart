import { Button, Container, CopyButton, Divider, Grid, Group, Image, Paper, Rating, Spoiler, Stack, Text, Title } from "@mantine/core"
import { useParams } from "react-router";
import { useAuth } from "@/entities/auth";
import { useProductByIdQuery } from "@/entities/product";
import { useOrderMutation } from "@/entities/profile";
import { useAddWishlistMutation } from "@/entities/product";
import { useSocket } from "@/entities/chat";
import LoadingProductPage from "@/shared/ui/LoadingLazy/LoadingProductPage";
import ErrorBlock from "@/shared/ui/ErrorBlock/ErrorBlock";
import { HeartIcon, PaperPlaneTiltIcon, ShareIcon, ShoppingCartIcon } from "@phosphor-icons/react";
import FormReview from "@/features/product/ui/review/FormReview/FormReview";
import ReviewList from "@/features/product/ui/review/ReviewList/ReviewList";

const ProductDetail = () => {
    const { id: pageNumber } = useParams();
    const { user } = useAuth()
    const { data: product, isLoading, error } = useProductByIdQuery(Number(pageNumber));
    const orderMutation = useOrderMutation();
    const addWishlistMutation = useAddWishlistMutation();
    const { createChatWithSellerMutation } = useSocket()
  
    const handleBuy = () => {
      orderMutation.mutate({ product_id: Number(pageNumber), quantity: 1 });
    };
  
    const handleAddWishlist = () => {
      addWishlistMutation.mutate({ product_id: Number(pageNumber) });
    };
  
    const handleSendMessage = () => {
      if(product){
        createChatWithSellerMutation.mutate({seller_id: product.user_id})
      }
    }
  
    if (isLoading) return <LoadingProductPage />;
    if (error || !product) return <ErrorBlock/>
    return (
        <Container size="xl" py="xs">
            <Grid>
                <Grid.Col span={{ base: 12, sm: 7, lg: 7 }}>
                    <Paper shadow="sm" radius="md" p="md" withBorder>
                        <Image
                            radius="md"
                            fit="cover"
                            alt="123"
                            src={product.image}
                        />
                    </Paper>
                </Grid.Col>

                <Grid.Col span={{ base: 12, sm: 5, lg: 5 }}>
                    <Paper shadow="sm" radius="md" p="md" withBorder>
                        <Stack>
                            <Title order={1}>{product.title}</Title>
                        </Stack>
                        <Text size="xl">{product.price} ₽</Text>
                        {/* <Group gap="xs" py="md">
                            <Rating value={3.5} fractions={2} readOnly />
                        </Group> */}
                        <Divider />

                        <Spoiler maxHeight={250} showLabel="Раскрыть" hideLabel="Скрыть">
                            <Text size="sm" lh={1.6}>
                                {product.description}
                            </Text>
                        </Spoiler>
                        <Divider />
                        <Stack py="md" gap="sm">
                            <Group grow>
                                <Button onClick={handleBuy} loading={orderMutation.isPending} fullWidth disabled={!product || product.user_id == user.id} leftSection={<ShoppingCartIcon size={20} />}>
                                    Купить
                                </Button>
                                <Button
                                    loading={createChatWithSellerMutation.isPending}
                                    disabled={!product || product.user_id == user.id}
                                    variant="outline"
                                    onClick={handleSendMessage}
                                    leftSection={<PaperPlaneTiltIcon size={18} />}
                                >
                                    Написать продавцу
                                </Button>
                            </Group>
                            <Group grow>
                                <Button
                                    loading={addWishlistMutation.isPending}
                                    variant="outline"
                                    onClick={handleAddWishlist}
                                    leftSection={<HeartIcon size={18} />}
                                >
                                    В избранное
                                </Button>
                                <CopyButton value={window.location.href}>
                                    {({ copied, copy }) => (
                                        <Button
                                            color={copied ? 'teal' : 'blue'}
                                            leftSection={<ShareIcon size={20} />}
                                            onClick={copy}
                                        >
                                            {copied ? 'Скопировано' : 'Скопировать ссылку'}
                                        </Button>
                                    )}
                                </CopyButton>
                            </Group>
                        </Stack>
                    </Paper>
                </Grid.Col>
            </Grid>
            <Grid>
                <Grid.Col span={12} py={{ base: 'md', sm: 'xl' }}>
                    <Title order={2} p="md">
                        Отзывы
                    </Title>

                    <FormReview pageNumber={Number(pageNumber)} />
                    <ReviewList pageNumber={Number(pageNumber)} />
                </Grid.Col>
            </Grid>
        </Container>
    )
}

export default ProductDetail