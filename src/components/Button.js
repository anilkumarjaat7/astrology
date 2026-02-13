export default function Button({
  children,
  variant = "primary",
  onClick,
  type = "button",
  className = "",
}) {
  const baseStyles =
    "font-semibold py-3 px-8 rounded-lg transition-all duration-300 inline-block text-center";

  const variants = {
    primary:
      "bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 text-white shadow-lg hover:shadow-purple-500/50 transform hover:-translate-y-0.5",
    secondary:
      "border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-gray-900",
    outline:
      "border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
