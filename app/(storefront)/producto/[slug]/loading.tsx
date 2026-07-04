export default function ProductLoading() {
  return (
    <main className="bg-cream">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(360px,0.95fr)] lg:gap-14">
          <div>
            <div className="aspect-square animate-pulse rounded-lg bg-pink-mist" />
            <div className="mt-4 grid grid-cols-5 gap-3 sm:grid-cols-6">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="aspect-square animate-pulse rounded-lg bg-pink-mist"
                />
              ))}
            </div>
          </div>

          <div className="rounded-lg bg-white p-5 shadow-sm sm:p-7">
            <div className="h-4 w-3/4 animate-pulse rounded-full bg-pink-mist" />
            <div className="mt-6 h-20 w-full animate-pulse rounded-lg bg-pink-mist" />
            <div className="mt-5 h-9 w-48 animate-pulse rounded-full bg-pink-mist" />
            <div className="mt-8 space-y-4">
              <div className="h-4 w-28 animate-pulse rounded-full bg-pink-mist" />
              <div className="flex gap-3">
                {Array.from({ length: 3 }).map((_, index) => (
                  <div
                    key={index}
                    className="h-11 w-24 animate-pulse rounded-full bg-pink-mist"
                  />
                ))}
              </div>
            </div>
            <div className="mt-7 h-16 animate-pulse rounded-lg bg-pink-mist" />
            <div className="mt-5 h-12 animate-pulse rounded-full bg-pink-mist" />
            <div className="mt-7 space-y-3">
              <div className="h-4 animate-pulse rounded-full bg-pink-mist" />
              <div className="h-4 w-5/6 animate-pulse rounded-full bg-pink-mist" />
              <div className="h-4 w-2/3 animate-pulse rounded-full bg-pink-mist" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
