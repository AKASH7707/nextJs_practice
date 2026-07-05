import Link from "next/link";

export default function Navbar() {
  return (
    <>
      <header className="bg-gray-400 p-3">
        <nav className="flex justify-center gap-10 text-2xl">
            <Link href={'/'} >Home</Link>
            <Link href={'/about'} >About</Link>
            <Link href={'/contact'} >Contact</Link>
            <Link href={'/products'} >Products</Link>
        </nav>
      </header>
    </>
  );
}
