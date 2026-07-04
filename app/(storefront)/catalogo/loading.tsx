export default function CatalogLoading() {
  return (
    <div className="bg-cream px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 h-9 w-64 animate-pulse rounded-full bg-pink-mist" />
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <div className="hidden rounded-lg border border-bubblegum/50 bg-white/60 p-5 lg:block">
            <div className="grid gap-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={index}
                  className="h-10 animate-pulse rounded-full bg-pink-mist"
                />
              ))}
            </div>
          </div>
          <div>
            <div className="mb-6 flex justify-between">
              <div className="h-10 w-28 animate-pulse rounded-full bg-pink-mist" />
              <div className="h-10 w-44 animate-pulse rounded-full bg-pink-mist" />
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-lg bg-white shadow-sm"
                >
                  <div className="aspect-square animate-pulse bg-pink-mist" />
                  <div className="space-y-3 p-4">
                    <div className="h-5 animate-pulse rounded-full bg-pink-mist" />
                    <div className="h-5 w-2/3 animate-pulse rounded-full bg-pink-mist" />
                    <div className="h-4 w-1/2 animate-pulse rounded-full bg-pink-mist" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
