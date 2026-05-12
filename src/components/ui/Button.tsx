export default function Button({
  children,
  onClick,
  variant = "primary",
}: any) {
  const base = "px-3 py-1 rounded text-sm font-medium transition";

  const styles: any = {
    primary: "bg-blue-600 hover:bg-blue-500 text-white",
    danger: "bg-red-500 hover:bg-red-400 text-white",
    warning: "bg-yellow-500 hover:bg-yellow-400 text-white",
    success: "bg-green-600 hover:bg-green-500 text-white",
    secondary: "bg-gray-400 hover:bg-gray-300 text-white",
  };

  return (
    <button onClick={onClick} className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  );
}