import { useWizard } from "../../context/WizardContext";
import { schriftarten, t } from "../../data/constants";
import Fade from "../ui/Fade";
import SelectionCard from "../ui/SelectionCard";

export default function StepBergMotiv() {
  const { form, set, errors, activeBerge, bergDisplay } = useWizard();

  return (
    <>
      <Fade><div className="p-5 bg-field border border-border rounded-[4px]">
        <div role="radiogroup" aria-label="Berg auswählen" aria-required="true">
          <div className="block text-sm font-semibold mb-2 text-text" aria-hidden="true">Berg ausw{"ä"}hlen <span className="text-error">*</span></div>
          <div className="grid grid-cols-2 gap-3 mt-2.5 cq-berg-3 cq-berg-4">
            {activeBerge.map((b) => {
              const on = form.berg === b.value;
              const lf = bergDisplay.labelFont ? schriftarten.find((f) => f.value === bergDisplay.labelFont) : null;
              return (
                <SelectionCard key={b.value} selected={on} onClick={() => set("berg", b.value)}
                  role="radio" aria-checked={on}
                  shade="light" className="flex flex-col items-center gap-1.5 py-3.5 px-2.5 text-center">
                  <svg aria-hidden="true" viewBox="0 0 100 70" className="w-full h-11" preserveAspectRatio="none">
                    <path d={b.path as string} fill={bergDisplay.mode === "clean" ? "none" : (on ? "rgba(31,59,49,.1)" : "rgba(200,197,187,.15)")} stroke={on ? t.brand : t.muted} strokeWidth={on ? "2" : "1.2"} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {bergDisplay.showName && <span className={`text-xs font-bold ${on ? 'text-brand' : 'text-text'}`} style={{ fontFamily: (lf?.family as string) || "inherit" }}>{b.label}</span>}
                  {(bergDisplay.showHeight || bergDisplay.showRegion) && <span className="text-[10px] text-muted">{[bergDisplay.showHeight && (b.hoehe as string), bergDisplay.showRegion && (b.region as string)].filter(Boolean).join(" \u00B7 ")}</span>}
                </SelectionCard>
              );
            })}
          </div>
        </div>
      </div></Fade>

      {errors.berg && <p role="alert" className="text-sm text-error text-center mt-3">Bitte w{"\u00E4"}hle einen Berg.</p>}
    </>
  );
}
