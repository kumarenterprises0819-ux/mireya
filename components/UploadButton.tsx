"use client";

import { useRef, useState } from "react";

/** File button that submits its form as soon as a file is chosen. */
export default function UploadButton({ label, accept, name = "file", multiple = false }: { label: string; accept: string; name?: string; multiple?: boolean }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  return (
    <>
      <button
        type="button"
        disabled={busy}
        onClick={() => input.current?.click()}
        className="rounded-md bg-ink px-3 py-1.5 text-[12px] font-semibold uppercase tracking-wide text-white hover:bg-wine disabled:opacity-60"
      >
        {busy ? "Uploading…" : label}
      </button>
      <input
        ref={input}
        type="file"
        name={name}
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={(e) => {
          if (e.target.files?.length) {
            setBusy(true);
            e.target.form?.requestSubmit();
          }
        }}
      />
    </>
  );
}
