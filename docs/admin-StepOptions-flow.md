# Admin Step-Options — Wizard Configuration Flow

> What can an admin configure for each wizard step (top → bottom)?

## Overview

The **AdminStepOptions** panel gives the admin full control over the wizard experience per product. Steps are displayed in a vertical flowchart. Optional steps can be toggled, reordered (drag-and-drop), and expanded to reveal nested option panels. Fixed steps (`kontakt`, `uebersicht`) are always present at the end and cannot be disabled or moved.

---

## High-Level Flow

```mermaid
flowchart TD
    PRODUCT[/"🏷 Produkt auswählen (Tabs)"\]
    PRODUCT --> FLOWCHART

    subgraph FLOWCHART["Schritt-Ablaufdiagramm (pro Produkt)"]
        direction TB
        SCHRIFTZUG["✏️ Schriftzug"]
        BERG["⛰️ Bergmotiv"]
        HOLZART["🪵 Holzart"]
        MASSE["📐 Abmessungen"]
        AUSF["✨ Ausführung"]
        EXTRAS["🎛 Extras & Wünsche"]
        DARST["🖼 Darstellung"]
        KONTAKT["📋 Kontakt"]
        UEBER["✓ Absenden"]

        SCHRIFTZUG --> BERG --> HOLZART --> MASSE --> AUSF --> EXTRAS --> DARST --> KONTAKT --> UEBER
    end

    style KONTAKT stroke-dasharray:5 5
    style UEBER stroke-dasharray:5 5
```

> Dashed borders = fixed steps (always present, not configurable here).

---

## Per-Step Admin Controls

Every **optional** step exposes the following controls:

```mermaid
flowchart LR
    STEP["Optional Step"]
    STEP --> EYE["👁 Sichtbar / Ausgeblendet"]
    STEP --> DRAG["⠿ Drag & Drop — Reihenfolge"]
    STEP --> EXPAND["▸ Aufklappen → Option-Panels"]
    STEP --> DEFAULTS["Vorgabewerte (wenn deaktiviert)"]
    STEP --> TEXT["Titel / Untertitel überschreiben"]
```

---

## Step 1 — ✏️ Schriftzug

```mermaid
flowchart TD
    S["✏️ Schriftzug\n(Text + Schriftart)"]

    S --> P1["schriftzugVorgaben\nAdminSchriftzugDefaults"]
    S --> P2["schriftarten\nAdminOptionList"]

    P1 --> P1a["Standard-Text / Standard-Schriftart"]
    P1 --> P1b["Live-SVG-Vorschau mit Haken"]

    P2 --> P2a["Schriftarten ein-/ausblenden"]
    P2 --> P2b["Reihenfolge ändern ↑↓"]
    P2 --> P2c["Umbenennen / hinzufügen / löschen"]
```

---

## Step 2 — ⛰️ Bergmotiv

```mermaid
flowchart TD
    B["⛰️ Bergmotiv\n(Bergauswahl + Darstellung)"]

    B --> P1["bergVorgaben\nAdminBergDefaults"]
    B --> P2["berge\nAdminOptionList"]

    P1 --> P1a["Standard-Berg"]
    P1 --> P1b["Relief- vs. Clean-Modus"]
    P1 --> P1c["Label-Sichtbarkeit (Name / Höhe / Region)"]
    P1 --> P1d["Label-Schriftart wählen"]

    P2 --> P2a["Berge ein-/ausblenden"]
    P2 --> P2b["Reihenfolge ändern ↑↓"]
    P2 --> P2c["SVG-Pfade bearbeiten"]
```

---

## Step 3 — 🪵 Holzart

```mermaid
flowchart TD
    H["🪵 Holzart"]

    H --> P1["holzarten\nAdminOptionList"]

    P1 --> A["👁 Kategorie-Sichtbarkeit (categoryVisibility.holzarten)"]
    P1 --> B["Holzarten ein-/ausblenden"]
    P1 --> C["Reihenfolge ändern ↑↓"]
    P1 --> D["Umbenennen / hinzufügen / löschen"]
    P1 --> E["Emoji + Beschreibung bearbeiten"]

    H -.->|"Step deaktiviert"| DEF["Vorgabe-Holzart wählen\n(z.B. Eiche)"]
```

---

## Step 4 — 📐 Abmessungen (Masse)

```mermaid
flowchart TD
    MA["📐 Abmessungen"]

    MA --> P1["dimensionPresets\nAdminDimensions"]

    P1 --> DIM_B["Breite"]
    P1 --> DIM_H["Höhe"]
    P1 --> DIM_T["Tiefe"]

    DIM_B --> C1["Aktivieren / Deaktivieren"]
    DIM_B --> C2["Eingabemodus: Text / Combo / Pills"]
    DIM_B --> C3["Voreinstellungen (z.B. 30, 40, 50, 60, 70, 80)"]

    DIM_H --> C1
    DIM_H --> C2
    DIM_H --> C3

    DIM_T --> C1
    DIM_T --> C2
    DIM_T --> C3

    MA -.->|"Step deaktiviert"| DEF["Vorgabe-Masse\n(80 × 180 × 35 cm)"]
```

> Min-/Max-Constraints werden separat in **AdminConstraints** gepflegt.

---

## Step 5 — ✨ Ausführung

