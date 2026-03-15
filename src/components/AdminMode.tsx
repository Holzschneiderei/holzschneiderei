import { lazy, Suspense } from "react";
import { clearProgress } from "../bridge";
import { DEFAULT_FORM, OPTIONAL_STEPS } from "../data/constants";
import AdminBadge from "./ui/AdminBadge";
import { WizardProvider } from "../context/WizardContext";
import PhaseTypen from "./phases/PhaseTypen";
import PhaseWizard from "./phases/PhaseWizard";
import StepAusfuehrung from "./steps/StepAusfuehrung";
import StepBergMotiv from "./steps/StepBergMotiv";
import StepDarstellung from "./steps/StepDarstellung";
import StepExtras from "./steps/StepExtras";
import StepHolzart from "./steps/StepHolzart";
import StepMasse from "./steps/StepMasse";
import StepSchriftzugMotiv from "./steps/StepSchriftzugMotiv";
import type { UseWizardStateReturn } from "../hooks/useWizardState";
import type { UseAdminStateReturn } from "../hooks/useAdminState";
import type { OptionPanelDef, StepDefaultOption } from "./admin/AdminStepOptions";

const AdminGate = lazy(() => import("./admin/AdminGate"));
const AdminHeader = lazy(() => import("./admin/AdminHeader"));
const AdminLayout = lazy(() => import("./admin/AdminLayout"));
const AdminSchriftzugDefaults = lazy(() => import("./admin/AdminSchriftzugDefaults"));
const AdminBergDefaults = lazy(() => import("./admin/AdminBergDefaults"));
const AdminConstraints = lazy(() => import("./admin/AdminConstraints"));
const AdminOptionList = lazy(() => import("./admin/AdminOptionList"));
const AdminDimensions = lazy(() => import("./admin/AdminDimensions"));
const AdminStepOptions = lazy(() => import("./admin/AdminStepOptions"));
const AdminPricing = lazy(() => import("./admin/AdminPricing"));
const AdminProducts = lazy(() => import("./admin/AdminProducts"));
const AdminImportExport = lazy(() => import("./admin/AdminImportExport"));
const AdminFusion = lazy(() => import("./admin/AdminFusion"));
const AdminWithPreview = lazy(() => import("./admin/AdminWithPreview"));
const AdminProduktwahl = lazy(() => import("./admin/AdminProduktwahl"));
const AdminShowroom = lazy(() => import("./admin/AdminShowroom"));
const AdminCarousel = lazy(() => import("./admin/AdminCarousel"));
const FinancialSummary = lazy(() => import("./admin/FinancialSummary"));

interface AdminModeProps {
  ws: UseWizardStateReturn;
  admin: UseAdminStateReturn;
}

