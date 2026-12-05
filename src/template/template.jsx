import { Outlet, Link } from 'react-router';
export default function Template() {
    return (
        <div className="flex min-h-screen flex-col bg-[#0B1220] text-[#E2E8F0]">
            <header className="flex items-center justify-between border-b border-[#26354B] bg-[#111C2E] px-6 py-4">
                <Link className="flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#55E6C1]" to="/">
                    <img className="h-10 w-10" src="/favicon.svg" alt="" />
                    <span className="font-semibold tracking-wide">Computação Visual</span>
                </Link>
                <div className="flex items-center gap-2">
                    <Link className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-[#1C2A3F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6C1]" to="/">Início</Link>
                    <Link className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-[#1C2A3F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E6C1]" to="https://github.com/richardsan1/richardsan1.github.io" target="_blank" rel="noopener noreferrer">GitHub</Link>
                </div>
            </header>
            <main className="flex flex-1 flex-col items-center  px-6 py-12">
                <Outlet />
            </main>
        </div>
    );
}
