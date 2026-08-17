import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="mx-auto max-w-lg px-6 py-24 text-center">
    <p className="font-mono text-sm text-ink/40">404</p>
    <h1 className="mt-2 font-display text-xl font-bold text-ink">Page not found</h1>
    <Link to="/" className="mt-4 inline-block text-sm font-medium text-brand hover:underline">
      Back to dashboard
    </Link>
  </div>
);

export default NotFound;
