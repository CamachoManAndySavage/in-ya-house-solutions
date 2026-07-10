const services = [
  "Free estimates",
  "In-home PC and Mac troubleshooting",
  "Wi-Fi setup and whole-home coverage optimization",
  "Router and modem installation",
  "Network security and guest Wi-Fi setup",
  "Smart TVs, cameras, doorbells, and streaming devices",
  "New computer, phone, and tablet setup",
  "Virus removal and performance optimization",
  "Data backup setup",
  "Printer and scanner setup",
  "Home office setup",
  "Basic technology and cybersecurity training",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <nav className="sticky top-0 z-50 bg-[#006BB6] text-white shadow-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="text-lg font-black text-[#F58426] sm:text-2xl">
            In-Ya-House Solutions
          </a>

          <div className="flex gap-4 text-sm font-bold sm:gap-7 sm:text-base">
            <a href="#services" className="transition hover:text-[#F58426]">
              Services
            </a>
            <a href="#about" className="transition hover:text-[#F58426]">
              About
            </a>
            <a href="#contact" className="transition hover:text-[#F58426]">
              Contact
            </a>
          </div>
        </div>
      </nav>

      <section className="bg-[#006BB6] px-6 py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#F58426]">
              Local In-Home Technology Support
            </p>

            <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-6xl">
              Reliable technology help, right in your house.
            </h1>

            <p className="mt-6 max-w-2xl text-lg text-blue-100 sm:text-xl">
              Friendly, straightforward help with computers, Wi-Fi, smart-home
              devices, home networks, security, and everyday technology
              problems.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="rounded-lg bg-[#F58426] px-6 py-3 text-center font-bold text-white transition hover:bg-orange-600"
              >
                Get a Free Estimate
              </a>

              <a
                href="#services"
                className="rounded-lg border-2 border-white px-6 py-3 text-center font-bold text-white transition hover:bg-white hover:text-[#006BB6]"
              >
                View Services
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <img
              src="/logo.jpeg"
              alt="In-Ya-House Solutions logo"
              className="w-full max-w-sm rounded-3xl bg-white p-4 shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-bold uppercase tracking-widest text-[#F58426]">
            What We Do
          </p>

          <h2 className="mt-2 text-3xl font-black text-[#006BB6] sm:text-4xl">
            Technology services for your home
          </h2>

          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            From slow Wi-Fi to a new smart-home device, In-Ya-House Solutions
            provides practical support without confusing technical language.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 h-2 w-12 rounded-full bg-[#F58426]" />
                <h3 className="text-lg font-bold text-[#006BB6]">{service}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F58426] px-6 py-12 text-white">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-black">Free estimates available</h2>

          <p className="mx-auto mt-3 max-w-2xl text-lg">
            Tell us what technology problem you are dealing with, and we will
            help determine the best solution.
          </p>

          <a
            href="#contact"
            className="mt-6 inline-block rounded-lg bg-[#006BB6] px-7 py-3 font-bold transition hover:bg-blue-800"
          >
            Request an Estimate
          </a>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 bg-slate-100 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="font-bold uppercase tracking-widest text-[#F58426]">
            About Us
          </p>

          <h2 className="mt-2 text-3xl font-black text-[#006BB6] sm:text-4xl">
            Technology support without the frustration
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-700">
            In-Ya-House Solutions helps homeowners understand, install, secure,
            and troubleshoot the technology they use every day. Our goal is to
            provide honest explanations, practical solutions, and dependable
            service inside your home.
          </p>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-10 rounded-2xl bg-[#006BB6] p-8 text-white shadow-xl sm:p-12 md:grid-cols-2">
          <div>
            <p className="font-bold uppercase tracking-widest text-[#F58426]">
              Contact
            </p>

            <h2 className="mt-2 text-3xl font-black sm:text-4xl">
              Request your free estimate
            </h2>

            <p className="mt-4 text-lg text-blue-100">
              Tell us what technology problem you are experiencing. We will
              review your request and contact you about the best next step.
            </p>

            <div className="mt-8 space-y-3 text-blue-100">
              <p>Serving Mercersburg and surrounding areas</p>
              <p>In-home and remote technology support</p>
              <p>Free estimates available</p>
            </div>
          </div>

          <form action="https://formspree.io/f/xrewnbvy" method="POST" className="space-y-5 rounded-xl bg-white p-6 text-slate-900">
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
              className="w-full rounded-lg bg-[#F58426] px-7 py-3 font-bold text-white transition hover:bg-orange-600"
            >
              Request Free Estimate
            </button>

            <p className="text-center text-sm text-slate-500">
              Your information will only be used to respond to your request.
            </p>
          </form>
        </div>
      </section>

      <footer className="bg-slate-950 px-6 py-8 text-center text-slate-300">
        <p>
          © 2026 In-Ya-House Solutions. Reliable technology help, right in your
          house.
        </p>
      </footer>
    </main>
  );
}
