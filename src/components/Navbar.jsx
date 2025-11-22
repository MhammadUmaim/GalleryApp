export default function Navbar() {
  return (
    <nav className="w-full bg-black text-white py-4 px-6 flex items-center justify-between shadow-md">
      <h1 className="text-xl font-semibold tracking-wide">
        My Gallery
      </h1>

      <ul className="hidden md:flex items-center gap-6 text-sm">
        <li className="cursor-pointer hover:text-gray-300">Home</li>
        <li className="cursor-pointer hover:text-gray-300">Collections</li>
        <li className="cursor-pointer hover:text-gray-300">About</li>
      </ul>

      <button className="md:hidden text-white text-2xl">
        ☰
      </button>
    </nav>
  );
}
