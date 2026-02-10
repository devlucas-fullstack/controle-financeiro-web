type Props = React.ComponentProps<"select"> & {
  legend?: string;
};

export function Select({ legend, children, ...rest }: Props) {
  return (
    <fieldset>
      <legend className="block text-sm font-medium text-gray-700 mb-1">
        {legend}
      </legend>
      <select
        {...rest}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none  focus:ring-blue-500 focus:border-transparent bg-white"
      >
        <option value="" disabled hidden>
          Selecione
        </option>
        {children}
      </select>
    </fieldset>
  );
}
