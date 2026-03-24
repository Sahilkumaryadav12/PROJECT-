const variants = {
  primary:   "bg-brand-500 hover:bg-brand-600 text-white shadow-sm hover:shadow-md",
  secondary: "bg-slate-100 hover:bg-slate-200 text-slate-700",
  danger:    "bg-red-50 hover:bg-red-100 text-red-600 border border-red-100",
  dark:      "bg-slate-900 hover:bg-slate-800 text-white",
  outline:   "bg-transparent border-2 border-brand-500 text-brand-600 hover:bg-brand-50",
  ghost:     "bg-transparent hover:bg-slate-100 text-slate-600",
};

const sizes = {
  xs: "px-3 py-1.5 text-xs rounded-lg",
  sm: "px-4 py-2 text-sm rounded-xl",
  md: "px-6 py-3 text-sm rounded-xl",
  lg: "px-8 py-4 text-base rounded-2xl",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  disabled = false,
  className = "",
  ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2 font-bold
        transition-all duration-200
        disabled:opacity-60 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
        </svg>
      )}
      {children}
    </button>
  );
}
