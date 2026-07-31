import Link from 'next/link'

export default function NotFound() {
    return (
        <div className="min-h-screen bg-[#F8F4EE] flex flex-col items-center justify-center px-4">
            <p className="font-[family-name:var(--font-heading)] text-sm uppercase tracking-widest text-[#C8963A] mb-4">
                404 — Page Not Found
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-6xl text-[#0D0B08] mb-4 text-center">
                This page doesn&apos;t exist.
            </h1>
            <p className="font-[family-name:var(--font-body)] text-[#6B5E4E] text-lg mb-10 text-center max-w-md">
                The page you are looking for may have been moved,
                deleted, or never existed.
            </p>
            <div className="flex gap-4">
                <Link
                    href="/"
                    className="bg-[#C8963A] text-[#0D0B08] px-8 py-3 rounded text-xs font-bold tracking-widest uppercase font-[family-name:var(--font-heading)]"
                >
                    Go Home
                </Link>
                <Link
                    href="/categories/fashion"
                    className="border border-[#0D0B08] text-[#0D0B08] px-8 py-3 rounded text-xs font-bold tracking-widest uppercase font-[family-name:var(--font-heading)]"
                >
                    Browse Products
                </Link>
            </div>
        </div>
    )
}