export default function AdminMode({ ws, admin }: AdminModeProps) {
  const optionPanels: OptionPanelDef[] = [
    { id: 'holzarten', icon: 'H', label: 'Holzarten', categoryKey: 'holzarten',
      summary: ws.categoryVisibility.holzarten ? `${ws.holzList.activeItems.length} von ${ws.holzList.items.length} aktiv` : "Ausgeblendet",
      content: <AdminOptionList
        items={ws.holzList.items}
        onToggle={ws.holzList.toggleItem}
        onReorder={ws.holzList.reorderItems}
        onAdd={ws.holzList.addItem}
        onRemove={ws.holzList.removeItem}
        onUpdate={ws.holzList.updateItem}
        addPlaceholder="Neue Holzart..."
        renderItem={(item) => (
          <>
            <span className="text-lg leading-none">{item.meta.emoji as string}</span>
            <div className="flex-1 min-w-0">
              <span className="text-[13px] font-bold text-text">{item.label}</span>
              <span className="text-[11px] text-muted ml-1.5">{item.meta.desc as string}</span>
            </div>
          </>
        )}
      /> },
    { id: 'oberflaechen', icon: 'O', label: 'Oberflächen', categoryKey: 'oberflaechen',
      summary: ws.categoryVisibility.oberflaechen ? `${ws.oberflaechenList.activeItems.length} von ${ws.oberflaechenList.items.length} aktiv` : "Ausgeblendet",
      content: <AdminOptionList items={ws.oberflaechenList.items} onToggle={ws.oberflaechenList.toggleItem} onAdd={ws.oberflaechenList.addItem} onRemove={ws.oberflaechenList.removeItem} onUpdate={ws.oberflaechenList.updateItem} onReorder={ws.oberflaechenList.reorderItems} addPlaceholder="Neue Oberfläche..." /> },
    { id: 'extras', icon: 'X', label: 'Extras', categoryKey: 'extras',
      summary: ws.categoryVisibility.extras ? `${ws.extrasList.activeItems.length} von ${ws.extrasList.items.length} aktiv` : "Ausgeblendet",
      content: <AdminOptionList items={ws.extrasList.items} onToggle={ws.extrasList.toggleItem} onAdd={ws.extrasList.addItem} onRemove={ws.extrasList.removeItem} onUpdate={ws.extrasList.updateItem} onReorder={ws.extrasList.reorderItems} addPlaceholder="Neues Extra..." renderMeta={(item) => item.meta?.icon ? <span className="text-sm">{item.meta.icon as string}</span> : null} /> },
    { id: 'haken', icon: '\u{1FA9D}', label: 'Haken', categoryKey: 'haken',
      summary: ws.categoryVisibility.haken !== false ? 'Sichtbar' : 'Ausgeblendet',
      content: <div className="text-[11px] text-muted">Haken-Anzahl wird im Wizard angezeigt, wenn sichtbar.</div> },
    { id: 'hakenMaterialien', icon: 'K', label: 'Hakenmaterial', categoryKey: 'hakenMaterialien',
      summary: ws.categoryVisibility.hakenMaterialien ? `${ws.hakenMatList.activeItems.length} von ${ws.hakenMatList.items.length} aktiv` : "Ausgeblendet",
      content: <AdminOptionList items={ws.hakenMatList.items} onToggle={ws.hakenMatList.toggleItem} onAdd={ws.hakenMatList.addItem} onRemove={ws.hakenMatList.removeItem} onUpdate={ws.hakenMatList.updateItem} onReorder={ws.hakenMatList.reorderItems} addPlaceholder="Neues Material..." /> },
    { id: 'hutablage', icon: 'H', label: 'Hutablage', categoryKey: 'hutablage',
      summary: ws.categoryVisibility.hutablage !== false ? "Sichtbar" : "Ausgeblendet",
      content: <div className="text-[11px] text-muted">Hutablage Ja/Nein wird im Wizard angezeigt, wenn sichtbar.</div> },
    { id: 'dimensionPresets', icon: 'P', label: 'Eingabe & Presets',
      summary: `${Object.keys(ws.dimConfig).length} Felder konfiguriert`,
      content: <AdminDimensions constr={ws.constr} dimConfig={ws.dimConfig} setDim={ws.setDim} addPreset={ws.addPreset} removePreset={ws.removePreset} /> },
    { id: 'darstellungen', icon: 'D', label: 'Darstellungen', categoryKey: 'darstellungen',
      summary: ws.categoryVisibility.darstellungen ? `${ws.darstellungList.activeItems.length} von ${ws.darstellungList.items.length} aktiv` : "Ausgeblendet",
      content: <AdminOptionList items={ws.darstellungList.items} onToggle={ws.darstellungList.toggleItem} onAdd={ws.darstellungList.addItem} onRemove={ws.darstellungList.removeItem} onUpdate={ws.darstellungList.updateItem} onReorder={ws.darstellungList.reorderItems} addPlaceholder="Neue Darstellung..." /> },
    { id: 'schriftzugVorgaben', icon: 'T', label: 'Schriftzug-Vorgaben',
      summary: `Schriftzug: ${ws.form.schriftzug || '(leer)'}`,
      content: <AdminSchriftzugDefaults form={ws.form} set={ws.set} setFormDefaults={ws.setFormDefaults} constr={ws.constr} limits={ws.limits} schriftartenItems={ws.schriftList.items} /> },
    { id: 'schriftarten', icon: 'S', label: 'Schriftarten',
      summary: `${ws.schriftList.activeItems.length} von ${ws.schriftList.items.length} aktiv`,
      content: <AdminOptionList
        items={ws.schriftList.items}
        onToggle={ws.schriftList.toggleItem}
        onReorder={ws.schriftList.reorderItems}
        onAdd={ws.schriftList.addItem}
        onRemove={ws.schriftList.removeItem}
        onUpdate={ws.schriftList.updateItem}
        addPlaceholder="Neue Schriftart..."
        renderItem={(item) => (
          <span className="text-lg" style={{ fontFamily: item.meta.family as string, fontWeight: item.meta.weight as number }}>
            {item.label}
          </span>
        )}
      /> },
    { id: 'berge', icon: 'B', label: 'Berge',
      summary: `${ws.bergList.activeItems.length} von ${ws.bergList.items.length} aktiv`,
      content: <AdminOptionList
        items={ws.bergList.items}
        onToggle={ws.bergList.toggleItem}
        onReorder={ws.bergList.reorderItems}
        onAdd={ws.bergList.addItem}
        onRemove={ws.bergList.removeItem}
        onUpdate={ws.bergList.updateItem}
        addPlaceholder="Neuer Berg..."
        renderItem={(item) => (
          <>
            <svg viewBox="0 0 100 70" className="w-10 h-6 shrink-0" preserveAspectRatio="none">
              <path d={item.meta.path as string} fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <span className="text-[13px] font-bold text-text">{item.label}</span>
            <span className="text-[11px] text-muted">{item.meta.hoehe as string}</span>
          </>
        )}
      /> },
    { id: 'bergVorgaben', icon: 'B', label: 'Berg-Vorgaben',
      summary: `${ws.bergDisplay.mode === "relief" ? "Relief" : "Clean"} · ${ws.bergList.items.find(b => b.value === ws.form.berg)?.label || '(keiner)'}`,
      content: <AdminBergDefaults form={ws.form} set={ws.set} bergeItems={ws.bergList.items} bergDisplay={ws.bergDisplay} setBergDisp={ws.setBergDisp} /> },
  ];

  const stepDefaultOptions: Record<string, StepDefaultOption[]> = {
    holzart: [
      { field: 'holzart', label: 'Holzart', options: ws.holzList.activeItems.map(i => ({ value: i.value, label: i.label })) },
    ],
    ausfuehrung: [
      { field: 'oberflaeche', label: 'Oberfläche', options: ws.oberflaechenList.activeItems.map(i => ({ value: i.value, label: i.label })) },
      { field: 'hakenmaterial', label: 'Material', options: ws.hakenMatList.activeItems.map(i => ({ value: i.value, label: i.label })) },
    ],
    darstellung: [
      { field: 'darstellung', label: 'Darstellung', options: ws.darstellungList.activeItems.map(i => ({ value: i.value, label: i.label })) },
    ],
  };

  const adminSectionContent: Record<string, { title: string; desc: string; content: React.ReactNode; after?: React.ReactNode }> = {
    products: {
      title: "Produkte & Typen", desc: "Produkte aktivieren, gruppieren und Bilder verwalten",
      content: <AdminProducts products={ws.products} setProducts={ws.setProducts} carousel={ws.carousel} />,
    },
    options: {
      title: "Schritte & Optionen", desc: "Wizard-Schritte aktivieren, sortieren und Optionen verwalten",
      content: <AdminStepOptions productStepConfig={ws.productStepConfig} setProductStepConfig={ws.setProductStepConfig} products={ws.products} optionPanels={optionPanels} categoryVisibility={ws.categoryVisibility} onToggleCategory={ws.toggleCategory} onPanelChange={admin.handleOptionPanelChange} texts={ws.texts} setTexts={ws.setTexts} stepDefaultOptions={stepDefaultOptions} />,
    },
    produktwahl: {
      title: "Produktwahl", desc: "Texte auf der Startseite des Konfigurators anpassen",
      content: <AdminProduktwahl texts={ws.texts} setTexts={ws.setTexts} />,
    },
    dimensions: {
      title: "Masse & Grenzen", desc: "Min/Max-Werte und Produktgrenzen",
      content: <AdminConstraints constr={ws.constr} setConstrVal={ws.setConstrVal} limits={ws.limits} />,
    },
    pricing: { title: "Preiskalkulation", desc: "Material-, Arbeits- und Extras-Kosten, Marge", content: <AdminPricing pricing={ws.pricing} setPricing={ws.setPricing} oberflaechenList={ws.oberflaechenList} extrasList={ws.extrasList} hakenMatList={ws.hakenMatList} />, after: <div className="mt-5"><FinancialSummary form={ws.form} pricing={ws.pricing} activeProduct={ws.activeProduct ?? undefined} /></div> },
    showroom: {
      title: "Showroom",
      desc: "Vorkonfigurierte Produkte als CTA-Karten auf der Startseite",
      content: <AdminShowroom showroom={ws.showroom} setShowroom={ws.setShowroom} products={ws.products} carousel={ws.carousel} />,
    },
    carousel: {
      title: "Karussell",
      desc: "Timing, Zoom und Seitenverhältnis der Bild-Karussells",
      content: <AdminCarousel carousel={ws.carousel} setCarousel={ws.setCarousel} />,
    },
    legal: {
      title: "Rechtliches", desc: "Texte auf der Zusammenfassungsseite und Datenschutz",
      content: (() => {
        const s = (ws.texts.summary ?? {}) as Record<string, string>;
        const update = (key: string, value: string) => ws.setTexts(prev => ({ ...prev, summary: { ...prev.summary, [key]: value } }));
        return (
          <div className="flex flex-col gap-3">
            <div>
              <label className="block text-[10px] font-bold text-muted tracking-widest uppercase mb-1">Disclaimer <AdminBadge id="disclaimer" /></label>
              <textarea value={s.disclaimer ?? ''} onChange={(e) => update('disclaimer', e.target.value)}
                placeholder="Unverbindliche Offerte inkl. Visualisierung. Lieferzeit: 4–8 Wochen. Montage schweizweit."
                className="w-full h-16 px-2.5 py-2 text-[11px] font-body text-text bg-field border border-border rounded-sm resize-y" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-muted tracking-widest uppercase mb-1">Preis-Label <AdminBadge id="priceLabel" /></label>
                <input type="text" value={s.priceLabel ?? ''} onChange={(e) => update('priceLabel', e.target.value)} placeholder="Richtpreis"
                  className="w-full h-7 px-2 text-[11px] font-body text-text bg-field border border-border rounded-sm" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-muted tracking-widest uppercase mb-1">Preis-Hinweis <AdminBadge id="priceHint" /></label>
                <input type="text" value={s.priceHint ?? ''} onChange={(e) => update('priceHint', e.target.value)} placeholder="Unverbindlich · Endpreis gemäss Offerte"
                  className="w-full h-7 px-2 text-[11px] font-body text-text bg-field border border-border rounded-sm" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-muted tracking-widest uppercase mb-1">Datenschutz-URL <AdminBadge id="privacyUrl" /></label>
                <input type="text" value={s.privacyUrl ?? ''} onChange={(e) => update('privacyUrl', e.target.value)} placeholder="/datenschutz"
                  className="w-full h-7 px-2 text-[11px] font-body text-text bg-field border border-border rounded-sm" />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-muted tracking-widest uppercase mb-1">Datenschutz-Label <AdminBadge id="privacyLabel" /></label>
                <input type="text" value={s.privacyLabel ?? ''} onChange={(e) => update('privacyLabel', e.target.value)} placeholder="Ich akzeptiere die"
                  className="w-full h-7 px-2 text-[11px] font-body text-text bg-field border border-border rounded-sm" />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-muted tracking-widest uppercase mb-1">Datenschutz-Linktext <AdminBadge id="privacyLinkText" /></label>
              <input type="text" value={s.privacyLinkText ?? ''} onChange={(e) => update('privacyLinkText', e.target.value)} placeholder="Datenschutzerklärung"
                className="w-full h-7 px-2 text-[11px] font-body text-text bg-field border border-border rounded-sm" />
            </div>
          </div>
        );
      })(),
    },
    fusion: { title: "Fusion 360", desc: "Automatische Script-Generierung für die Werkstatt", content: <AdminFusion enabled={ws.fusionEnabled} onToggle={ws.setFusionEnabled} /> },
    importExport: { title: "Import / Export", desc: "Konfiguration als JSON-Datei sichern oder laden", content: <AdminImportExport onExport={ws.configManager.exportParams} onImport={ws.configManager.importParams} /> },
  };

  const previewContent = (
    <WizardProvider value={ws.wizardCtx}>
      <div className="text-xs font-bold tracking-widest uppercase text-muted text-center py-2 bg-[rgba(31,59,49,0.04)]">Kunden-Ansicht</div>
      {admin.previewStepOverride && ws.isAdmin ? (
        <div className="p-3">
          <div className="text-[10px] font-bold tracking-[0.06em] uppercase text-muted text-center mb-3 pb-2 border-b border-border">
            {OPTIONAL_STEPS.find(s => s.id === admin.previewStepOverride)?.icon}{" "}
            {OPTIONAL_STEPS.find(s => s.id === admin.previewStepOverride)?.label || admin.previewStepOverride}
          </div>
          {admin.previewStepOverride === 'schriftzug-motiv' && <StepSchriftzugMotiv />}
          {admin.previewStepOverride === 'berg-motiv' && <StepBergMotiv />}
          {admin.previewStepOverride === 'holzart' && <StepHolzart />}
          {admin.previewStepOverride === 'masse' && <StepMasse />}
          {admin.previewStepOverride === 'ausfuehrung' && <StepAusfuehrung />}
          {admin.previewStepOverride === 'extras' && <StepExtras />}
          {admin.previewStepOverride === 'darstellung' && <StepDarstellung />}
        </div>
      ) : (
        <>
          {ws.phase === "typen" && (
            <div className="p-3">
              <PhaseTypen startWizard={ws.startWizard} startPreset={ws.startPreset} triggerShake={ws.triggerShake} setErrors={ws.setErrors} />
            </div>
          )}
          {ws.phase === "wizard" && (
            <div className="p-3">
              <PhaseWizard
                activeSteps={ws.activeSteps} wizardIndex={ws.wizardIndex} currentStepId={ws.currentStepId}
                setPhase={ws.setPhase} prev={ws.prev} next={ws.next} doSubmit={ws.doSubmit} submitting={ws.submitting} checkoutError={ws.checkoutError}
                navDir={ws.navDir} animKey={ws.animKey} shake={ws.shake}
                setNavDir={ws.setNavDir} setWizardIndex={ws.setWizardIndex} setAnimKey={ws.setAnimKey}
                compact
              />
            </div>
          )}
          {ws.phase === "done" && (
            <div className="text-center p-5">
              <div className="text-4xl mb-3">{"\u2713"}</div>
              <p className="text-[13px] text-muted">Vielen Dank!</p>
              <button className="inline-flex items-center justify-center h-8 px-3 text-[10px] font-body font-bold tracking-normal uppercase rounded-sm cursor-pointer select-none whitespace-nowrap text-text bg-transparent border border-border mt-3" onClick={() => { ws.setPhase("typen"); ws.setForm({ ...DEFAULT_FORM }); ws.setConfigId(null); ws.setCheckoutError(null); ws.setSubmitting(false); clearProgress(); }}>Neu starten</button>
            </div>
          )}
        </>
      )}
    </WizardProvider>
  );

  const section = adminSectionContent[admin.activeAdminSection]!;
  const adminPanel = (
    <AdminLayout activeSection={admin.activeAdminSection} onSectionChange={admin.setActiveAdminSection} summaries={admin.adminSummaries}>
      <div key={admin.activeAdminSection} className="admin-section-animate">
        <div className="admin-section-header">
          <h2 className="admin-section-title">{section.title} <AdminBadge id={admin.activeAdminSection} /></h2>
          <p className="admin-section-desc">{section.desc}</p>
        </div>
        <div className="admin-card">
          {section.content}
        </div>
        {section.after}
      </div>
    </AdminLayout>
  );

  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <AdminGate>
        <div className="wz-shell h-screen flex flex-col bg-[var(--wz-bg,transparent)] text-text overflow-hidden font-body text-base leading-relaxed tracking-[0.06em] antialiased">
          <AdminHeader saveStatus={admin.saveStatus} />
          <AdminWithPreview
            adminContent={adminPanel}
            previewContent={previewContent}
          />
        </div>
      </AdminGate>
    </Suspense>
  );
}