```mermaid
flowchart TD
    A["✨ Ausführung\n(Oberfläche, Haken, Hutablage)"]

    A --> P1["oberflaechen\nAdminOptionList"]
    A --> P2["hakenMaterialien\nAdminOptionList"]
    A --> P3["hutablage\n(Sichtbarkeit)"]

    P1 --> O1["👁 Kategorie-Sichtbarkeit"]
    P1 --> O2["Oberflächen ein-/ausblenden"]
    P1 --> O3["Reihenfolge ändern ↑↓"]
    P1 --> O4["Umbenennen / hinzufügen / löschen"]

    P2 --> H1["👁 Kategorie-Sichtbarkeit"]
    P2 --> H2["Haken-Materialien ein-/ausblenden"]
    P2 --> H3["Reihenfolge ändern ↑↓"]
    P2 --> H4["Umbenennen / hinzufügen / löschen"]

    P3 --> HU1["👁 Kategorie-Sichtbarkeit\n(Hutablage ja/nein)"]

    A -.->|"Step deaktiviert"| DEF["Vorgabe: Natur geölt,\n6 Holzhaken, Hutablage ja"]
```

---

## Step 6 — 🎛 Extras & Wünsche

```mermaid
flowchart TD
    E["🎛 Extras & Wünsche\n(Spiegel, Schuhablage, etc.)"]

    E --> P1["extras\nAdminOptionList"]

    P1 --> X1["👁 Kategorie-Sichtbarkeit"]
    P1 --> X2["Extras ein-/ausblenden"]
    P1 --> X3["Reihenfolge ändern ↑↓"]
    P1 --> X4["Umbenennen / hinzufügen / löschen"]
    P1 --> X5["Icon pro Extra bearbeiten"]

    E -.->|"Step deaktiviert"| DEF["Vorgabe: Keine Extras"]
```

---

## Step 7 — 🖼 Darstellung

```mermaid
flowchart TD
    D["🖼 Darstellung\n(Wandmontage / Ständer)"]

    D --> P1["darstellungen\nAdminOptionList"]

    P1 --> D1["👁 Kategorie-Sichtbarkeit"]
    P1 --> D2["Darstellungen ein-/ausblenden"]
    P1 --> D3["Reihenfolge ändern ↑↓"]
    P1 --> D4["Umbenennen / hinzufügen / löschen"]

    D -.->|"Step deaktiviert"| DEF["Vorgabe: Wandmontage"]
```

---

## Step 7 — 📋 Kontakt (fixed)

```mermaid
flowchart TD
    K["📋 Kontakt"]
    K --- INFO["Fester Schritt — kein Admin-Panel\n(Kundenformular: Name, E-Mail, Telefon, Adresse)"]

    style K stroke-dasharray:5 5
    style INFO fill:none,stroke:none
```

---

## Step 8 — ✓ Absenden / Übersicht (fixed)

```mermaid
flowchart TD
    U["✓ Absenden"]
    U --- INFO["Fester Schritt — kein Admin-Panel\n(Zusammenfassung & Bestellung absenden)"]

    style U stroke-dasharray:5 5
    style INFO fill:none,stroke:none
```

---

## Complete Data Flow

```mermaid
flowchart TD
    ADMIN["Admin ändert Konfiguration"]
    ADMIN --> STATE["useWizardState\n(productStepConfig, categoryVisibility,\noption lists, texts, dimConfig)"]
    STATE --> DEBOUNCE["useAdminState — Debounce 800ms"]
    DEBOUNCE --> SERIALIZE["useConfigManager.getConfig()"]
    SERIALIZE --> BRIDGE["bridge.send('config-save', config)"]
    BRIDGE --> LOCAL["localStorage"]
    BRIDGE --> WIX["Wix Parent iframe"]
    
    LOAD["App Start"] --> CACHE["localStorage / CMS Cache"]
    CACHE --> HYDRATE["useWizardState(cachedConfig)"]
    HYDRATE --> CONTEXT["WizardContext"]
    CONTEXT --> WIZARD["Customer Wizard\n(Step-Komponenten)"]
```

---

## STEP_PANELS Mapping (Reference)

| Step            | Panel IDs                                          | Component(s)                                    |
|-----------------|----------------------------------------------------|-------------------------------------------------|
| **motiv**       | `typVorgaben`, `schriftarten`, `berge`, `bergDisplay` | AdminTypeDefaults, AdminOptionList ×2, AdminBergDisplay |
| **holzart**     | `holzarten`                                        | AdminOptionList                                 |
| **masse**       | `dimensionPresets`                                 | AdminDimensions                                 |
| **ausfuehrung** | `oberflaechen`, `hakenMaterialien`, `hutablage`    | AdminOptionList ×2, (visibility toggle)         |
| **extras**      | `extras`                                           | AdminOptionList                                 |
| **darstellung** | `darstellungen`                                    | AdminOptionList                                 |
| **kontakt**     | —                                                  | —                                               |
| **uebersicht**  | —                                                  | —                                               |

```mermaid
flowchart TD
    subgraph CURRENT["❌ Current: typVorgaben (one-size-fits-all)"]
        direction TB
        TYP["Typ toggle: Schriftzug ↔ Bergmotiv"]
        TYP --> S_BLOCK["Schriftzug block:\n· Standard-Text\n· Font picker\n· Live SVG preview"]
        TYP --> B_BLOCK["Bergmotiv block:\n· Mountain grid"]
    end

    subgraph PROPOSED["✅ Proposed: product-aware panels"]
        direction TB

        subgraph TAB_GARD["Tab: Garderobe"]
            SG["schriftzugVorgaben\n· Standard-Text\n· Font picker\n· Live SVG preview"]
        end

        subgraph TAB_SCHRIFT["Tab: Schriftzug"]
            SS["schriftzugVorgaben\n· Standard-Text\n· Font picker\n· Live SVG preview"]
        end

        subgraph TAB_BERG["Tab: Bergmotiv"]
            BG["bergVorgaben\n· Mountain grid\n· (bergDisplay settings)"]
        end
    end

    CURRENT -.->|"refactor into"| PROPOSED
```