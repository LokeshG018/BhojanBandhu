export default function RouteLoader() {
  return (
    <div className="grid min-h-screen place-items-center bg-orange-50">
      <div className="rounded-3xl bg-white p-8 shadow-xl">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-orange-200 border-t-orange-600" />
        <h2 className="mt-5 text-xl font-bold text-stone-800">
          Loading...
        </h2>
      </div>
    </div>
  );
}