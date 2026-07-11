import {
  Burger,
  Container,
  Group,
  Title,
  Drawer,
  Stack,
  Button,
  NavLink,
  Menu,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import SwitcherTheme from '@/features/main/ui/SwitcherTheme/SwitcherTheme';
import { DoorOpenIcon, StorefrontIcon, UserIcon, UsersIcon } from '@phosphor-icons/react';
import UserButton from '@/features/main/ui/UserButton/UserButton';
import WishList from '@/features/product/ui/wish/WishList/WishList';
import { useAuth } from '@/entities/auth';

const Header = () => {
  const { user, isAuth, logout } = useAuth();
  const [opened, { toggle, close }] = useDisclosure(false);
  const location = useLocation();
  const navigate = useNavigate()

  const links = [
    { label: 'Главная', value: '/', showForAuth: true, showForNonAuth: true },
    { label: 'Товары', value: '/product', showForAuth: true, showForNonAuth: true },
    { label: 'Войти', value: '/auth', showForAuth: false, showForNonAuth: true },
  ];


  const isActive = (path: string) => location.pathname === path;


  return (
    <>
      <header style={{ boxShadow: '0 1px 7px rgba(0,0,0,0.1)' }}>
        <Container size="lg" py="md">
          <Group justify="space-between" align="center">
            <Title><Link to='/' style={{ textDecoration: 'none', color: 'inherit' }}>Pickmart</Link></Title>
            <Group visibleFrom="sm" gap="md">
              <SwitcherTheme />
              {links.map((link) => {
                const shouldShow = isAuth ? link.showForAuth : link.showForNonAuth;

                if (shouldShow)
                  return (
                    <Button
                      key={link.label}
                      component={Link}
                      to={link.value}
                      variant='subtle'
                      style={{color: isActive(link.value) ? '#828282' : ''}}
                    >
                      {link.label}
                    </Button>
                  );
              })}
              {isAuth && <WishList />}
              {isAuth && (
                <>
                  <Menu withArrow>
                    <Menu.Target>
                      <UserButton
                        name=""
                        email={user.email!}
                      />
                    </Menu.Target>
                    <Menu.Dropdown>
                      <Menu.Item
                        component={Link}
                        leftSection={<UsersIcon size={14} />}
                        to='/profile/settings'
                      >
                        Профиль
                      </Menu.Item>
                      {user.role == 'SELLER' && <Menu.Item
                        component={Link}
                        leftSection={<StorefrontIcon size={14} />}
                        to='/seller/product'
                      >
                        Страница продавца
                      </Menu.Item>}
                      {user.role == 'ADMIN' && <Menu.Item
                        component={Link}
                        leftSection={<UserIcon size={14} />}
                        to='/admin/product'
                      >
                        Админа панель
                      </Menu.Item>}
                      <Menu.Item
                        leftSection={<DoorOpenIcon size={14} />}
                        onClick={async () => {
                          await logout()
                          navigate('/')

                        }}
                      >
                        Выйти
                      </Menu.Item>
                    </Menu.Dropdown>
                  </Menu>
                </>
              )}
            </Group>

            <Burger
              opened={opened}
              onClick={toggle}
              aria-label="Toggle navigation"
              hiddenFrom="sm"
            />
          </Group>
        </Container>
      </header>

      <Drawer
        opened={opened}
        onClose={close}
        position="right"
        size="xs"
        padding="md"
        title="Меню"
        hiddenFrom="sm"
      >
        <Stack gap="sm">
          <SwitcherTheme />
          {isAuth && <WishList />}
          {links.map((link) => (
            <NavLink
              key={link.label}
              component={Link}
              to={link.value}
              label={link.label}
              active={isActive(link.value)}
              onClick={close}
              variant="subtle"
            />
          ))}
        </Stack>
      </Drawer>
    </>
  );
};

export default Header;
