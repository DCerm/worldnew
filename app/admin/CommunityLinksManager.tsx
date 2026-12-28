"use client";

import { useState } from "react";
import type { CommunityMenuLink } from "@/lib/data";
import { saveCommunityMenuLinksAction } from "@/app/actions";
import FormSubmitButton from "@/app/ui/form-submit-button";

export default function CommunityLinksManager({ initialLinks }: { initialLinks: CommunityMenuLink[] }) {
  const [links, setLinks] = useState(initialLinks);
  const patch = (index: number, updates: Partial<CommunityMenuLink>) => setLinks((current) => current.map((link, i) => i === index ? { ...link, ...updates } : link));
  return (
    <form action={saveCommunityMenuLinksAction} className="mt-8 space-y-5 rounded-3xl border border-[#ffd1e9] bg-white p-5 shadow-sm">
      <div><h2 className="text-xl font-black">Navigation links</h2><p className="mt-1 text-sm text-stone-600">Choose which links appear in the community header and sidebar. Add internal paths or secure https links.</p></div>
      <input type="hidden" name="links" value={JSON.stringify(links)} />
      <div className="space-y-3">
        {links.map((link, index) => <div key={`${index}-${link.href}`} className="grid gap-2 rounded-2xl border border-stone-200 p-3 md:grid-cols-[1fr_2fr_auto_auto_auto] md:items-center">
          <input aria-label="Link name" value={link.label} onChange={(event) => patch(index, { label: event.target.value })} placeholder="Link name" className="rounded-xl border border-stone-200 px-3 py-2 text-sm" />
          <input aria-label="Link URL" value={link.href} onChange={(event) => patch(index, { href: event.target.value })} placeholder="/path or https://..." className="rounded-xl border border-stone-200 px-3 py-2 text-sm" />
          <label className="flex items-center gap-2 text-xs font-semibold"><input type="checkbox" checked={link.showHeader} onChange={(event) => patch(index, { showHeader: event.target.checked })} className="accent-[#F839A9]" /> Header</label>
          <label className="flex items-center gap-2 text-xs font-semibold"><input type="checkbox" checked={link.showSidebar} onChange={(event) => patch(index, { showSidebar: event.target.checked })} className="accent-[#F839A9]" /> Sidebar</label>
          <button type="button" onClick={() => setLinks((current) => current.filter((_, i) => i !== index))} className="rounded-full px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50">Remove</button>
        </div>)}
      </div>
      <div className="flex flex-wrap gap-3"><button type="button" onClick={() => setLinks((current) => [...current, { label: "New link", href: "/", showHeader: false, showSidebar: false }])} disabled={links.length >= 40} className="rounded-full border border-[#ffd1e9] px-4 py-2 text-sm font-bold text-[#F839A9] disabled:opacity-50">Add link</button><FormSubmitButton idleLabel="Save links" pendingLabel="Saving..." className="rounded-full bg-[#F839A9] px-5 py-2 text-sm font-bold text-white" /></div>
    </form>
  );
}
