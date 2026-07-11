import { ActionIcon, useComputedColorScheme, useMantineColorScheme } from '@mantine/core';
import { SunIcon } from '@phosphor-icons/react';

const SwitcherTheme = () => {
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light');

  const toggleColorScheme = () => {
    setColorScheme(computedColorScheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <ActionIcon
      onClick={toggleColorScheme}
      size={42}
      variant="default"
      aria-label="ActionIcon with size as a number"
    >
      <SunIcon size={24} />
    </ActionIcon>
  );
};

export default SwitcherTheme;
