# DESIGN.md

The single source of truth for how every page looks. Read this before you build anything.
If a page needs a color, size or component that is not described here, do not invent one: open a pull request that adds it to this file and to the shared theme first.

Light mode only for now. Do not add `dark:` classes.

---

## 1. Design tokens

Tokens are defined **once**, in `app/globals.css`, as CSS variables, and exposed to Tailwind through the theme in the same file (Tailwind v4 `@theme inline`). Pages and components **never** write hex values, pixel font sizes or arbitrary values such as `bg-[#B5482F]` or `text-[17px]`. Use the Tailwind classes below.

### 1.1 Colors

| Token | Hex | Tailwind classes | Use for |
|---|---|---|---|
| `background` | `#FBF6EE` | `bg-background` | Page background (warm cream) |
| `card` | `#FFFFFF` | `bg-card` | Cards, panels, forms, dialogs |
| `foreground` | `#2B2520` | `text-foreground` | All body text and headings |
| `primary` | `#B5482F` | `bg-primary text-primary-foreground`, `text-primary` | Main buttons and links (terracotta) |
| `secondary` | `#4F7A5A` | `bg-secondary text-secondary-foreground` | Volunteer and success states (sage green) |
| `warning` | `#F2B544` | `bg-warning text-warning-foreground` | Heat and environmental alerts (amber, always with dark text) |
| `danger` | `#B3261E` | `bg-danger text-danger-foreground` | **Emergencies and the 112 button only** |
| `muted` | `#F1E9DB` | `bg-muted` | Quiet surfaces: table stripes, skeletons, input backgrounds |
| `muted-foreground` | `#6B6159` | `text-muted-foreground` | Secondary text, hints, timestamps |
| `border` | `#E4D9C6` | `border-border` | Card and input borders, dividers |
| `ring` | `#B5482F` | `ring-ring` | Keyboard focus ring |

`muted`, `muted-foreground` and `border` are neutral companions derived from the cream background so that borders and secondary text stay readable. All text/background pairs above meet WCAG AA contrast.

Rules:
- `danger` is reserved for emergencies. Never use it for form errors, delete buttons, or "important" labels. Use `EmergencyButton` and nothing else.
- shadcn's `destructive` button variant is removed from `components/ui/button.tsx`. A delete action is a normal outline button plus a confirmation dialog.
- Never convey meaning with color alone. Pair color with an icon or a word (for example a status badge always has text).

### 1.2 Typography

- Font: **Atkinson Hyperlegible** for everything, loaded once in `app/layout.tsx` with `next/font/google`, exposed as `--font-atkinson`. Fallback: system sans-serif.
- Body text is **18px** (`text-base` is set to 18px / line-height 1.6 in the theme). Do not go below `text-base` for anything a person has to read. `text-sm` (16px) is allowed only for timestamps and captions.
- Weights: 400 for body, 700 for headings, buttons and labels. No other weights.
- Headings: `text-3xl font-bold` for the page title (one per page, via `PageHeader`), `text-2xl font-bold` for sections, `text-xl font-bold` for card titles.
- Sentence case everywhere. No ALL CAPS labels, no decorative eyebrow text above headings.
- Keep lines to about 70 characters: wrap running text in `max-w-prose`.
- Buttons and links say what they do: "Salva modifiche", not "Invia".

```tsx
// app/layout.tsx (owned by the shell, do not change without a PR)
import { Atkinson_Hyperlegible } from "next/font/google";

const atkinson = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-atkinson",
  display: "swap",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={atkinson.variable}>
      <body className="bg-background text-foreground font-sans antialiased">{children}</body>
    </html>
  );
}
```

### 1.3 Spacing, shape and size

- Spacing scale is Tailwind's 4px scale. Use only these steps: `1, 2, 3, 4, 6, 8, 12, 16`.
- Page padding: `px-4 md:px-8`. Vertical rhythm between page sections: `space-y-8`. Inside a card: `p-6`, with `space-y-4` between its elements.
- Corners are always rounded: inputs and buttons `rounded-lg`, cards `rounded-xl`, pills and badges `rounded-full`. No square corners.
- Content width: `max-w-6xl` for page content, `max-w-prose` for reading text, `max-w-xl` for forms.
- Touch targets are at least 44px tall. Default button height is `h-12`, inputs `h-12`.
- Keyboard focus is always visible: `focus-visible:ring-4 ring-ring ring-offset-2`. Never remove outlines.
- Shadows: cards use `shadow-sm` or nothing, and a `border border-border`. No colored shadows, no gradients.
- Motion: only to confirm a user action (opening a dialog, expanding a section). No decorative animation on page load. Respect `prefers-reduced-motion`.
- Mobile first. Every page must work at 360px wide. The shell shows a bottom navigation on mobile and a top navigation on desktop.

