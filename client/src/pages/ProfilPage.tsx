import { Container, Tabs } from '@mantine/core';
import { ChatCircleIcon, ChatIcon, ComputerTowerIcon, ImageIcon } from '@phosphor-icons/react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

const ProfilePage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const tab = location.pathname.split('/').pop() || 'settings';

  return (
    <Container my="5" size="lg">
      <Tabs value={tab} onChange={(value) => navigate(`/profile/${value}`)} defaultValue={tab}>
        <Tabs.List>
          <Tabs.Tab value="settings" leftSection={<ImageIcon size={12} />}>
            Настройки
          </Tabs.Tab>
          <Tabs.Tab value="basket" leftSection={<ChatCircleIcon size={12} />}>
            Корзина
          </Tabs.Tab>
          <Tabs.Tab value="order" leftSection={<ChatCircleIcon size={12} />}>
            Мои заказы
          </Tabs.Tab>
          <Tabs.Tab value="devices" leftSection={<ComputerTowerIcon size={12} />}>
            Мои устройства
          </Tabs.Tab>
          <Tabs.Tab value="chat" leftSection={<ChatIcon size={12} />}>
            Чаты с продавцомами
          </Tabs.Tab>
        </Tabs.List>

        <Outlet />
      </Tabs>
    </Container>
  );
};

export default ProfilePage;
