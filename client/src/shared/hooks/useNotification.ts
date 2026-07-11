import { create } from 'zustand';

interface INotification {
  text: string | null;
  status?: null | 'success' | 'warn' | 'error';
  visible: true | false;
}

interface INotificationState {
  notification: INotification;
  setNotification: (text: string, status: 'success' | 'warn' | 'error') => void;
  hideNotifcation: () => void;
}

export const useNotification = create<INotificationState>((set) => ({
  notification: {
    text: null,
    status: null,
    visible: false,
  },
  setNotification: (text: string, status: 'success' | 'warn' | 'error') => {
    set({
      notification: {
        text,
        status,
        visible: true,
      },
    });
    setTimeout(() => {
      set({
        notification: {
          text: null,
          status: null,
          visible: false,
        },
      });
    }, 3000);
  },
  hideNotifcation: () => {
    set({
      notification: {
        text: null,
        status: null,
        visible: false,
      },
    });
  },
}));
