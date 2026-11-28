import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-paper px-6 pt-36 pb-24 text-paper-ink">
      <div className="mx-auto max-w-xl">
        <p className="text-xs font-semibold tracking-[0.22em] text-[#3c5f98] uppercase">404</p>
        <h1 className="mt-4 text-4xl font-medium tracking-tight">This page is not on the site.</h1>
        <p className="mt-4 text-[#3d4860]">The address does not match a published page.</p>
        <Link href="/" className="mt-8 inline-flex h-12 items-center rounded-full bg-[#101624] px-6 text-sm font-semibold text-white">
          Back to home
        </Link>
      </div>
    </div>
  );
}
