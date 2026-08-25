import React from "react";
import { User, Mail, Calendar, Sparkles } from "lucide-react";

const ProfileCard = ({ profile }) => {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-card/90 backdrop-blur-xl shadow-2xl transition-all duration-300">
      {profile ? (
        <>
          {/* Profile Header */}
          <div className="relative border-b border-border bg-card/60 px-6 py-8 sm:px-8">
            {/* Ambient Corner Glow */}
            <div className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-primary/10 blur-2xl" />

            <div className="relative z-10 flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
              {/* Avatar */}
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-3xl font-black italic tracking-tighter text-primary shadow-lg shadow-primary/20">
                {profile.name.charAt(0).toUpperCase()}
              </div>

              {/* Profile Info */}
              <div className="min-w-0 flex-1">
                <span className="inline-block rounded-full border border-primary/20 bg-primary/10 px-3 py-0.5 text-[10px] font-black uppercase tracking-[0.3em] text-primary shadow-[0_0_15px_-5px_var(--color-primary)]">
                  Active Profile
                </span>

                <h2 className="mt-2 truncate text-2xl font-black uppercase tracking-tight text-foreground italic">
                  {profile.name}
                </h2>

                <p className="mt-1 break-all text-xs font-medium uppercase tracking-wider text-muted-foreground opacity-90">
                  {profile.email}
                </p>
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="divide-y divide-border">
            {/* Name */}
            <div className="flex items-center justify-between gap-4 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <User className="h-4 w-4" />
                <span className="text-xs font-black uppercase tracking-wider">
                  Name
                </span>
              </div>
              <span className="min-w-0 truncate text-xs font-black uppercase tracking-wider text-foreground">
                {profile.name}
              </span>
            </div>

            {/* Email */}
            <div className="flex items-center justify-between gap-4 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span className="text-xs font-black uppercase tracking-wider">
                  Email
                </span>
              </div>
              <span className="min-w-0 break-all text-right text-xs font-medium uppercase tracking-wider text-foreground">
                {profile.email}
              </span>
            </div>

            {/* Age */}
            <div className="flex items-center justify-between gap-4 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-2.5 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span className="text-xs font-black uppercase tracking-wider">
                  Age
                </span>
              </div>
              <span className="text-xs font-black uppercase tracking-wider text-primary">
                {profile.age} Years
              </span>
            </div>
          </div>
        </>
      ) : (
        /* Empty Profile */
        <div className="flex min-h-75 flex-col items-center justify-center px-6 py-12 text-center sm:min-h-85">
          {/* Avatar Placeholder */}
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-border bg-card/60 backdrop-blur-md text-muted-foreground shadow-inner">
            <Sparkles className="h-8 w-8 opacity-40 animate-pulse" />
          </div>

          <h2 className="text-xl font-black uppercase tracking-tight text-foreground italic">
            No profile yet
          </h2>

          <p className="mt-2 max-w-xs text-xs font-medium uppercase tracking-wider text-muted-foreground opacity-80 leading-relaxed">
            Fill in the form above and submit it to generate your profile card.
          </p>
        </div>
      )}
    </div>
  );
};

export default ProfileCard;
