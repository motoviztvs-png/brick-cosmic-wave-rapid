import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as cn } from "./router-CH0OuQL8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/section-head-yfIJt2Wr.js
var import_jsx_runtime = require_jsx_runtime();
function SectionHead({ index, kicker, title, lede, invert }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-2xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [index ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("text-[11px] tabular-nums tracking-[0.22em]", invert ? "text-champagne" : "text-champagne-deep"),
					children: index
				}) : null, kicker ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: cn("text-[11px] uppercase tracking-[0.22em]", invert ? "text-champagne" : "text-champagne-deep"),
					children: kicker
				}) : null]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: cn("mt-3 font-display text-4xl leading-[1.05] sm:text-5xl", invert ? "text-ivory" : "text-ink"),
				children: title
			}),
			lede ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: cn("mt-4 text-base leading-relaxed", invert ? "text-mist" : "text-taupe"),
				children: lede
			}) : null
		]
	});
}
//#endregion
export { SectionHead as t };
