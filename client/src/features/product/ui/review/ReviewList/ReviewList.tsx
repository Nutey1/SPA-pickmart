import { ScrollArea } from '@mantine/core';
import { useReviewsQuery } from '@/entities/product';
import LoadingThreeBlock from '@/shared/ui/LoadingLazy/LoadingThreeBlock';
import ErrorBlock from '@/shared/ui/ErrorBlock/ErrorBlock';
import ReviewItem from '../ReviewItem/ReviewItem';

interface IReviewListProps {
  pageNumber: number;
}

const ReviewList = ({ pageNumber }: IReviewListProps) => {
  const { data, isLoading, error } = useReviewsQuery(pageNumber);

  if (isLoading) return <LoadingThreeBlock/>;
  if (error) return <ErrorBlock error={error}/>;

  return (
    <ScrollArea h={500} scrollbarSize={12}>
      {data &&
        data.map((rev) => (
          <ReviewItem
            key={rev.id}
            review_id={rev.id}
            title={rev.review}
            rate={rev.rate}
            email={rev.user.email}
          />
        ))}
    </ScrollArea>
  );
};

export default ReviewList;
