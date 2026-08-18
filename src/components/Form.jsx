import React, { useState } from "react";
import Input from "./Input";
import Button from "./Button";
import { Card, CardDescription, CardHeader } from "./Card";
import ProfileCard from "./ProfileCard";
import { usePopover } from "../libs/PopoverContext";

const Form = () => {
  const [inputName, setInputName] = useState("");
  const [inputEmail, setInputEmail] = useState("");
  const [inputAge, setInputAge] = useState("");

  const [profile, setProfile] = useState(null);
  const [error, setError] = useState(null);
  
  const { showPopover } = usePopover();

  const handleSubmit = () => {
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
    showPopover('Profile created Successfully', 'success')
  };

  return (
    <Card>
      <div className="space-y-8">
        {/* ==================================================
            FORM
        ================================================== */}
        <form className="space-y-6">
          {/* Header */}
          <CardHeader className="p-0">
            <div className="space-y-1">
              <span className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                Contact Form
              </span>

              <CardDescription>
                Fill in your details below to get started.
              </CardDescription>
            </div>
          </CardHeader>

          {/* Fields */}
          <div className="space-y-5">
            {/* Name */}
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="text-sm font-medium text-foreground"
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
                className="text-sm font-medium text-foreground"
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
                className="text-sm font-medium text-foreground"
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
              className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-50 p-3.5 dark:bg-red-950/30"
            >
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-xs font-bold text-red-600 dark:text-red-400">
                !
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold text-red-700 dark:text-red-400">
                  Something went wrong
                </p>

                <p className="mt-0.5 text-sm text-red-600/80 dark:text-red-400/80">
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
