
import { ArrowRightIcon, CheckCircle2Icon, Clock3Icon, PackageOpenIcon, ShoppingBagIcon } from "lucide-react";
import { Link } from "react-router-dom";
import AccountShell from "../components/AccountShell";

const MyOrder = () => {
  return (
    <AccountShell active="orders" eyebrow="Your activity" title="My Orders" description="Track your grocery deliveries and quickly revisit everything you have ordered.">
      <section className="grid gap-4 sm:grid-cols-3"><OrderStat icon={<ShoppingBagIcon size={19} />} label="Total orders" value="0" /><OrderStat icon={<Clock3Icon size={19} />} label="In progress" value="0" /><OrderStat icon={<CheckCircle2Icon size={19} />} label="Delivered" value="0" /></section>
      <section className="rounded-2xl border border-app-border bg-white p-6 shadow-sm sm:p-8"><div className="mx-auto flex max-w-md flex-col items-center text-center"><div className="flex size-20 items-center justify-center rounded-full bg-orange-50 text-app-orange"><PackageOpenIcon size={36} /></div><h2 className="mt-5 text-xl font-semibold text-zinc-900">No orders yet</h2><p className="mt-2 text-sm leading-6 text-zinc-500">Your completed and active orders will appear here. Start shopping for fresh groceries today.</p><Link to="/products" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-app-orange px-5 py-3 text-sm font-semibold text-white hover:bg-app-orange-dark">Browse products <ArrowRightIcon size={16} /></Link></div></section>
    </AccountShell>
  )
}

const OrderStat = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => <div className="rounded-2xl border border-app-border bg-white p-5 shadow-sm"><div className="flex items-center gap-3 text-app-green"><span className="flex size-9 items-center justify-center rounded-xl bg-green-50">{icon}</span><span className="text-sm text-zinc-500">{label}</span></div><p className="mt-4 text-2xl font-bold text-zinc-900">{value}</p></div>

export default MyOrder
