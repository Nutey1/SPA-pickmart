import { Container, Tabs } from '@mantine/core';
import { ChatIcon, ImageIcon } from '@phosphor-icons/react';
import { Outlet, useLocation, useNavigate } from 'react-router';

const SellerPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const tab = location.pathname.split('/').pop() || 'settings';

  return (
    <Container my="5" size="lg">
      <Tabs value={tab} onChange={(value) => navigate(`/seller/${value}`)} defaultValue={tab}>
        <Tabs.List>
          <Tabs.Tab value="product" leftSection={<ImageIcon size={12} />}>
            Товары
          </Tabs.Tab>
          <Tabs.Tab value="order" leftSection={<ImageIcon size={12} />}>
            Заказы
          </Tabs.Tab>
          <Tabs.Tab value="chat" leftSection={<ChatIcon size={12} />}>
            Чаты с покупателями
          </Tabs.Tab>
        </Tabs.List>

        <Outlet />
      </Tabs>
    </Container>
  );
};

export default SellerPage;
