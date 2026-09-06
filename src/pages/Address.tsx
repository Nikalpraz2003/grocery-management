
import { FormEvent, useState } from "react";
import { CheckIcon, HomeIcon, MapPinIcon, PlusIcon, Trash2Icon, XIcon } from "lucide-react";
import { toast } from "react-hot-toast";
import AccountShell from "../components/AccountShell";

type SavedAddress = {
  id: number;
  label: string;
  recipient: string;
  address: string;
  city: string;
  phone: string;
  isDefault?: boolean;
};

const STORAGE_KEY = "pasalmandu-saved-addresses";

const DEFAULT_ADDRESSES: SavedAddress[] = [
  {
    id: 1,
    label: "Home",
    recipient: "Nikal Prajapati",
    address: "Kathmandu, Bagmati Province",
    city: "Nepal",
    phone: "98XXXXXXXX",
    isDefault: true,
  },
];

const emptyForm = { label: "Home", recipient: "", address: "", city: "", phone: "" };

const Address = () => {
  const [addresses, setAddresses] = useState<SavedAddress[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_ADDRESSES;
    } catch {
      return DEFAULT_ADDRESSES;
    }
  });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const openForm = () => {
    setForm(emptyForm);
    setIsFormOpen(true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const newAddress: SavedAddress = {
      id: Date.now(),
      ...form,
      isDefault: addresses.length === 0,
    };
    const updatedAddresses = [...addresses, newAddress];
    setAddresses(updatedAddresses);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedAddresses));
    setIsFormOpen(false);
    toast.success("Address added successfully.");
  };

  const handleDelete = (id: number) => {
    const updatedAddresses = addresses.filter((address) => address.id !== id);
    if (updatedAddresses.length > 0 && !updatedAddresses.some((address) => address.isDefault)) {
      updatedAddresses[0].isDefault = true;
    }
    setAddresses(updatedAddresses);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedAddresses));
    toast.success("Address removed.");
  };

  return (
    <AccountShell active="addresses" eyebrow="Delivery details" title="My Addresses" description="Save your favorite delivery locations so checkout stays quick and convenient.">
      <section className="rounded-2xl border border-app-border bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div><h2 className="text-lg font-semibold text-zinc-900">Saved addresses</h2><p className="mt-1 text-sm text-zinc-500">Choose where your groceries should be delivered.</p></div>
          <button onClick={openForm} className="inline-flex items-center gap-2 rounded-xl bg-app-orange px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-app-orange-dark"><PlusIcon size={17} /> Add address</button>
        </div>
        <div className="space-y-4">
          {addresses.map((savedAddress) => (
            <div key={savedAddress.id} className="rounded-2xl border-2 border-app-orange/30 bg-orange-50/60 p-4 sm:p-5"><div className="flex items-start gap-4"><div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-app-orange shadow-sm"><HomeIcon size={21} /></div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold text-zinc-900">{savedAddress.label}</h3>{savedAddress.isDefault && <span className="inline-flex items-center gap-1 rounded-full bg-app-green px-2.5 py-1 text-[11px] font-semibold text-white"><CheckIcon size={12} /> Default</span>}</div><p className="mt-2 text-sm leading-6 text-zinc-600">{savedAddress.recipient}<br />{savedAddress.address}<br />{savedAddress.city}<br />{savedAddress.phone}</p></div><button onClick={() => handleDelete(savedAddress.id)} className="rounded-lg p-2 text-zinc-400 transition hover:bg-white hover:text-red-500" aria-label={`Delete ${savedAddress.label} address`}><Trash2Icon size={18} /></button></div></div>
          ))}
        </div>
      </section>
      {isFormOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/40 p-4" role="dialog" aria-modal="true" aria-labelledby="add-address-title"><div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:p-6"><div className="mb-5 flex items-start justify-between gap-4"><div><p className="text-sm text-app-orange">Delivery details</p><h2 id="add-address-title" className="text-xl font-bold text-zinc-900">Add a new address</h2></div><button type="button" onClick={() => setIsFormOpen(false)} className="rounded-lg p-2 text-zinc-500 hover:bg-orange-50 hover:text-app-orange" aria-label="Close add address form"><XIcon size={19} /></button></div><form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2"><label><span className="mb-1.5 block text-sm font-medium text-zinc-700">Address label</span><select required value={form.label} onChange={(event) => setForm({ ...form, label: event.target.value })} className="w-full rounded-xl border border-app-border px-3 py-2.5 text-sm outline-none focus:border-app-green"><option>Home</option><option>Work</option><option>Other</option></select></label><label><span className="mb-1.5 block text-sm font-medium text-zinc-700">Recipient name</span><input required value={form.recipient} onChange={(event) => setForm({ ...form, recipient: event.target.value })} className="w-full rounded-xl border border-app-border px-3 py-2.5 text-sm outline-none focus:border-app-green" /></label><label className="sm:col-span-2"><span className="mb-1.5 block text-sm font-medium text-zinc-700">Street address</span><input required value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} placeholder="Street, area, or landmark" className="w-full rounded-xl border border-app-border px-3 py-2.5 text-sm outline-none focus:border-app-green" /></label><label><span className="mb-1.5 block text-sm font-medium text-zinc-700">City / province</span><input required value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} className="w-full rounded-xl border border-app-border px-3 py-2.5 text-sm outline-none focus:border-app-green" /></label><label><span className="mb-1.5 block text-sm font-medium text-zinc-700">Phone number</span><input required value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} className="w-full rounded-xl border border-app-border px-3 py-2.5 text-sm outline-none focus:border-app-green" /></label><div className="flex justify-end gap-3 pt-2 sm:col-span-2"><button type="button" onClick={() => setIsFormOpen(false)} className="rounded-xl border border-app-border px-4 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-50">Cancel</button><button type="submit" className="rounded-xl bg-app-green px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90">Save address</button></div></form></div></div>}
      <section className="rounded-2xl border border-app-border bg-white p-5 shadow-sm sm:p-6"><div className="flex items-start gap-3"><div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-app-green"><MapPinIcon size={19} /></div><div><h2 className="font-semibold text-zinc-900">Delivery made simple</h2><p className="mt-1 text-sm leading-6 text-zinc-500">Add work, family, or other locations to switch addresses easily during checkout.</p></div></div></section>
    </AccountShell>
  )
}

export default Address
