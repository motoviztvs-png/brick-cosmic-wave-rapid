import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as MapPin, r as Phone } from "../_libs/lucide-react.mjs";
import { r as Button, u as hotel } from "./router-CH0OuQL8.mjs";
import { t as PageHero } from "./page-hero-khNRe12N.mjs";
import { t as BookingForm } from "./booking-form-B27xjY9o.mjs";
import { t as GoogleMap } from "./google-map-YdyJH3vS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-B5fZJjIy.js
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	const wa = `https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent("Hello, I would like to enquire about Hotel Krishna Palace Ambernath.")}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "pb-16 md:pb-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
				kicker: "Contact",
				title: "The desk is awake.",
				lede: "Call, WhatsApp, or send dates below. Check-in from 2:00 PM · check-out by 12:00 PM.",
				image: "/images/lobby.jpg",
				imageAlt: "Hotel reception",
				compact: true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-4xl",
							children: "Reservations"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm leading-relaxed text-taupe",
							children: "The fastest confirmation is a phone call. Enquiries through this page are stored for the desk and you can forward the reference on WhatsApp."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 space-y-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] uppercase tracking-[0.18em] text-champagne-deep",
									children: "Phone"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `tel:${hotel.phoneTel}`,
									className: "mt-2 block font-display text-3xl hover:text-champagne-deep",
									children: hotel.phoneDisplay
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] uppercase tracking-[0.18em] text-champagne-deep",
										children: "Address"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm leading-relaxed",
										children: hotel.addressLines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block",
											children: line
										}, line))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-taupe",
										children: hotel.landmark
									})
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-3 sm:flex-row",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "ink",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: `tel:${hotel.phoneTel}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4" }), "Call"]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "line",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: wa,
												target: "_blank",
												rel: "noreferrer",
												children: "WhatsApp"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "line",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: hotel.mapsLink,
												target: "_blank",
												rel: "noreferrer",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4" }), "Maps"]
											})
										})
									]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "lg:col-span-7",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-ink/10 bg-ivory p-5 sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-3xl",
								children: "Send dates"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-taupe",
								children: "Rooms, rooftop tables, or banquet holds."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookingForm, {})
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-7xl px-4 pb-20 sm:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-4xl",
						children: "On the map"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-sm text-taupe",
						children: "Plot No. P-35/36, Anand Nagar, Additional Ambernath M.I.D.C. Pin the hotel in Google Maps for live traffic from Kalyan, Ulhasnagar, or the station."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleMap, { className: "mt-8" })
				]
			})
		]
	});
}
//#endregion
export { ContactPage as component };
