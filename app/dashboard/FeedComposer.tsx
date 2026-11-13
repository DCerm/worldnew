"use client";

import { useState } from "react";
import { RiBarChart2Line, RiCloseLine, RiImageAddLine } from "react-icons/ri";

import { addFeedPollOptionsAction, createArtistFeedPostAction } from "@/app/actions";

type ComposerMode = "text" | "poll" | "image";

function Modal({ title, open, onClose, children }: { title: string; open: boolean; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className={`${open ? "flex" : "hidden"} fixed inset-0 z-[100] items-center justify-center bg-stone-950/50 p-4`} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-label={title} className="w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-black text-stone-950">{title}</h2>
          <button type="button" aria-label="Close" onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-stone-100 text-xl text-stone-700 hover:bg-stone-200"><RiCloseLine /></button>
        </div>
        {children}
      </section>
    </div>
  );
}

export function FeedComposer() {
  const [mode, setMode] = useState<ComposerMode>("text");
  const [pollOpen, setPollOpen] = useState(false);
  const [imageOpen, setImageOpen] = useState(false);
  const [optionCount, setOptionCount] = useState(2);

  function closePoll() {
    setPollOpen(false);
    setMode("text");
  }

  function closeImage() {
    setImageOpen(false);
    setMode("text");
  }

  return (
    <form action={createArtistFeedPostAction} encType="multipart/form-data" className="rounded-2xl border border-[#ffd1e9] bg-[#fff8fc] p-4">
      <input type="hidden" name="kind" value={mode} />
      <label htmlFor="artist-feed-body" className="block text-sm font-black">Post an artist update</label>
      <textarea
        id="artist-feed-body"
        name="body"
        required={mode !== "image" && mode !== "poll"}
        rows={3}
        maxLength={5000}
        placeholder={mode === "image" ? "Add a caption (optional)..." : "Share an update with the community..."}
        className="mt-3 w-full resize-y rounded-xl border border-stone-200 bg-white p-3 text-sm outline-none focus:border-[#F839A9]"
      />

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          aria-label="Create a poll"
          title="Create a poll"
          onClick={() => { setMode("poll"); setPollOpen(true); setImageOpen(false); }}
          className="grid h-10 w-10 place-items-center rounded-full border border-stone-200 bg-white text-stone-600 transition hover:border-[#F839A9] hover:text-[#F839A9]"
        >
          <RiBarChart2Line className="text-xl" />
        </button>
        <button
          type="button"
          aria-label="Add an image"
          title="Add an image"
          onClick={() => { setMode("image"); setImageOpen(true); setPollOpen(false); }}
          className="grid h-10 w-10 place-items-center rounded-full border border-stone-200 bg-white text-stone-600 transition hover:border-[#F839A9] hover:text-[#F839A9]"
        >
          <RiImageAddLine className="text-xl" />
        </button>
        <button className="ml-auto rounded-full bg-[#F839A9] px-6 py-2.5 text-sm font-black text-white transition hover:bg-[#db218a]">Post</button>
      </div>

      <Modal title="Create a poll" open={pollOpen} onClose={closePoll}>
          <label className="block text-sm font-bold text-stone-700">Poll question
            <textarea name="pollQuestion" required={pollOpen} rows={3} maxLength={5000} placeholder="Ask your community a question..." className="mt-2 w-full rounded-xl border border-stone-200 p-3 text-sm outline-none focus:border-[#F839A9]" />
          </label>
          <div className="mt-4 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wide text-stone-500">Answer options</p>
            {Array.from({ length: optionCount }, (_, index) => (
              <input
                key={index}
                name="pollOption"
                maxLength={160}
                placeholder={`Option ${index + 1}`}
                className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm focus:border-[#F839A9] focus:outline-none"
              />
            ))}
            {optionCount < 6 ? <button type="button" onClick={() => setOptionCount((count) => Math.min(6, count + 1))} className="text-xs font-black text-[#F839A9]">+ Add option</button> : null}
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <button type="button" onClick={closePoll} className="rounded-full border border-stone-200 px-4 py-2 text-sm font-bold text-stone-700">Cancel</button>
            <button type="button" onClick={() => setPollOpen(false)} className="rounded-full bg-[#F839A9] px-5 py-2 text-sm font-black text-white">Use poll</button>
          </div>
      </Modal>

      <Modal title="Add an image" open={imageOpen} onClose={closeImage}>
          <label className="block rounded-xl border border-dashed border-[#f2a9d0] bg-[#fff8fc] p-5 text-sm font-semibold text-stone-600">
            <span className="mb-2 block">Choose an image (up to 20 MB)</span>
            <input name="imageFile" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" className="block w-full text-xs" />
          </label>
          <div className="mt-5 flex justify-end gap-2">
            <button type="button" onClick={closeImage} className="rounded-full border border-stone-200 px-4 py-2 text-sm font-bold text-stone-700">Cancel</button>
            <button type="button" onClick={() => setImageOpen(false)} className="rounded-full bg-[#F839A9] px-5 py-2 text-sm font-black text-white">Use image</button>
          </div>
      </Modal>
    </form>
  );
}

export function FeedPollEditor({ postId }: { postId: string }) {
  const [open, setOpen] = useState(false);
  const [optionCount, setOptionCount] = useState(1);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="mt-2 text-xs font-black text-[#F839A9]">Edit poll options</button>
      <Modal title="Add options to this poll" open={open} onClose={() => setOpen(false)}>
          <p className="text-sm text-stone-600">New choices will be added without changing existing choices or votes.</p>
          <form action={addFeedPollOptionsAction} className="mt-4 space-y-2">
            <input type="hidden" name="postId" value={postId} />
            {Array.from({ length: optionCount }, (_, index) => (
              <input key={index} name="pollOption" maxLength={160} placeholder={`New option ${index + 1}`} className="w-full rounded-lg border border-stone-200 px-3 py-2 text-sm focus:border-[#F839A9] focus:outline-none" />
            ))}
            {optionCount < 6 ? <button type="button" onClick={() => setOptionCount((count) => Math.min(6, count + 1))} className="text-xs font-black text-[#F839A9]">+ Add another</button> : null}
            <div className="flex justify-end gap-2 pt-3">
              <button type="button" onClick={() => setOpen(false)} className="rounded-full border border-stone-200 px-4 py-2 text-sm font-bold text-stone-700">Cancel</button>
              <button className="rounded-full bg-[#F839A9] px-5 py-2 text-sm font-black text-white">Save options</button>
            </div>
          </form>
      </Modal>
    </>
  );
}
