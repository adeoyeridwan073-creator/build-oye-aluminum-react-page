import { ROOFING, type RoofingProduct } from "../data";
import { useLanguage } from "../i18n";
import Icon from "./Icon";

export default function Roofing({ onEstimate }: { onEstimate: (product: RoofingProduct) => void }) {
  const { t } = useLanguage();
  return (
    <section id="roofing" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="max-w-2xl">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-(--accent)">{t("Roofing sheets")}</p>
        <h2 className="font-display text-4xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl">{t("Aluminium roofing, priced by the square metre.")}</h2>
        <p className="mt-5 max-w-xl leading-7 text-(--muted)">{t("Pick a profile, enter your roof area and see an estimate straight away.")}</p>
      </div>
      <div className="mt-12 grid border-t border-(--line) md:grid-cols-3">
        {ROOFING.map((item) => (
          <article key={item.name} className="flex flex-col border-b border-(--line) py-7 md:border-r md:px-7 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
            <h3 className="font-display text-2xl font-semibold tracking-tight">{item.name}</h3>
            <p className="mt-3 flex-1 leading-7 text-(--muted)">{t(item.text)}</p>
            <a href="#estimate" onClick={() => onEstimate(item.name)} aria-label={`${t("Estimate the cost")}: ${item.name}`} className="mt-6 inline-flex min-h-11 items-center gap-3 self-start text-sm font-semibold underline decoration-(--accent) underline-offset-4">
              {t("Estimate the cost")} <Icon name="arrow" className="h-4 w-4 text-(--accent)" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
