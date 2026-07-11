import { Affix, Notification } from '@mantine/core';
import { useNotification } from '@/shared/hooks/useNotification';

export const NotificationComponent = () => {
  const { notification, hideNotifcation } = useNotification();

  if (!notification.visible) return null;

  const handleColor = () => {
    switch (notification.status) {
      case 'success':
        return 'green';
      case 'warn':
        return 'yellow';
      case 'error':
        return 'red';
      default:
        return 'yellow';
    }
  };

  return (
    <Affix position={{ top: 20, right: 20 }} zIndex={1000}>
      <Notification onClose={hideNotifcation} color={handleColor()}>
        {notification.text}
      </Notification>
    </Affix>
  );
};

export default Notification;
