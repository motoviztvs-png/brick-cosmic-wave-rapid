import { b as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as dining, r as Button, u as hotel } from "./router-CH0OuQL8.mjs";
import { t as PageHero } from "./page-hero-khNRe12N.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dining-B_IFuONS.js
var import_jsx_runtime = require_jsx_runtime();
function DiningPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "pb-16 md:pb-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
				kicker: "Dine",
				title: "Three rooms. One kitchen house.",
				lede: "Eat downstairs at Sudama, take the evening to the eighth-floor terrace, or sit a while at Island Bar.",
				image: "/images/dine-rooftop.jpg",
				imageAlt: "Top In Town rooftop at Hotel Krishna Palace"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-7xl px-4 py-16 sm:px-6",
				children: dining.map((place, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					id: place.slug,
					className: "grid items-center gap-10 border-b border-ink/10 py-16 first:pt-0 last:border-b-0 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: i % 2 === 1 ? "lg:order-2" : void 0,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: place.image,
							alt: place.name,
							className: "aspect-4/3 w-full rounded-xl object-cover",
							loading: "lazy",
							decoding: "async"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] uppercase tracking-[0.2em] text-champagne-deep",
							children: place.kicker
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-display text-5xl",
							children: place.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-taupe",
							children: [
								place.hours,
								" · ",
								place.priceGuide
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 text-base leading-relaxed text-ink/80",
							children: place.summary
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-6 grid gap-2 sm:grid-cols-2",
							children: place.notes.map((note) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "border-t border-ink/10 pt-2 text-sm",
								children: note
							}, note))
						})
					] })]
				}, place.slug))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-ink px-4 py-16 text-ivory sm:px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] uppercase tracking-[0.2em] text-champagne",
							children: "A table tonight"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-display text-4xl",
							children: "Reserve Sudama or the rooftop"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 max-w-xl text-sm text-mist",
							children: [
								"Walk-ins are welcome when the room allows. For groups and terrace evenings, call the desk on ",
								hotel.phoneDisplay,
								"."
							]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contact",
								children: "Enquire"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `tel:${hotel.phoneTel}`,
								children: "Call the desk"
							})
						})]
					})]
				})
			})
		]
	});
}
//#endregion
export { DiningPage as component };
