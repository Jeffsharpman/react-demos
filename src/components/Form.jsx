import React from 'react'
import Input from './Input';

const Form = () => {
  return (
    <form className="mx-auto w-full max-w-lg space-y-6 rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-card sm:p-6 lg:p-8">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
          Contact Form
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Fill in your details below to get started.
        </p>
      </div>

      {/* Fields */}
      <div className="space-y-4">
        {/* Name */}
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-foreground">
            Name
          </label>

          <Input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
          />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="text-sm font-medium text-foreground"
          >
            Email
          </label>

          <Input
            type="email"
            id="email"
            name="email"
            placeholder="you@example.com"
          />
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:brightness-95 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:w-fit"
      >
        Submit
      </button>
    </form>
  );
}

export default Form