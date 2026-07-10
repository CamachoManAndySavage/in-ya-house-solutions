"use client";

import { useState, type FormEvent } from "react";

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function EstimateForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(
        "https://formspree.io/f/xrewnbvy",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl bg-white p-8 text-center text-slate-900">
        <h3 className="text-2xl font-bold text-[#006BB6]">
          Request sent!
        </h3>

        <p className="mt-3 text-slate-600">
          Thank you for contacting In-Ya-House Solutions. We’ll respond to your
          free-estimate request soon.
        </p>
      </div>
    );
  }

  return (
    <form
      action="https://formspree.io/f/xrewnbvy"
      method="POST"
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl bg-white p-6 text-slate-900"
    >
      <input
        type="text"
        name="_gotcha"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div>
        <label htmlFor="name" className="mb-2 block font-bold">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="Your name"
          className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#006BB6]"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block font-bold">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#006BB6]"
        />
      </div>

      <div>
        <label htmlFor="phone" className="mb-2 block font-bold">
          Phone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="Your phone number"
          className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#006BB6]"
        />
      </div>

      <div>
        <label htmlFor="location" className="mb-2 block font-bold">
          City or ZIP code
        </label>
        <input
          id="location"
          name="location"
          type="text"
          required
          placeholder="Mercersburg, PA or 17236"
          className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#006BB6]"
        />
      </div>

      <div>
        <label htmlFor="service" className="mb-2 block font-bold">
          Service needed
        </label>
        <select
          id="service"
          name="service"
          required
          defaultValue=""
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-[#006BB6]"
        >
          <option value="" disabled>
            Select a service
          </option>
          <option value="Wi-Fi and network help">
            Wi-Fi and network help
          </option>
          <option value="Device setup">Device setup</option>
          <option value="Technology tutoring">
            Technology tutoring
          </option>
          <option value="Other technology help">
            Other technology help
          </option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block font-bold">
          How can we help?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Describe the technology problem..."
          className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-[#006BB6]"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-lg bg-[#F58426] px-7 py-3 font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting"
          ? "Sending Request..."
          : "Request Free Estimate"}
      </button>

      {status === "error" && (
        <p
          className="text-center text-sm font-semibold text-red-600"
          role="alert"
        >
          Something went wrong. Please check your information and try again.
        </p>
      )}

      <p className="text-center text-sm text-slate-500">
        Your information will only be used to respond to your request.
      </p>
    </form>
  );
}
