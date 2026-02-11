type Props = React.ComponentProps<"input"> & {
  legend?: string;
};

export function Input({ legend, type = "text", ...rest }: Props) {
  return (
    <fieldset>
      <legend className="block text-sm font-medium text-gray-700 mb-1">
        {legend}
      </legend>
      <input
        {...rest}
        type={type}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
    </fieldset>
  );
}
