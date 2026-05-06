export function FoodCardSkeleton() {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl bg-card shadow-card">
      <div className="aspect-[4/3] skeleton" />
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="h-5 w-3/5 rounded-md skeleton" />
          <div className="h-5 w-12 rounded-full skeleton" />
        </div>
        <div className="space-y-1.5">
          <div className="h-3 w-full rounded skeleton" />
          <div className="h-3 w-4/5 rounded skeleton" />
        </div>
        <div className="h-3 w-20 rounded skeleton" />
        <div className="mt-2 flex items-center justify-between">
          <div className="h-7 w-16 rounded-md skeleton" />
          <div className="h-9 w-20 rounded-full skeleton" />
        </div>
      </div>
    </article>
  );
}

export function CategoryCardSkeleton() {
  return (
    <div className="rounded-3xl bg-card p-6 shadow-card">
      <div className="h-10 w-10 rounded-xl skeleton mb-3" />
      <div className="h-5 w-20 rounded skeleton" />
      <div className="mt-1 h-3 w-16 rounded skeleton" />
    </div>
  );
}

export function ReviewSkeleton() {
  return (
    <div className="rounded-3xl bg-card p-6 shadow-card">
      <div className="h-3 w-20 rounded skeleton mb-4" />
      <div className="space-y-2">
        <div className="h-3 w-full rounded skeleton" />
        <div className="h-3 w-11/12 rounded skeleton" />
        <div className="h-3 w-3/4 rounded skeleton" />
      </div>
      <div className="mt-5 flex items-center gap-3">
        <div className="h-10 w-10 rounded-full skeleton" />
        <div className="space-y-1.5">
          <div className="h-3 w-24 rounded skeleton" />
          <div className="h-2.5 w-16 rounded skeleton" />
        </div>
      </div>
    </div>
  );
}
