import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as gallery } from "./router-CH0OuQL8.mjs";
import { t as PageHero } from "./page-hero-khNRe12N.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gallery-DjyT7msr.js
var import_jsx_runtime = require_jsx_runtime();
function GalleryPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "pb-16 md:pb-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			kicker: "Look",
			title: "The house, in stills.",
			lede: "Rooms, kitchens, the rooftop, and the hall — a walk through Krishna Palace Ambernath.",
			image: "/images/lobby.jpg",
			imageAlt: "Hotel lobby",
			compact: true
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-7xl px-4 py-16 sm:px-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "columns-1 gap-4 sm:columns-2 lg:columns-3",
				children: gallery.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "mb-4 break-inside-avoid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: item.src,
						alt: item.alt,
						className: "w-full rounded-xl object-cover",
						loading: "lazy",
						decoding: "async"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
						className: "mt-2 text-[11px] uppercase tracking-[0.16em] text-taupe",
						children: item.caption
					})]
				}, item.src))
			})
		})]
	});
}
//#endregion
export { GalleryPage as component };
