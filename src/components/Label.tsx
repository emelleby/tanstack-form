interface LabelProps extends React.ComponentProps<'label'> {}

function Label(props: LabelProps) {
  const { className, ...restProps } = props;

  return (
    <label
      className={`block mb-2 text-sm font-medium text-gray-900 ${className}`}
      {...restProps}
    />
  );
}
export default Label;
