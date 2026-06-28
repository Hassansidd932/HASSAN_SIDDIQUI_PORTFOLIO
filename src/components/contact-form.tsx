"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Enter a valid email address."),
  message: z.string().min(10, "Share a few more details."),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    setSubmitted(true);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <label className="block text-sm text-zinc-300">
          <span className="mb-2 block">Name</span>
          <input {...register("name")} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none ring-0 transition focus:border-cyan-400" placeholder="Your name" />
          {errors.name ? <span className="mt-2 block text-sm text-rose-300">{errors.name.message}</span> : null}
        </label>
        <label className="block text-sm text-zinc-300">
          <span className="mb-2 block">Email</span>
          <input {...register("email")} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none ring-0 transition focus:border-cyan-400" placeholder="you@example.com" />
          {errors.email ? <span className="mt-2 block text-sm text-rose-300">{errors.email.message}</span> : null}
        </label>
      </div>
      <label className="block text-sm text-zinc-300">
        <span className="mb-2 block">Message</span>
        <textarea {...register("message")} rows={5} className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none ring-0 transition focus:border-cyan-400" placeholder="Tell me about your project or idea." />
        {errors.message ? <span className="mt-2 block text-sm text-rose-300">{errors.message.message}</span> : null}
      </label>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-zinc-400">{submitted ? "Thanks — your message is queued for review." : "Messages are ready to be stored with your Supabase-backed setup."}</p>
        <button type="submit" disabled={isSubmitting} className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60">
          {isSubmitting ? "Sending..." : "Send message"}
        </button>
      </div>
    </form>
  );
}
