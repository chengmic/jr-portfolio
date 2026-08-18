import Link from "next/link";

const navLinks = [
    { href: "/", label: "Home"},
    { href: "#about", label: "About"},
    { href: "#work", label: "Work"},
    { href: "#contact", label: "Contact"},
];

export default function Navbar() {
    return(
        <header className="sticky top-0 z-50 w-full border-b border-slate-900 bg-slate-500 backdrop-blur-md">
           <div className="mx-auto flex h-16 items-center justify-between px-6">
                <Link href="/" className="text-xl font-bold tracking-tight text-slate-900 hover:opacity-80 transition-opacity">
                    Joseph Roseberry
                </Link>

                <nav className="flex items-center gap-6 text-lg font-medium text-slate-900">
                    {navLinks.map((link) => (
                        <Link
                        key={link.href}
                        href={link.href}
                        className="hover:text-slate-950 transition-color"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    );
}