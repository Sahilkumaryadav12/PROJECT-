import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
      <div className="text-center">
        <div className="text-9xl font-black text-brand-500 leading-none mb-4">404</div>
        <h1 className="text-2xl font-black text-slate-800 mb-3">Page not found</h1>
        <p className="text-slate-500 mb-8 max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex gap-3 justify-center">
          <Button size="lg" onClick={() => navigate("/")}>← Go Home</Button>
          <Button size="lg" variant="secondary" onClick={() => navigate(-1)}>Go Back</Button>
        </div>
      </div>
    </div>
  );
}
