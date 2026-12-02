import { ArrowDown, CalendarPlus, LockKeyhole } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";
import type { PreventionItem } from "../_lib/catalog";
import { canAddToCalendar, type ReminderView } from "../_lib/schedule";
import { UnavailableNote } from "./notes";
import { CalendarLink, ReminderFacts } from "./reminder-details";

export type ReminderEntry = { item: PreventionItem; view: ReminderView };

/** Summary of the user's reminders, most urgent first. Editing happens in each card below. */
export function MyReminders({ entries, unavailable }: { entries: ReminderEntry[]; unavailable: boolean }) {
  return (
    <section aria-labelledby="promemoria-titolo" className="space-y-4">
      <h2 id="promemoria-titolo" className="text-2xl leading-snug font-bold sm:text-3xl">
        I tuoi promemoria
      </h2>
      <p className="flex items-start gap-2 text-muted-foreground">
        <LockKeyhole aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
        Solo tu puoi vedere i tuoi promemoria.
      </p>

      {unavailable ? (
        <UnavailableNote>Non riusciamo a caricare i tuoi promemoria in questo momento. Riprova più tardi.</UnavailableNote>
      ) : entries.length === 0 ? (
        <EmptyState
          icon={CalendarPlus}
          title="Nessun promemoria per ora"
          description="In ogni scheda qui sotto puoi segnare quando hai fatto l’ultimo esame o vaccino. Ti diremo quando è prevista la prossima volta."
        />
      ) : (
        <>
          <ul className="grid gap-4 md:grid-cols-2">
            {entries.map(({ item, view }) => (
              <li key={item.code} className="space-y-4 rounded-xl border-2 border-border bg-card p-5">
                <h3 className="text-xl leading-snug font-bold">{item.title}</h3>
                <ReminderFacts view={view} group={item.group} />
                <div className="flex flex-wrap gap-3">
                  <CalendarLink code={item.code} view={view} title={item.title} />
                  <Button asChild variant="outline">
                    <a href={`#${item.code}`}>
                      <ArrowDown aria-hidden="true" />
                      Cambia o elimina
                      <span className="sr-only">: {item.title}</span>
                    </a>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
          {entries.some(({ view }) => canAddToCalendar(view)) && (
            <p className="text-muted-foreground">
              «Aggiungi al calendario» scarica un file: aprilo per salvare il promemoria nel calendario del
              telefono o del computer.
            </p>
          )}
        </>
      )}
    </section>
  );
}
