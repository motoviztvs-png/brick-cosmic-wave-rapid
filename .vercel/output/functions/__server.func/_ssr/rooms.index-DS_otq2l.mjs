import { b as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as formatInr, m as rooms, r as Button } from "./router-CH0OuQL8.mjs";
import { t as PageHero } from "./page-hero-khNRe12N.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/rooms.index-DS_otq2l.js
var import_jsx_runtime = require_jsx_runtime();
function RoomsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "pb-16 md:pb-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			kicker: "Stay",
			title: "Rooms with a working quiet.",
			lede: "Fifty-eight keys across nine floors. Choose a compact Classic for the overnight, or a Suite when you need a sitting room.",
			image: "/images/room-deluxe.jpg",
			imageAlt: "Deluxe room at Hotel Krishna Palace"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-7xl px-4 py-16 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-2xl text-sm text-taupe",
				children: "Tariffs below are starting rates and change with date, occupancy, and extra beds. The desk confirms the live price when you enquire."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 space-y-16",
				children: rooms.map((room, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "grid items-center gap-10 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: i % 2 === 1 ? "lg:order-2" : void 0,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: room.image,
							alt: room.name,
							className: "aspect-3/2 w-full rounded-xl object-cover",
							loading: "lazy",
							decoding: "async"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] uppercase tracking-[0.2em] text-champagne-deep",
							children: room.kicker
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-display text-4xl sm:text-5xl",
							children: room.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-base leading-relaxed text-taupe",
							children: room.summary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
							className: "mt-6 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-taupe",
									children: "From"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 font-medium",
									children: formatInr(room.fromPrice)
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-taupe",
									children: "Sleeps"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 font-medium",
									children: room.sleeps
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-taupe",
									children: "Bed"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "mt-1 font-medium",
									children: room.bed
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-6 grid grid-cols-2 gap-2 text-sm text-ink/80",
							children: room.highlights.slice(0, 6).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "border-t border-ink/10 pt-2",
								children: item
							}, item))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-col gap-3 sm:flex-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "ink",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/rooms/$slug",
									params: { slug: room.slug },
									children: "Room details"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "line",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/contact",
									children: "Enquire"
								})
							})]
						})
					] })]
				}, room.slug))
			})]
		})]
	});
}
//#endregion
export { RoomsPage as component };
