import React from 'react'

const EmptyState = ({header, description}) => {
  return (
    <div className="rounded-xl border border-dashed border-border px-6 py-10 text-center">
      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
        ✓
      </div>

      <h2 className="text-sm font-semibold text-foreground">
       {header}
      </h2>

      <p className="mt-1 text-sm text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

export default EmptyState