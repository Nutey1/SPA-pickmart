import { useMutation } from "@tanstack/react-query";
import { useNotification } from "../../../../shared/hooks/useNotification";
import { acceptEmail } from "../../api/auth";

export const useAcceptRegisterMutation = () => {
    const { setNotification } = useNotification();
    return useMutation({
      mutationFn: async ({ token }: { token: string }) => await acceptEmail(token),
      onSuccess: () => {
        setNotification('Аккаунт был успешно подтверждён', 'success');
        window.location.href = '/auth'
      },
      onError: (e) => {
        setNotification(`Аккаунт не был успешно подтверждён ${e.message}`, 'error');
        window.location.href = '/register'
      },
    });
  };