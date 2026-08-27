import { useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { hotel, rooms } from "@/lib/hotel";
import { cn } from "@/lib/utils";

type Props = {
  tone?: "light" | "dark";
  defaultIntent?: string;
};

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function makeRef() {
  const n = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `KPA-${n}`;
}

export function BookingForm({ tone = "light", defaultIntent = "stay" }: Props) {
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");
  const [ref, setRef] = useState("");
  const minDate = useMemo(todayIso, []);
  const field =
    tone === "dark"
      ? "border-ivory/20 bg-ink-soft text-ivory placeholder:text-mist focus-visible:border-champagne"
      : undefined;
  const labelCls = tone === "dark" ? "text-mist" : undefined;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").replace(/\s+/g, "");
    const checkIn = String(data.get("checkIn") ?? "");
    const checkOut = String(data.get("checkOut") ?? "");

    if (!name || phone.replace(/\D/g, "").length < 10) {
      setStatus("err");
      return;
    }
    if (checkIn && checkOut && checkOut <= checkIn) {
      setStatus("err");
      return;
    }

    const payload = {
      ref: makeRef(),
      name,
      phone,
      email: String(data.get("email") ?? ""),
      intent: String(data.get("intent") ?? defaultIntent),
      room: String(data.get("room") ?? ""),
      guests: String(data.get("guests") ?? "2"),
      checkIn,
      checkOut,
      message: String(data.get("message") ?? ""),
      at: new Date().toISOString(),
    };

    try {
      const prev = JSON.parse(localStorage.getItem("kpa-enquiries") ?? "[]") as unknown[];
      localStorage.setItem("kpa-enquiries", JSON.stringify([payload, ...prev].slice(0, 20)));
    } catch {
      /* ignore quota */
    }

    setRef(payload.ref);
    setStatus("ok");
  }

  if (status === "ok") {
    const wa = `https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent(
      `Hello, I just sent enquiry ${ref} for Hotel Krishna Palace Ambernath.`,
    )}`;
    return (
      <div className={cn("rounded-xl border p-6", tone === "dark" ? "border-ivory/15 bg-ink-soft" : "border-ink/10 bg-ivory")}>
        <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-deep">Request received</p>
        <h3 className="mt-2 font-display text-3xl">Thank you</h3>
        <p className={cn("mt-3 text-sm leading-relaxed", tone === "dark" ? "text-mist" : "text-taupe")}>
            Your reference is{" "}
            <span className={cn("font-medium tabular-nums", tone === "dark" ? "text-ivory" : "text-ink")}>
              {ref}
            </span>
            . The desk will confirm on the number you shared. For a faster reply, send this reference on
            WhatsApp.
        </p>
        <div className="mt-5 flex flex-col gap-2 sm:flex-row">
          <Button asChild>
            <a href={wa} target="_blank" rel="noreferrer">
              WhatsApp the desk
            </a>
          </Button>
          <Button asChild variant={tone === "dark" ? "outline" : "line"}>
            <a href={`tel:${hotel.phoneTel}`}>Call {hotel.phoneDisplay}</a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name" className={labelCls}>
            Full name
          </Label>
          <Input id="name" name="name" required autoComplete="name" className={field} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone" className={labelCls}>
            Mobile
          </Label>
          <Input
            id="phone"
            name="phone"
            required
            inputMode="tel"
            autoComplete="tel"
            placeholder="10-digit number"
            className={field}
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="email" className={labelCls}>
            Email (optional)
          </Label>
          <Input id="email" name="email" type="email" autoComplete="email" className={field} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="intent" className={labelCls}>
            I am planning
          </Label>
          <select
            id="intent"
            name="intent"
            defaultValue={defaultIntent}
            className={cn(
              "h-11 w-full rounded-md border border-ink/15 bg-ivory px-3 text-sm outline-none focus-visible:border-champagne-deep focus-visible:ring-2 focus-visible:ring-champagne/40",
              field,
            )}
          >
            <option value="stay">A room stay</option>
            <option value="dining">A table / rooftop</option>
            <option value="event">A banquet or conference</option>
          </select>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="grid gap-2">
          <Label htmlFor="checkIn" className={labelCls}>
            Check-in
          </Label>
          <Input id="checkIn" name="checkIn" type="date" min={minDate} className={field} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="checkOut" className={labelCls}>
            Check-out
          </Label>
          <Input id="checkOut" name="checkOut" type="date" min={minDate} className={field} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="guests" className={labelCls}>
            Guests
          </Label>
          <Input id="guests" name="guests" type="number" min={1} max={12} defaultValue={2} className={field} />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="room" className={labelCls}>
          Room preference
        </Label>
        <select
          id="room"
          name="room"
          className={cn(
            "h-11 w-full rounded-md border border-ink/15 bg-ivory px-3 text-sm outline-none focus-visible:border-champagne-deep focus-visible:ring-2 focus-visible:ring-champagne/40",
            field,
          )}
        >
          <option value="">No preference yet</option>
          {rooms.map((room) => (
            <option key={room.slug} value={room.slug}>
              {room.name}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="message" className={labelCls}>
          Notes
        </Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Occasion, arrival time, extra bed, banquet date…"
          className={field}
        />
      </div>
      {status === "err" ? (
        <p className="text-sm text-red-700">Please add a name, a valid mobile number, and a check-out after check-in.</p>
      ) : null}
      <Button type="submit" variant={tone === "dark" ? "primary" : "ink"} size="lg">
        Send enquiry
      </Button>
      <p className={cn("text-xs", tone === "dark" ? "text-mist" : "text-taupe")}>
        The desk confirms live availability by phone or WhatsApp. Tariffs change with date and occupancy.
      </p>
    </form>
  );
}
