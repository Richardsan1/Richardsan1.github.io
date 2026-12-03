import { Outlet, Link } from 'react-router';
export default function Template() {
    return (
        <div className="flex min-h-screen flex-col bg-[#D9D1C6] text-[#493F37]">
            <header className="flex items-center justify-between border-b border-[#CCBAA6] bg-[#E0CDBE] px-6 py-4">
                <div>
                    <label className="font-semibold">Logo</label>
                </div>
                <div className="flex items-center gap-2">
                    <Link className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-[#CCBAA6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A39082]" to="/">Inicio</Link>
                    <Link className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-[#CCBAA6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A39082]" to="/">Capitulos</Link>
                    <Link className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-[#CCBAA6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A39082]" to="/blog1">?</Link>
                </div>
            </header>
            <main className="flex flex-1 flex-col items-center  px-6 py-12">
                <Outlet />
            </main>
        </div>
    );
}
