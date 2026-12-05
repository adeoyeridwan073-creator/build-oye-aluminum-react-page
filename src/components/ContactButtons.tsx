import { PHONE_NUMBER, whatsappUrl } from "../config";
import { useLanguage } from "../i18n";
import BrandIcon from "./BrandIcon";
import Icon from "./Icon";

/** Always-visible contact options: a bottom bar on phones, a floating button on larger screens. */
export default function ContactButtons() {
  const { t } = useLanguage();
  const href = whatsappUrl("Hello OYE Aluminum, I would like to ask about a project.");

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-(--line) bg-(--paper) pb-[env(safe-area-inset-bottom)] md:hidden">
        <a href={`tel:${PHONE_NUMBER}`} className="flex min-h-14 items-center justify-center gap-2 text-sm font-semibold text-(--ink)">
          <Icon name="phone" className="h-5 w-5" /> {t("Call us")}
        </a>
        <a href={href} target="_blank" rel="noreferrer" style={{ color: "#fff" }} className="flex min-h-14 items-center justify-center gap-2 bg-[#0b7a4b] text-sm font-semibold">
          <BrandIcon name="whatsapp" className="h-7 w-7" /> WhatsApp
        </a>
      </div>
      <a href={href} target="_blank" rel="noreferrer" style={{ color: "#fff" }} className="fixed bottom-6 right-6 z-40 hidden min-h-14 items-center gap-2 rounded-full bg-[#0b7a4b] px-6 text-sm font-semibold shadow-lg transition-colors hover:bg-[#08623c] md:inline-flex">
        <BrandIcon name="whatsapp" className="h-7 w-7" /> {t("Chat on WhatsApp")}
      </a>
    </>
  );
}
