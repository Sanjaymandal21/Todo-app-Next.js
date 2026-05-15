import Link from "next/link";

function Navbar() {
  return (
    <nav className="bg-black text-white p-4">
      
      <div className="flex justify-center gap-10 text-lg font-semibold">
        
        <Link href="/">
          Home
        </Link>

        <Link href="/about">
          About
        </Link>

        <Link href="/todo">
          Todo
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;