import { t } from '../../data/constants';
import type { Constraints, FormState, Limits, OptionItem } from '../../types/config';
import SelectionCard from '../ui/SelectionCard';

interface AdminSchriftzugDefaultsProps {
  form: FormState;
  set: <K extends keyof FormState>(key: K, val: FormState[K]) => void;
  setFormDefaults: React.Dispatch<React.SetStateAction<Partial<FormState>>>;
  constr: Constraints;
  limits: Limits;
  schriftartenItems: OptionItem[];
}

export default function AdminSchriftzugDefaults({ form, set, setFormDefaults, constr, limits, schriftartenItems }: AdminSchriftzugDefaultsProps) {
  const setDefault = <K extends keyof FormState>(key: K, val: FormState[K]) => {
    set(key, val);
    setFormDefaults(prev => ({ ...prev, [key]: val }));
  };
  return (
    <div className="flex flex-col gap-3">
      <div className="p-4 bg-field border border-border rounded">
        <label className="block text-sm font-semibold mb-1.5 text-text">Standard-Schriftzug</label>
        <input type="text" maxLength={30} placeholder={"z.B. Willkommen, Familie M\u00FCller \u2026"} value={form.schriftzug}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDefault("schriftzug", e.target.value)}
          className={`w-full h-[50px] px-3.5 text-base font-body text-text bg-field border rounded-sm text-center tracking-[0.06em] font-semibold ${limits.textTooLong ? 'border-error' : 'border-border'}`} />
        <div className={`text-[11px] mt-1.5 text-center ${limits.textTooLong ? 'text-error' : 'text-muted'}`}>
          {limits.textTooLong
            ? `Zu lang für ${constr.MAX_W} cm Breite \u2013 max. ${limits.maxLetters} Buchstaben (ohne Leerzeichen)`
            : `${limits.letters} / ${limits.maxLetters} Buchstaben \u00B7 Breite min. ${limits.minW} cm`}
        </div>

        <div className="mt-5">
          <label className="block text-sm font-semibold mb-1.5 text-text">Standard-Schriftart</label>
          <div className="text-[11px] text-muted mb-2">{schriftartenItems.filter(i => i.enabled).length} von {schriftartenItems.length} für Kunden sichtbar</div>
          <div className="flex flex-col gap-1.5">
            {schriftartenItems.map((f) => {
              const on = form.schriftart === f.value;
              return (
                <div key={f.value} className={`transition-opacity duration-200 ${f.enabled ? '' : 'opacity-40'}`}>
                  <SelectionCard selected={on} onClick={() => setDefault("schriftart", f.value)}
                    shade="light" badgeClassName="top-1/2 right-3 -translate-y-1/2"
                    className="flex items-center justify-center w-full px-4 pr-9 py-3.5 text-center">
                    <span className="text-2xl leading-[1.1] tracking-[0.04em] whitespace-nowrap overflow-hidden text-ellipsis max-w-full"
                      style={{ fontFamily: f.meta.family as string, fontWeight: f.meta.weight as number, color: on ? 'var(--color-brand)' : 'var(--color-text)' }}>
                      {form.schriftzug || "Beispiel"}
                    </span>
                  </SelectionCard>
                </div>
              );
            })}
          </div>
        </div>

        {form.schriftzug && form.schriftart && (() => {
          const font = schriftartenItems.find((f) => f.value === form.schriftart);
          return (
            <div className="mt-5">
              <div className="text-[10px] font-bold text-muted tracking-widest uppercase text-center mb-2">Live-Vorschau</div>
              <div className="flex justify-center">
                <svg viewBox="0 0 320 160" className="w-full max-w-[380px] h-auto">
                  <rect x="10" y="62" width="300" height="88" rx="2" fill={t.fieldBg} stroke={t.border} strokeWidth="1" />
                  {[45, 95, 145, 195, 245, 275].map((x, i) => (
                    <g key={i}><line x1={x} y1="72" x2={x} y2="118" stroke={t.border} strokeWidth="2" strokeLinecap="round" /><circle cx={x} cy="120" r="2.5" fill={t.border} /></g>
                  ))}
                  <line x1="16" y1="72" x2="304" y2="72" stroke={t.border} strokeWidth="1" />
                  <text x="160" y="52" textAnchor="middle" fontSize="32" fontFamily={font?.meta.family as string} fontWeight={font?.meta.weight as number} fill="none" stroke={t.brand} strokeWidth="1.2" letterSpacing=".06em" opacity="0.85">{form.schriftzug.toUpperCase()}</text>
                  <text x="160" y="52" textAnchor="middle" fontSize="32" fontFamily={font?.meta.family as string} fontWeight={font?.meta.weight as number} fill={t.brand} opacity="0.08" letterSpacing=".06em">{form.schriftzug.toUpperCase()}</text>
                  <line x1="10" y1="55" x2="10" y2="62" stroke={t.border} strokeWidth="1" /><line x1="310" y1="55" x2="310" y2="62" stroke={t.border} strokeWidth="1" />
                  <line x1="10" y1="55" x2="30" y2="55" stroke={t.border} strokeWidth="1" /><line x1="290" y1="55" x2="310" y2="55" stroke={t.border} strokeWidth="1" />
                  <line x1="10" y1="150" x2="310" y2="150" stroke={t.border} strokeWidth="1" />
                </svg>
              </div>
              <div className="text-center mt-1.5 text-[11px] text-muted">Schrift: {font?.label} · Die Kontur wird aus Holz gefräst</div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
