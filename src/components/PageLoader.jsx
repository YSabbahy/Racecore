export default function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[50vh] py-24">
      <i className="fas fa-circle-notch fa-spin text-red text-3xl" aria-hidden="true"></i>
      <span className="sr-only">Loading…</span>
    </div>
  );
}
