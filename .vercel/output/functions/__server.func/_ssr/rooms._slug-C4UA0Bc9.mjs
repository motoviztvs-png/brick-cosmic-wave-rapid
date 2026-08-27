import { b as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as formatInr, m as rooms, n as Route, r as Button } from "./router-CH0OuQL8.mjs";
import { t as PageHero } from "./page-hero-khNRe12N.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/rooms._slug-C4UA0Bc9.js
var import_jsx_runtime = require_jsx_runtime();
function RoomDetailPage() {
	const { room } = Route.useLoaderData();
	const others = rooms.filter((item) => item.slug !== room.slug);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "pb-16 md:pb-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
				kicker: "Stay",
				title: room.name,
				lede: room.summary,
				image: room.image,
				imageAlt: room.name,
				compact: true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
							className: "grid grid-cols-2 gap-6 sm:grid-cols-4",
							children: [
								["From", formatInr(room.fromPrice)],
								["Size", room.size],
								["Sleeps", room.sleeps],
								["Bed", room.bed]
							].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-t border-ink/10 pt-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-[11px] uppercase tracking-[0.16em] text-taupe",
									children: k
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-2 text-sm font-medium",
									children: v
								})]
							}, k))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-12 font-display text-3xl",
							children: "In the room"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-6 grid gap-3 sm:grid-cols-2",
							children: room.highlights.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "rounded-lg border border-ink/10 bg-ivory px-4 py-3 text-sm",
								children: item
							}, item))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-8 text-sm leading-relaxed text-taupe",
							children: "Check-in from 2:00 PM, check-out by 12:00 PM. Extra beds and late checkout are subject to the desk. The house is smoke-free."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "rounded-xl border border-ink/10 bg-ivory-dim/60 p-6 lg:col-span-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] uppercase tracking-[0.2em] text-champagne-deep",
							children: "Reserve this room"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 font-display text-3xl",
							children: ["From ", formatInr(room.fromPrice)]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-taupe",
							children: "Indicative tariff · confirmed by the desk"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-col gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "ink",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/contact",
									children: "Send an enquiry"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "line",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "tel:+918421298323",
									children: "Call +91 84212 98323"
								})
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-4 pb-20 sm:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl",
					children: "Other rooms"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid gap-6 sm:grid-cols-3",
					children: others.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/rooms/$slug",
						params: { slug: item.slug },
						className: "group",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: item.image,
								alt: item.name,
								className: "aspect-3/2 w-full rounded-xl object-cover",
								loading: "lazy"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 font-display text-2xl group-hover:text-champagne-deep",
								children: item.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-taupe",
								children: ["From ", formatInr(item.fromPrice)]
							})
						]
					}, item.slug))
				})]
			})
		]
	});
}
//#endregion
export { RoomDetailPage as component };