### 1.4 The theme file

```css
/* app/globals.css  (owned by the shell, do not change without a PR) */
@import "tailwindcss";

:root {
  --background: #FBF6EE;
  --foreground: #2B2520;
  --card: #FFFFFF;
  --card-foreground: #2B2520;

  --primary: #B5482F;
  --primary-foreground: #FFFFFF;
  --secondary: #4F7A5A;
  --secondary-foreground: #FFFFFF;
  --warning: #F2B544;
  --warning-foreground: #2B2520;
  --danger: #B3261E;
  --danger-foreground: #FFFFFF;

  --muted: #F1E9DB;
  --muted-foreground: #6B6159;
  --border: #E4D9C6;
  --input: #E4D9C6;
  --ring: #B5482F;

  --radius: 0.75rem;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-warning: var(--warning);
  --color-warning-foreground: var(--warning-foreground);
  --color-danger: var(--danger);
  --color-danger-foreground: var(--danger-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);

  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 0.25rem);

  --font-sans: var(--font-atkinson), ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;

  --text-base: 1.125rem;          /* 18px body */
  --text-base--line-height: 1.6;
}

html { color-scheme: light; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
```

If the repo was scaffolded with Tailwind v3 instead, mirror the same names in `tailwind.config.ts` (`theme.extend.colors` pointing at the same CSS variables). The variable names must not change.

---

## 2. Shared components

All live in `components/shared/` (built on shadcn primitives from `components/ui/`). Import them with the `@/` alias. If a shared component does not do what you need, open a PR to extend it. Do not copy it into your section.

### 2.1 `PageHeader`

The title block at the top of every page. One per page.

```tsx
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

<PageHeader
  title="Chiedi o offri aiuto"
  description="Trova una persona che può aiutarti, oppure offri il tuo tempo."
  actions={
    <Button size="lg">
      <Plus aria-hidden /> Crea richiesta
    </Button>
  }
/>
```

Props: `title: string`, `description?: string`, `actions?: ReactNode` (buttons, at most two; the primary one first).

### 2.2 `ContentCard`

The standard card. Use it for any grouped content instead of styling a `div`.

```tsx
import { ContentCard } from "@/components/shared/content-card";
import { StatusBadge } from "@/components/shared/badges";

<ContentCard
  title="Spesa per giovedì pomeriggio"
  description="Roma, zona Prati"
  badge={<StatusBadge tone="primary">Aperta</StatusBadge>}
  footer={<Button>Vedi dettagli</Button>}
>
  <p>Sto recuperando dopo un intervento e non riesco a uscire di casa.</p>
</ContentCard>
```

Props: `title: string`, `description?: string`, `badge?: ReactNode`, `footer?: ReactNode`, `href?: string` (makes the whole card a link), `children`. Renders `bg-card rounded-xl border p-6`.

### 2.3 `AlertBanner`

A full-width message that sits at the top of a page or section.

```tsx
import { AlertBanner } from "@/components/shared/alert-banner";

<AlertBanner tone="warning" title="Caldo intenso oggi">
  Evita di uscire nelle ore centrali e bevi spesso.
</AlertBanner>
```

Props: `tone: "info" | "success" | "warning"`, `title: string`, `children?`, `action?: ReactNode`.
- `warning` (amber, dark text) is for heat and environmental alerts.
- `success` (sage) confirms a completed action.
- `info` is a neutral cream/border banner.
- There is deliberately **no** danger tone. Emergencies use `EmergencyButton`.

### 2.4 `StatusBadge`

A small pill with text. Always includes a word, never color only.

