import { ArrowLeftIcon, ChevronRightIcon, MapPinIcon, PackageIcon, UserIcon } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

type AccountSection = "profile" | "orders" | "addresses";

const navigation = [
    { key: "profile" as const, label: "My Profile", to: "/profile", icon: UserIcon },
    { key: "orders" as const, label: "My Orders", to: "/orders", icon: PackageIcon },
    { key: "addresses" as const, label: "My Addresses", to: "/addresses", icon: MapPinIcon },
];

const AccountShell = ({ active, title, eyebrow, description, children }: { active: AccountSection; title: string; eyebrow: string; description: string; children: React.ReactNode }) => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-app-cream py-8 sm:py-10">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <header className="mb-7 overflow-hidden rounded-3xl bg-app-green px-5 py-6 text-white shadow-lg sm:px-8 sm:py-7">
                    <div className="flex items-center gap-3">
                        <button onClick={() => navigate(-1)} className="rounded-xl border border-white/20 bg-white/10 p-2.5 text-white hover:bg-app-orange" aria-label="Go back"><ArrowLeftIcon size={18} /></button>
                        <div><p className="text-sm text-orange-200">{eyebrow}</p><h1 className="text-2xl font-bold sm:text-3xl">{title}</h1></div>
                    </div>
                    <p className="mt-5 max-w-xl text-sm leading-6 text-white/75">{description}</p>
                </header>

                <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
                    <aside className="h-fit rounded-2xl border border-app-border bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-3 rounded-2xl bg-orange-50 p-4"><div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-app-orange text-xl font-bold text-white">N</div><div className="min-w-0"><p className="truncate font-semibold text-zinc-900">Nikal Prajapati</p><p className="truncate text-xs text-zinc-500">nikal@example.com</p></div></div>
                        <div className="my-5 border-t border-app-border" />
                        <nav className="space-y-1">{navigation.map(({ key, label, to, icon: Icon }) => <Link key={key} to={to} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${active === key ? "bg-app-green font-semibold text-white shadow-sm" : "text-zinc-600 hover:bg-orange-50 hover:text-app-orange"}`}><Icon size={17} />{label}{active !== key && <ChevronRightIcon className="ml-auto" size={15} />}</Link>)}</nav>
                    </aside>
                    <main className="min-w-0 space-y-6">{children}</main>
                </div>
            </div>
        </div>
    );
};

export default AccountShell;