import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as cn } from "./router-CH0OuQL8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/page-hero-khNRe12N.js
var import_jsx_runtime = require_jsx_runtime();
function PageHero({ kicker, title, lede, image, imageAlt, compact }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: cn("relative isolate overflow-hidden bg-ink", compact ? "min-h-[52vh]" : "min-h-[62vh]"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: image,
				alt: imageAlt,
				className: "absolute inset-0 size-full object-cover",
				fetchPriority: "high",
				decoding: "async"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-linear-to-t from-ink via-ink/55 to-ink/25" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto flex min-h-[inherit] max-w-7xl flex-col justify-end px-4 pb-14 pt-28 sm:px-6",
				children: [
					kicker ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "reveal text-[11px] uppercase tracking-[0.28em] text-champagne",
						children: kicker
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "reveal-delay mt-3 max-w-3xl font-display text-5xl leading-[0.95] text-ivory sm:text-6xl md:text-7xl",
						children: title
					}),
					lede ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg",
						children: lede
					}) : null
				]
			})
		]
	});
}
//#endregion
export { PageHero as t };
