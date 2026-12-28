import CommunityLinksManager from "@/app/admin/CommunityLinksManager";
import { requireAdmin } from "@/lib/auth";
import { getCommunityMenuLinks } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminLinksPage() {
  await requireAdmin();
  const links = await getCommunityMenuLinks();

  return (
    <section className="mx-auto w-full max-w-6xl space-y-2 py-4">
      <p className="text-xs font-black uppercase tracking-[0.3em] text-[#F839A9]">Admin Settings</p>
      <h1 className="text-3xl font-black text-stone-950">Navigation Links</h1>
      <p className="max-w-3xl text-sm leading-6 text-stone-600">
        Manage the links available in the community header and sidebar. This page is separate from the dashboard feed.
      </p>
      <CommunityLinksManager initialLinks={links} />
    </section>
  );
}
