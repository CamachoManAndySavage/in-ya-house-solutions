export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#006BB6] text-white shadow-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-black text-[#F58426]">
          In-Ya-House Solutions
        </h1>

        <div className="hidden gap-8 font-semibold md:flex">
          <a href="#services" className="hover:text-[#F58426]">
            Services
          </a>

          <a href="#about" className="hover:text-[#F58426]">
            About
          </a>

          <a href="#contact" className="hover:text-[#F58426]">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}