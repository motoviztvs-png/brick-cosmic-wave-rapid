import { b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as cn, u as hotel } from "./router-CH0OuQL8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/google-map-YdyJH3vS.js
var import_jsx_runtime = require_jsx_runtime();
function GoogleMap({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("overflow-hidden rounded-xl border border-ink/10 bg-ivory-dim", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
			title: "Hotel Krishna Palace Ambernath on Google Maps",
			src: hotel.mapsEmbed,
			className: "h-[min(420px,70vh)] w-full border-0",
			loading: "lazy",
			referrerPolicy: "no-referrer-when-downgrade",
			allowFullScreen: true
		})
	});
}
//#endregion
export { GoogleMap as t };
