import React, { useState } from "react";
import Input from "./Input";
import Button from "./Button";
import { Card, CardDescription, CardHeader } from "./Card";
import ProfileCard from "./ProfileCard";
import { usePopover } from "../libs/PopoverContext";
import { AlertCircle } from "lucide-react";

const Form = () => {
  const [inputName, setInputName] = useState("");
  const [inputEmail, setInputEmail] = useState("");
  const [inputAge, setInputAge] = useState("");

  const [profile, setProfile] = useState(null);
  const [error, setError] = useState(null);

  const { showPopover } = usePopover();

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    const name = inputName.trim();
    const email = inputEmail.trim();
    const age = Number(inputAge);

    // Validation
    if (!name || !email || !inputAge) {
      setError("All fields are required.");
      return;
    }

    if (age < 1) {
      setError("Age must be greater than 0.");
      return;
    }

    // Clear previous error
    setError(null);

    // Create profile
    setProfile({
      name,
      email,
      age,
    });
    showPopover("Profile created Successfully", "success");
  };

  return (
    <Card>
      <div className="space-y-8">
        {/* ==================================================
            FORM
        ================================================== */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Header */}
          <div className="text-center sm:text-left">
            <span className="mb-2 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-primary shadow-[0_0_20px_-5px_var(--color-primary)]">
              Onboarding
            </span>
            <CardHeader className="p-0 text-xl font-black uppercase tracking-tight text-foreground italic sm:text-2xl">
              Contact Form.
            </CardHeader>
            <CardDescription className="mt-1 text-xs uppercase tracking-wider opacity-80">
              Fill in your details below to get started.
            </CardDescription>
          </div>

          {/* Fields */}
          <div className="space-y-4">
            {/* Name */}
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="text-xs font-black uppercase tracking-wider text-muted-foreground"
              >
                Name
              </label>

              <Input
                type="text"
                id="name"
                name="name"
                value={inputName}
                handleChange={(e) => {
                  setInputName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter your name"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-xs font-black uppercase tracking-wider text-muted-foreground"
              >
                Email
              </label>

              <Input
                type="email"
                id="email"
                name="email"
                value={inputEmail}
                handleChange={(e) => {
                  setInputEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="you@example.com"
              />
            </div>

            {/* Age */}
            <div className="space-y-2">
              <label
                htmlFor="age"
                className="text-xs font-black uppercase tracking-wider text-muted-foreground"
              >
                Age
              </label>

              <Input
                type="number"
                id="age"
                name="age"
                min="1"
                value={inputAge}
                handleChange={(e) => {
                  setInputAge(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter your age"
              />
            </div>
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 backdrop-blur-md"
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-red-500/20 text-red-500">
                <AlertCircle className="w-4 h-4" />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-black uppercase tracking-wider text-red-500">
                  Something went wrong
                </p>

                <p className="mt-0.5 text-xs font-medium text-red-500/80 uppercase tracking-wide">
                  {error}
                </p>
              </div>
            </div>
          )}

          {/* Submit */}
          <div className="border-t border-border pt-5">
            <Button
              value="Create Profile"
              handleClick={handleSubmit}
              variant="primary"
            />
          </div>
        </form>

        {/* ==================================================
            PROFILE
        ================================================== */}
        <ProfileCard profile={profile} />
      </div>
    </Card>
  );
};

export default Form;
