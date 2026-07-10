import EstimateForm from "./EstimateForm";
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
            About Me
          </p>

          <h2 className="mt-2 text-3xl font-black text-[#006BB6] sm:text-4xl">
            Technology help from someone who actually listens
          </h2>

          <div className="mt-6 max-w-4xl space-y-5 text-lg leading-8 text-slate-700">
            <p>
              In-Ya-House Solutions was founded by Andrew Camacho to provide
              straightforward, reliable technology help without confusing
              instructions, unnecessary upgrades, or expensive service calls.
            </p>

            <p>
              Andrew has earned the Google IT Support Professional Certificate
              and continues to build his skills in networking, computer systems,
              and cybersecurity. He takes a patient, hands-on approach and
              explains technology in plain language.
            </p>

            <p>
              Whether you need help improving your Wi-Fi, setting up a new
              device, troubleshooting a home network, or learning how to use
              your technology, In-Ya-House Solutions is here to help.
            </p>

            <p>
              Based in Mercersburg, Pennsylvania, Andrew serves local homes and
              small businesses with personalized support, honest
              recommendations, and free estimates.
            </p>
          </div>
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

          <EstimateForm />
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
