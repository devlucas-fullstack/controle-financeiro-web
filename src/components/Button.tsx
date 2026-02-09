type Props = React.ComponentProps<"button">;

export function Button({ children, type = "button", ...rest }: Props) {
  return (
    <button
      type={type}
      {...rest}
      className="w-full flex items-center justify-center gap-2 text-white bg-blue-600 py-2 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium cursor-pointer"
    >
      {children}
    </button>
  );
}