```tsx
import { StatusBadge } from "@/components/shared/badges";

<StatusBadge tone="volunteer">Volontario</StatusBadge>
<StatusBadge tone="success">Completata</StatusBadge>
<StatusBadge tone="warning">Urgente</StatusBadge>
<StatusBadge tone="primary">Aperta</StatusBadge>
<StatusBadge tone="neutral">Scaduta</StatusBadge>
```

Props: `tone: "neutral" | "primary" | "volunteer" | "success" | "warning"`, `icon?: LucideIcon`, `children`.
Mapping: `volunteer` and `success` use secondary (sage), `primary` uses terracotta, `warning` uses amber, `neutral` uses muted.

### 2.5 `EmptyState`

For lists with nothing in them. Tell the person what to do next.

```tsx
import { EmptyState } from "@/components/shared/empty-state";
import { HeartHandshake } from "lucide-react";

<EmptyState
  icon={HeartHandshake}
  title="Non hai ancora richieste"
  description="Quando chiedi aiuto, le tue richieste compaiono qui."
  action={<Button>Crea la prima richiesta</Button>}
/>
```

Props: `icon?: LucideIcon`, `title: string`, `description?: string`, `action?: ReactNode`.

### 2.6 `EmergencyButton`

The only place the `danger` color is used. The shell already renders it on every page (always visible, bottom right on mobile, in the header on desktop). Sections should not add their own. If your page content mentions an emergency, use the inline variant once.

```tsx
import { EmergencyButton } from "@/components/shared/emergency-button";

<EmergencyButton variant="inline" /> // "In caso di emergenza chiama il 112"
```

Props: `variant?: "floating" | "inline"` (default `floating`). It renders a `tel:112` link with a lucide `Phone` icon and the text from `messages/it.json` (`emergency.call112`). It is at least 48px tall.

### 2.7 `AppShell`

Navigation, header and emergency button around every page inside `app/(app)/`. It is rendered by `app/(app)/layout.tsx`. **Sections never import or modify it.** Navigation items: Home, Aiuto, Storie, Notizie, Prevenzione. Icons from lucide-react.

### 2.8 shadcn primitives (`components/ui`)

Button, Input, Textarea, Label, Select, Checkbox, RadioGroup, Switch, Dialog, Sheet, Tabs, Badge, Card, Form, Sonner (toasts). Add more with the shadcn CLI, but only through a PR, and re-check that they use the tokens above instead of hard-coded colors.

Button variants in use: `default` (primary terracotta), `secondary` (sage, for volunteer actions), `outline`, `ghost`, `link`. There is no destructive variant.

---

## 3. Forms

- Use `react-hook-form` with `zodResolver` and the shadcn `Form` components.
- The zod schema is written once and imported by both the form and the server action or route handler that saves it. Never validate only on the client.
- Every field has a visible `Label` (not a placeholder acting as a label). Errors appear under the field in `text-foreground` with an icon, and in plain Italian: say what is wrong and how to fix it.
- Ask only for what is needed. Mark optional fields "(facoltativo)". Long forms are split into short steps.
- Primary action at the bottom, full width on mobile.

```tsx
const schema = z.object({
  title: z.string().min(5, "Scrivi almeno 5 caratteri").max(80),
});
type Values = z.infer<typeof schema>;
// same `schema` is imported by the server action that stores the request
```

---

## 4. Text and language

- All user-facing text is Italian.
- Shared text (navigation, common buttons, common messages, emergency text) lives in `messages/it.json` and is read with the helper in `lib/i18n.ts`:

```ts
import { t } from "@/lib/i18n";
t("actions.save");        // "Salva"
t("nav.help");            // "Aiuto"
t("emergency.call112");   // "In caso di emergenza chiama il 112"
```

- Text used only inside one section lives in that section's folder (`app/(app)/<section>/_lib/copy.ts`), not in `messages/it.json`.
- Write for the person using it: plain words, active voice, short sentences. Errors explain what happened and what to do.
- The app never gives medical advice. Health content is informational, and anything urgent points to 112.

---

## 5. Accessibility checklist (before every pull request)

- [ ] Works with keyboard only, focus always visible
- [ ] Every image has alt text, every icon-only button has an `aria-label`
- [ ] Text contrast is AA (use tokens and you get this for free)
- [ ] Nothing relies on color alone
- [ ] Works at 360px wide and at 200% zoom
- [ ] Touch targets at least 44px
- [ ] No hard-coded colors, font sizes or pixel values
