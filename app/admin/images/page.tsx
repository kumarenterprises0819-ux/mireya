import { SLOT_GROUPS, getSiteImages } from "@/lib/site-images";
import { uploadSiteImage, clearSiteImage } from "./actions";
import UploadButton from "@/components/UploadButton";

export const dynamic = "force-dynamic";

export default async function ImagesPage() {
  const slots = await getSiteImages();

  return (
    <div>
      <h1 className="font-heading text-[34px] font-semibold leading-none tracking-heading text-rose">Site images</h1>
      <p className="mt-1 max-w-2xl text-[14px] font-medium text-ink/60">
        Pick a file for any slot and it goes live within a minute. Keep photos under 2 MB (JPG or WebP) and videos under 3 MB (MP4). The size next to each slot is the shape it&apos;s shown at.
      </p>

      {SLOT_GROUPS.map((g) => (
        <section key={g.title} className="mt-10">
          <h2 className="font-heading text-[26px] font-semibold tracking-heading text-rose">{g.title}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {g.slots.map((s) => {
              const url = slots[s.key];
              return (
                <div key={s.key} className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm">
                  <div className="h-24 w-20 shrink-0 overflow-hidden rounded-md bg-linen">
                    {url ? (
                      s.video ? (
                        <video src={url} muted playsInline className="h-full w-full object-cover" />
                      ) : (
                        <img src={url} alt="" className="h-full w-full object-cover" />
                      )
                    ) : (
                      <div className="grid h-full w-full place-items-center text-[11px] font-semibold uppercase tracking-wide text-rose/60">Empty</div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-semibold">{s.label}</p>
                    <p className="text-[12px] font-medium text-ink/55">{s.hint}</p>
                    <form action={uploadSiteImage} className="mt-2.5">
                      <input type="hidden" name="key" value={s.key} />
                      <UploadButton label={url ? "Replace" : "Upload"} accept={s.video ? "video/mp4,video/webm" : "image/*,.gif"} />
                    </form>
                    {url && (
                      <form action={clearSiteImage} className="mt-1.5">
                        <input type="hidden" name="key" value={s.key} />
                        <button className="text-[12px] font-semibold text-ink/50 underline-offset-2 hover:text-rose hover:underline">Remove</button>
                      </form>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
