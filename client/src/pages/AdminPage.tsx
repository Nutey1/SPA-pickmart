import { Container, Tabs } from '@mantine/core';
import { ImageIcon } from '@phosphor-icons/react';
import { Outlet, useLocation, useNavigate } from 'react-router';

const AdminPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const tab = location.pathname.split('/').pop() || 'user';

  return (
    <Container my="5" size="lg">
      <Tabs value={tab} onChange={(value) => navigate(`/admin/${value}`)} defaultValue={tab}>
        <Tabs.List>
          <Tabs.Tab value="user" leftSection={<ImageIcon size={12} />}>
            Пользователи
          </Tabs.Tab>
          <Tabs.Tab value="product" leftSection={<ImageIcon size={12} />}>
            Товары
          </Tabs.Tab>
          <Tabs.Tab value="order" leftSection={<ImageIcon size={12} />}>
            Заказы
          </Tabs.Tab>
        </Tabs.List>

        <Outlet />
      </Tabs>
    </Container>
  );
};

export default AdminPage;
