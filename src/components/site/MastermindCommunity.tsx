"use client";

import { useAuth } from "@/lib/auth";
import { useLang } from "@/lib/lang";
import { MASTERMIND_COMMUNITY } from "@/lib/links";

/* "Join the TICAI Mastermind announcements community" — shown only to Mastermind (₹4999)
 * members. `note` adds the "courses open soon" line used on the locked course pages. */
export function MastermindCommunity({ note = false, className = "" }: { note?: boolean; className?: string }) {
  const { t, lang } = useLang();
  const { plan } = useAuth();
  if (plan !== "course") return null;
  return (
    <div className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#25D366]/40 bg-[#25D366]/8 p-5 ${className}`}>
      <div className="min-w-0 flex-1">
        <p lang={lang} className="font-telugu font-semibold text-ink-900">
          {note
            ? t("🔒 Courses are locked for now and will open here soon.", "🔒 Courses ప్రస్తుతం లాక్ అయ్యాయి, త్వరలో ఇక్కడ open అవుతాయి.")
            : t("TICAI Mastermind announcements community", "TICAI Mastermind announcements community")}
        </p>
        <p lang={lang} className="mt-1 font-telugu text-sm leading-relaxed text-ink-600">
          {t("Join the Mastermind WhatsApp community — course openings, live session dates and recordings are announced there first.",
             "Mastermind WhatsApp community లో join అవ్వండి — courses open అయ్యేది, live sessions, recordings అక్కడే ముందుగా చెప్తాం.")}
        </p>
      </div>
      <a href={MASTERMIND_COMMUNITY} target="_blank" rel="noopener noreferrer" lang={lang}
        className="focus-ring inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1ebe5a]">
        {t("Join on WhatsApp", "WhatsApp లో join అవ్వండి")} ↗
      </a>
    </div>
  );
}
