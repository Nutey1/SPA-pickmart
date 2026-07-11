import { Combobox, Input, InputBase, useCombobox } from '@mantine/core';

interface IComboBoxProps<T extends string> {
  values: T[];
  text: string;
  value: T;
  setValue: (status: T) => void;
}

const ComboBox = <T extends string>({ values, text, value, setValue }: IComboBoxProps<T>) => {
  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
  });

  const options = values.map((item) => (
    <Combobox.Option value={item} key={item}>
      {item}
    </Combobox.Option>
  ));

  return (
    <Combobox
      store={combobox}
      onOptionSubmit={(val) => {
        setValue(val as T);
        combobox.closeDropdown();
      }}
    >
      <Combobox.Target>
        <InputBase
          value={value}
          component="button"
          type="button"
          pointer
          rightSection={<Combobox.Chevron />}
          rightSectionPointerEvents="none"
          onClick={() => combobox.toggleDropdown()}
        >
          {value || <Input.Placeholder>{text}</Input.Placeholder>}
        </InputBase>
      </Combobox.Target>

      <Combobox.Dropdown>
        <Combobox.Options>{options}</Combobox.Options>
      </Combobox.Dropdown>
    </Combobox>
  );
};

export default ComboBox;
