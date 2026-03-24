export default function Loader({ fullScreen = false, size = "md" }) {
  const sizes = { sm: "w-6 h-6", md: "w-10 h-10", lg: "w-16 h-16" };

  const spinner = (
    <div className={`relative ${sizes[size]}`}>
      <div className={`absolute inset-0 rounded-full border-4 border-brand-100`} />
      <div className={`absolute inset-0 rounded-full border-4 border-transparent border-t-brand-500 animate-spin`} />
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm z-50">
        {spinner}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-16">
      {spinner}
    </div>
  );
}
