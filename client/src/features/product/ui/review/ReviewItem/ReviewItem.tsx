import { Button, Card, Group, Modal, Rating, Stack, Text } from '@mantine/core';
import { TrashIcon, WrenchIcon } from '@phosphor-icons/react';
import { useAuth } from '@/entities/auth';
import { useDisclosure } from '@mantine/hooks';
import { useDeleteReviewMutation } from '@/entities/product';
import UpdateReviewModal from '../UpdateReviewModal/UpdateReviewModal';

interface IReviewItem {
  title: string;
  rate: number;
  review_id: number;
  email?: string | null;
}

const ReviewItem = ({ title, rate, review_id, email }: IReviewItem) => {
  const { user } = useAuth();
  const [opened, { open, close }] = useDisclosure(false);
  const deleteReviewMutation = useDeleteReviewMutation();

  const handleDeleteReview = async () => {
    await deleteReviewMutation.mutate({ id: review_id });
  };

  return (
    <Card my={15} shadow="sm" padding="lg" radius="md" withBorder>
      <Group wrap="nowrap" gap="md" align="flex-start">
        <Stack gap="xs" style={{ flex: 1 }}>
          <Group justify="space-between" wrap="nowrap">
            <Text fw={500} size="sm">
              {email}
            </Text>
          </Group>

          <Rating value={rate} fractions={2} readOnly />

          <Text size="sm" mt="xs">
            {title}
          </Text>

          {user.email === email && (
            <>
              <Modal
                opened={opened}
                onClose={close}
                title="Редактирование товара"
                overlayProps={{
                  backgroundOpacity: 0.55,
                  blur: 3,
                }}
              >
                <UpdateReviewModal
                  onDelete={handleDeleteReview}
                  review_id={review_id}
                  textReview={title}
                  rating={rate}
                  close={close}
                />
              </Modal>
              <Button
                variant="outline"
                onClick={open}
                leftSection={<WrenchIcon size={17} />}
              ></Button>
              <Button
                variant="outline"
                onClick={handleDeleteReview}
                leftSection={<TrashIcon size={17} />}
              ></Button>
            </>
          )}
        </Stack>
      </Group>
    </Card>
  );
};

export default ReviewItem;
