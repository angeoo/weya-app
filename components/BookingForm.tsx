"use client";

import { useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

type Availability = { date: string; blocked: string[]; dayAvailable: boolean };

const TIME_SLOTS = [
  "12:00","12:30","13:00","13:30","14:00",
  "16:00","18:00","18:30","19:00","19:30","20:00","20:30"
];

export function BookingForm() {
  const [selected, setSelected] = useState<Date | undefined>();
  const isoDate = useMemo(
    () => (selected ? format(selected, "yyyy-MM-dd") : undefined),
    [selected]
  );

  const [blocked, setBlocked] = useState<string[]>([]);
  const [loadingAvail, setLoadingAvail] = useState(false);
  const [dayAvailable, setDayAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    if (!isoDate) {
      setBlocked([]);
      setDayAvailable(null);
      return;
    }
    (async () => {
      setLoadingAvail(true);
      try {
        const res = await fetch(`/api/reservations/availability?date=${isoDate}`);
        const data: Availability | { error: string } = await res.json();

        if ("blocked" in data) {
          setBlocked(data.blocked || []);
          setDayAvailable(data.dayAvailable ?? null);
        } else {
          // Defensive: treat as available if API shape is unexpected
          setBlocked([]);
          setDayAvailable(true);
        }
      } catch (e) {
        console.log("Unable to fetch availability: ", e);
        // On network error, don’t block the user entirely; show as unknown.
        setBlocked([]);
        setDayAvailable(null);
      } finally {
        setLoadingAvail(false);
      }
    })();
  }, [isoDate]);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [partySize, setPartySize] = useState(2);
  const [timeSlot, setTimeSlot] = useState("");
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // ✅ Proper boolean return; also guards against any accidental undefined in TIME_SLOTS
  const available = TIME_SLOTS.filter((t) => t && !blocked.includes(t));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selected || !timeSlot) return;

    setSubmitting(true);
    setMessage(null);
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          partySize,
          date: format(selected, "yyyy-MM-dd"),
          timeSlot,
          notes,
        }),
      });
      const json = await res.json();

      if (res.ok && (json as any).ok) {
        setMessage("Request sent ✅ You’ll receive a confirmation after admin validation.");
        // Optimistically block that slot so the user sees it disappear
        setBlocked((prev) => [...new Set([...prev, timeSlot])]);
        setTimeSlot("");
      } else if (res.status === 409) {
        setMessage("Sorry, this slot was just booked. Pick another one.");
        // Force a refresh of availability for the date
        if (isoDate) {
          const ref = await fetch(`/api/reservations/availability?date=${isoDate}`);
          const data: Availability = await ref.json();
          setBlocked(data.blocked || []);
        }
      } else {
        setMessage((json as any)?.error || "Something went wrong. Please try again.");
      }
    } catch {
      setMessage("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const dayBanner =
    dayAvailable === false
      ? "This date already has bookings."
      : dayAvailable === true
      ? (blocked.length === 0 ? "This date is fully available." : "Some slots are unavailable.")
      : null;

  return (
    <section className="grid md:grid-cols-2 gap-6">
      {/* LEFT: Date + slots */}
      <div className="bg-white border rounded-2xl p-4 shadow">
        <h3 className="font-semibold mb-2">Pick a date</h3>
        <DayPicker
          mode="single"
          selected={selected}
          onSelect={setSelected}
          // (Optional) You can add min/max or disabled days here
        />

        {selected && (
          <>
            <div className="mt-3">
              <div className="flex items-center gap-2">
                <h4 className="font-medium">Time slots</h4>
                {loadingAvail && <span className="text-xs">Loading…</span>}
              </div>

              {dayBanner && <p className="text-xs text-gray-600 mt-1">{dayBanner}</p>}

              <div className="mt-2 grid grid-cols-3 gap-2">
                {available.length === 0 && (
                  <p className="col-span-3 text-sm">No slots available</p>
                )}
                {available.map((t) => (
                  <button
                    key={t}
                    type="button"
                    disabled={!selected}
                    onClick={() => setTimeSlot(t)}
                    className={`border rounded-lg px-3 py-2 text-sm ${
                      timeSlot === t ? "bg-black text-white" : "bg-white"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {blocked.length > 0 && (
              <p className="text-xs text-gray-500 mt-2">
                Unavailable: {blocked.join(", ")}
              </p>
            )}
          </>
        )}
      </div>

      {/* RIGHT: Form */}
      <form onSubmit={onSubmit} className="bg-white border rounded-2xl p-4 shadow space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input
            className="border rounded-lg p-2"
            placeholder="Full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          <input
            className="border rounded-lg p-2"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="border rounded-lg p-2"
            placeholder="Phone (optional)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <input
            className="border rounded-lg p-2"
            type="number"
            min={1}
            placeholder="Party size"
            value={partySize}
            onChange={(e) => setPartySize(parseInt(e.target.value || "1", 10))}
            required
          />
        </div>

        <textarea
          className="border rounded-lg p-2 w-full"
          rows={3}
          placeholder="Notes (allergies, occasion…)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <button
          className="w-full rounded-xl p-3 bg-black text-white disabled:opacity-50"
          disabled={submitting || !selected || !timeSlot}
          type="submit"
        >
          {submitting ? "Sending…" : "Request reservation"}
        </button>

        {message && <p className="text-sm mt-1">{message}</p>}
      </form>
    </section>
  );
}