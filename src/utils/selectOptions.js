export const formatAndSelect = (
  array,
  selectedValue,
  valueKey = "id",
  labelKey = "name"
) => {
  const formattedOptions = array.map(item => ({
    value: item[valueKey],
    label: item[labelKey] || item.short_name || item.name,
  }));

  return (
    formattedOptions.find(option =>
      option.value == selectedValue || option.label == selectedValue
    ) || null
  );
};

