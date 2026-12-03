import { useMutation } from "@tanstack/react-query";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router";
import TextField from "@/components/ui/TextField.jsx";
import SelectField from "@/components/ui/SelectField.jsx";
import Button from "@/components/ui/Button.jsx";
import { signUp } from "../api/signUp.js";
import { INDUSTRY_OPTIONS } from "../constants/industries.js";
import { meetsPasswordRules, signUpSchema } from "../schemas.js";
import PasswordChecklist from "./PasswordChecklist.jsx";

const defaultValues = { companyName: "", email: "", industry: "", password: "" };
import { clearErrorsOnFocus } from "../clearErrorsOnFocus.js";

export default function SignUpForm() {
  const navigate = useNavigate();
  const {
    register,
    control,
    handleSubmit,
    clearErrors,
    formState: { errors },
  } = useForm({
    // Focusing a field clears its error, so don't auto-focus the first invalid field on submit.
    shouldFocusError: false,
    resolver: zodResolver(signUpSchema),
    defaultValues,
  });

  // Sign up stays disabled until the password passes every rule.
  const password = useWatch({ control, name: "password" });
  const passwordValid = meetsPasswordRules(password);
  // The rules appear once the user starts typing and go away once they all pass.
  const showPasswordRules = password.length > 0 && !passwordValid;

  const mutation = useMutation({
    mutationFn: signUp,
    // Sign-up verifies the email with an OTP; after the code is verified the user is signed in.
    onSuccess: (_data, values) => navigate("/verify-email", { state: { email: values.email, from: "/signup" } }),
  });


  // Focusing a field hides its error and any server error under the form.
  const clearOnFocus = clearErrorsOnFocus(clearErrors, mutation);
  return (
    <div className="w-full max-w-[756px]">
      <h2 className="text-[24px] font-semibold leading-normal text-ink">Create a developer account</h2>
      <p className="mt-0.5 text-[14px] leading-normal text-ink">Tell us a bit about yourself and your business — we&apos;ll set up your account</p>

      <form onSubmit={handleSubmit((values) => mutation.mutate(values))} noValidate className="mt-[38px]">
        <div className="grid gap-x-[38px] gap-y-[18px] sm:grid-cols-2">
          <TextField
            id="companyName"
            label="Company name"
            placeholder="company name"
            autoComplete="organization"
            error={errors.companyName?.message}
            onFocus={clearOnFocus("companyName")}
            {...register("companyName")}
          />
          <TextField
            id="email"
            label="Email address"
            type="email"
            placeholder="Email address"
            autoComplete="email"
            error={errors.email?.message}
            onFocus={clearOnFocus("email")}
            {...register("email")}
          />
          {/* Controlled so the select can grey out its placeholder while nothing is picked. */}
          <Controller
            name="industry"
            control={control}
            render={({ field, fieldState }) => (
              <SelectField
                id="industry"
                label="Industry"
                placeholder="Select industry"
                options={INDUSTRY_OPTIONS}
                error={fieldState.error?.message}
                {...field}
                onFocus={clearOnFocus("industry")}
              />
            )}
          />
          <div>
            <TextField
              id="password"
              label="Password"
              type="password"
              placeholder="Password"
              autoComplete="new-password"
              aria-describedby={showPasswordRules ? "password-rules" : undefined}
              onFocus={clearOnFocus("password")}
              {...register("password")}
            />
            {/* The checklist shows which rules fail, so no separate field error here. */}
            {showPasswordRules && <PasswordChecklist id="password-rules" password={password} />}
          </div>
        </div>

        {mutation.isError && (
          <p role="alert" className="mt-3 text-[13px] text-red-600">
            {mutation.error.message || "Sign up failed. Please try again."}
          </p>
        )}

        {/* The button is one field wide, as in the design. */}
        <div className="mt-[29px] grid gap-x-[38px] sm:grid-cols-2">
          <Button type="submit" disabled={!passwordValid || mutation.isPending}>
            {mutation.isPending ? "Signing up…" : "Sign up"}
          </Button>
        </div>
      </form>

      <p className="mt-4 text-[16px] leading-normal text-ink">
        Have an account?{" "}
        <Link to="/login" className="font-semibold underline">
          Login
        </Link>
      </p>
    </div>
  );
}
