import React from 'react'

const ProfileCard = ({ profile }) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
      {profile ? (
        <>
          {/* Profile Header */}
          <div className="bg-muted/30 px-5 py-6 sm:px-6 sm:py-8">
            <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
              {/* Avatar */}
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 border-background bg-primary/10 text-2xl font-bold text-primary shadow-sm">
                {profile.name.charAt(0).toUpperCase()}
              </div>

              {/* Profile Info */}
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Profile
                </p>

                <h2 className="mt-1 truncate text-xl font-bold tracking-tight text-foreground">
                  {profile.name}
                </h2>

                <p className="mt-1 break-all text-sm text-muted-foreground">
                  {profile.email}
                </p>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="divide-y divide-border">
            {/* Name */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
              <span className="shrink-0 text-sm font-medium text-muted-foreground">
                Name
              </span>

              <span className="min-w-0 truncate text-right text-sm font-semibold text-foreground">
                {profile.name}
              </span>
            </div>

            {/* Email */}
            <div className="flex items-start justify-between gap-4 px-5 py-4 sm:px-6">
              <span className="shrink-0 text-sm font-medium text-muted-foreground">
                Email
              </span>

              <span className="min-w-0 break-all text-right text-sm font-semibold text-foreground">
                {profile.email}
              </span>
            </div>

            {/* Age */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6">
              <span className="text-sm font-medium text-muted-foreground">
                Age
              </span>

              <span className="text-sm font-semibold text-foreground">
                {profile.age} years
              </span>
            </div>
          </div>
        </>
      ) : (
        /* Empty Profile */
        <div className="flex min-h-[280px] flex-col items-center justify-center px-5 py-10 text-center sm:min-h-[320px]">
          {/* Avatar Placeholder */}
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-muted text-2xl font-bold text-muted-foreground">
            ?
          </div>

          <h2 className="text-lg font-semibold text-foreground">
            No profile yet
          </h2>

          <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
            Fill in the form above and submit it to create your profile.
          </p>
        </div>
      )}
    </div>
  );
}

export default ProfileCard