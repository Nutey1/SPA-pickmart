import { Paper } from '@mantine/core';
import UserItem from '../UserItem/UserItem';
import LoadingThreeBlock from '@/shared/ui/LoadingLazy/LoadingThreeBlock';
import ErrorBlock from '@/shared/ui/ErrorBlock/ErrorBlock';
import { useUserQuery } from '@/entities/admin/model/hooks/useAdmin';

const UserList = () => {
  const { data, isLoading, error } = useUserQuery();

  if (isLoading) return <LoadingThreeBlock/>;
  if (error) return <ErrorBlock error={error}/>;

  return (
    <>
      <Paper mt={5} shadow="sm" radius="md" p="md" withBorder>
        {data &&
          data.map((user) => (
            <UserItem
              key={user.id}
              id={user.id!}
              email={user.email!}
              role={user.role!}
              status={user.status}
              createdAt={user.createdAt}
              blockReason={user.blockReason}
            />
          ))}
      </Paper>
    </>
  );
};

export default UserList;
