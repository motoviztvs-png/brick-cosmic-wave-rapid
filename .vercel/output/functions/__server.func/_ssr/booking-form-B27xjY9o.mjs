import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as cn, m as rooms, r as Button, u as hotel } from "./router-CH0OuQL8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/booking-form-B27xjY9o.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Input({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		className: cn("h-11 w-full rounded-md border border-ink/15 bg-ivory px-3 text-sm text-ink shadow-none outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-taupe focus-visible:border-champagne-deep focus-visible:ring-2 focus-visible:ring-champagne/40", className),
		...props
	});
}
function Label({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: cn("text-[11px] font-medium uppercase tracking-[0.18em] text-taupe", className),
		...props
	});
}
function Textarea({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("min-h-28 w-full rounded-lg border border-ink/15 bg-ivory px-3 py-3 text-sm text-ink outline-none transition-[border-color,box-shadow] duration-150 placeholder:text-taupe focus-visible:border-champagne-deep focus-visible:ring-2 focus-visible:ring-champagne/40", className),
		...props
	});
}
function todayIso() {
	return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function makeRef() {
	return `KPA-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
}
function BookingForm({ tone = "light", defaultIntent = "stay" }) {
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [ref, setRef] = (0, import_react.useState)("");
	const minDate = (0, import_react.useMemo)(todayIso, []);
	const field = tone === "dark" ? "border-ivory/20 bg-ink-soft text-ivory placeholder:text-mist focus-visible:border-champagne" : void 0;
	const labelCls = tone === "dark" ? "text-mist" : void 0;
	function onSubmit(e) {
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
			at: (/* @__PURE__ */ new Date()).toISOString()
		};
		try {
			const prev = JSON.parse(localStorage.getItem("kpa-enquiries") ?? "[]");
			localStorage.setItem("kpa-enquiries", JSON.stringify([payload, ...prev].slice(0, 20)));
		} catch {}
		setRef(payload.ref);
		setStatus("ok");
	}
	if (status === "ok") {
		const wa = `https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent(`Hello, I just sent enquiry ${ref} for Hotel Krishna Palace Ambernath.`)}`;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: cn("rounded-xl border p-6", tone === "dark" ? "border-ivory/15 bg-ink-soft" : "border-ink/10 bg-ivory"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] uppercase tracking-[0.2em] text-champagne-deep",
					children: "Request received"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-2 font-display text-3xl",
					children: "Thank you"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: cn("mt-3 text-sm leading-relaxed", tone === "dark" ? "text-mist" : "text-taupe"),
					children: [
						"Your reference is",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("font-medium tabular-nums", tone === "dark" ? "text-ivory" : "text-ink"),
							children: ref
						}),
						". The desk will confirm on the number you shared. For a faster reply, send this reference on WhatsApp."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-col gap-2 sm:flex-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: wa,
							target: "_blank",
							rel: "noreferrer",
							children: "WhatsApp the desk"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: tone === "dark" ? "outline" : "line",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `tel:${hotel.phoneTel}`,
							children: ["Call ", hotel.phoneDisplay]
						})
					})]
				})
			]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit,
		className: "grid gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "name",
						className: labelCls,
						children: "Full name"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "name",
						name: "name",
						required: true,
						autoComplete: "name",
						className: field
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "phone",
						className: labelCls,
						children: "Mobile"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "phone",
						name: "phone",
						required: true,
						inputMode: "tel",
						autoComplete: "tel",
						placeholder: "10-digit number",
						className: field
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "email",
						className: labelCls,
						children: "Email (optional)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "email",
						name: "email",
						type: "email",
						autoComplete: "email",
						className: field
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "intent",
						className: labelCls,
						children: "I am planning"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						id: "intent",
						name: "intent",
						defaultValue: defaultIntent,
						className: cn("h-11 w-full rounded-md border border-ink/15 bg-ivory px-3 text-sm outline-none focus-visible:border-champagne-deep focus-visible:ring-2 focus-visible:ring-champagne/40", field),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "stay",
								children: "A room stay"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "dining",
								children: "A table / rooftop"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "event",
								children: "A banquet or conference"
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "checkIn",
							className: labelCls,
							children: "Check-in"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "checkIn",
							name: "checkIn",
							type: "date",
							min: minDate,
							className: field
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "checkOut",
							className: labelCls,
							children: "Check-out"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "checkOut",
							name: "checkOut",
							type: "date",
							min: minDate,
							className: field
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "guests",
							className: labelCls,
							children: "Guests"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "guests",
							name: "guests",
							type: "number",
							min: 1,
							max: 12,
							defaultValue: 2,
							className: field
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "room",
					className: labelCls,
					children: "Room preference"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					id: "room",
					name: "room",
					className: cn("h-11 w-full rounded-md border border-ink/15 bg-ivory px-3 text-sm outline-none focus-visible:border-champagne-deep focus-visible:ring-2 focus-visible:ring-champagne/40", field),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "No preference yet"
					}), rooms.map((room) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: room.slug,
						children: room.name
					}, room.slug))]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "message",
					className: labelCls,
					children: "Notes"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: "message",
					name: "message",
					placeholder: "Occasion, arrival time, extra bed, banquet date…",
					className: field
				})]
			}),
			status === "err" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-red-700",
				children: "Please add a name, a valid mobile number, and a check-out after check-in."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "submit",
				variant: tone === "dark" ? "primary" : "ink",
				size: "lg",
				children: "Send enquiry"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("text-xs", tone === "dark" ? "text-mist" : "text-taupe"),
				children: "The desk confirms live availability by phone or WhatsApp. Tariffs change with date and occupancy."
			})
		]
	});
}
//#endregion
export { BookingForm as t };
