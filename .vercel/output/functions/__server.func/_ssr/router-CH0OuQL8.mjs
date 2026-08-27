import { i as __toESM } from "../_runtime.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { _ as createRootRoute, b as require_jsx_runtime, d as useRouterState, g as createFileRoute, h as lazyRouteComponent, l as Scripts, m as Outlet, p as createRouter, u as HeadContent, v as Link, y as useRouter, z as notFound } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Menu, n as TriangleAlert, r as Phone, t as X } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/hotel-DcqYhxOo.js
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var hotel = {
	name: "Hotel Krishna Palace",
	shortName: "Krishna Palace",
	place: "Ambernath",
	tagline: "Business-class boutique stay in Ambernath East",
	description: "A 58-room boutique hotel in Additional Ambernath M.I.D.C. — built for business travellers, family stays, and celebrations, with in-house dining, a rooftop kitchen-bar, and banquet spaces under one roof.",
	phoneDisplay: "+91 84212 98323",
	phoneTel: "+918421298323",
	whatsapp: "918421298323",
	instagram: "https://www.instagram.com/topintown_ambernath/",
	facebook: "https://www.facebook.com/krishnapalacehotelambernath/",
	addressLines: [
		"Plot No. P-35/36, Anand Nagar",
		"Additional Ambernath M.I.D.C.",
		"Ambernath (East), Thane",
		"Maharashtra 421506"
	],
	addressOneLine: "Plot No. P-35/36, Anand Nagar, Additional Ambernath M.I.D.C., Ambernath (East), Thane, Maharashtra 421506",
	landmark: "Near Anand Nagar Post Office · 3–4 km from Ambernath Railway Station",
	lat: 19.1887936,
	lng: 73.1913143,
	mapsQuery: "Hotel Krishna Palace Ambernath Anand Nagar MIDC",
	mapsEmbed: "https://maps.google.com/maps?q=Hotel+Krishna+Palace+Ambernath+Anand+Nagar+MIDC&ll=19.1887936,73.1913143&z=16&output=embed",
	mapsLink: "https://www.google.com/maps/search/?api=1&query=Hotel+Krishna+Palace+Ambernath+Anand+Nagar+MIDC",
	checkIn: "2:00 PM",
	checkOut: "12:00 PM",
	roomsCount: 58,
	floors: 9,
	parking: 60,
	banquetSeated: 400,
	banquetStanding: 600,
	eventAreaSqFt: 5e3,
	ratingBooking: "8.4",
	ratingGoogle: "4.2",
	starClass: "3-star boutique"
};
var nav = [
	{
		to: "/rooms",
		label: "Stay"
	},
	{
		to: "/dining",
		label: "Dine"
	},
	{
		to: "/events",
		label: "Events"
	},
	{
		to: "/gallery",
		label: "Gallery"
	},
	{
		to: "/about",
		label: "Hotel"
	},
	{
		to: "/contact",
		label: "Contact"
	}
];
var rooms = [
	{
		slug: "classic",
		name: "Classic Room",
		kicker: "Quiet & considered",
		summary: "A compact, well-kept room for overnight business and short family stays — air-conditioned, with a private bath and everything you need after a day in the MIDC.",
		fromPrice: 2100,
		size: "Approx. 150 sq ft",
		sleeps: "2 guests",
		bed: "Queen or twin",
		image: "/images/room-classic.jpg",
		highlights: [
			"Air conditioning",
			"Free Wi-Fi",
			"Private bathroom with shower",
			"Daily housekeeping",
			"Mineral water",
			"24-hour front desk access"
		]
	},
	{
		slug: "deluxe",
		name: "Deluxe Room",
		kicker: "The house favourite",
		summary: "Our most booked room. Soft lighting, a proper work corner, and space for a third guest on the extra bed — suited to couples and small families.",
		fromPrice: 2600,
		size: "Approx. 151 sq ft",
		sleeps: "Up to 3 guests",
		bed: "Queen / twin + extra bed",
		image: "/images/room-deluxe.jpg",
		highlights: [
			"Air conditioning",
			"Free in-room Wi-Fi",
			"Private bathroom with shower",
			"In-room safe",
			"Flat-screen TV",
			"Daily housekeeping",
			"Room service",
			"Mineral water"
		]
	},
	{
		slug: "executive",
		name: "Executive Room",
		kicker: "For the working stay",
		summary: "King bedding, a desk you can actually use, and a calmer finish. Built for longer MIDC assignments and guests who take meetings from the room.",
		fromPrice: 3200,
		size: "Approx. 151 sq ft",
		sleeps: "Up to 3 guests",
		bed: "King + extra bed",
		image: "/images/room-executive.jpg",
		highlights: [
			"King bed",
			"Work desk",
			"Air conditioning",
			"Free in-room Wi-Fi",
			"In-room safe",
			"Flat-screen TV",
			"Private bathroom with shower",
			"Room service",
			"Daily housekeeping"
		]
	},
	{
		slug: "suite",
		name: "Palace Suite",
		kicker: "Room to receive",
		summary: "A sitting room and bedroom in one stay — for family visits, senior guests, and anyone who wants a door between rest and conversation.",
		fromPrice: 4500,
		size: "Suite layout",
		sleeps: "Up to 3–4 guests",
		bed: "King + sitting room",
		image: "/images/room-suite.jpg",
		highlights: [
			"Separate sitting area",
			"King bedroom",
			"Air conditioning",
			"Free Wi-Fi",
			"In-room safe",
			"Flat-screen TV",
			"Private bathroom",
			"Room service",
			"Daily housekeeping"
		]
	}
];
var dining = [
	{
		slug: "sudama",
		name: "Sudama",
		kicker: "All-day dining",
		hours: "Breakfast · Lunch · Dinner",
		priceGuide: "₹400–600 per person",
		image: "/images/dine-sudama.jpg",
		summary: "The hotel’s signature vegetarian kitchen. A multi-cuisine room for thalis, North Indian plates, and international dishes — open for breakfast, lunch, and dinner, and well known locally as Sudama All Veg.",
		notes: [
			"Vegetarian multi-cuisine kitchen",
			"Breakfast, lunch, and dinner",
			"In-house for hotel guests and walk-ins",
			"Room service from the kitchen"
		]
	},
	{
		slug: "top-in-town",
		name: "Top In Town",
		kicker: "8th-floor rooftop",
		hours: "Evening kitchen & bar",
		priceGuide: "Kitchen & cocktails",
		image: "/images/dine-rooftop.jpg",
		summary: "Rooftop kitchen and bar on the eighth floor — Indian plates, a long drinks list, and the Ambernath lights below. Home of signature pours such as the Pineapple Mai Tai.",
		notes: [
			"Rooftop terrace seating",
			"Kitchen & bar",
			"Skyline views over Ambernath",
			"Reservations: 84212 98323"
		]
	},
	{
		slug: "island-bar",
		name: "Island Bar",
		kicker: "The in-house lounge",
		hours: "Evening service",
		priceGuide: "Bar & small plates",
		image: "/images/dine-bar.jpg",
		summary: "A quieter lounge off the lobby level for a drink after work — whisky, tropical cocktails, and a slower hour before dinner upstairs.",
		notes: [
			"Lounge bar",
			"Cocktails and spirits",
			"Hotel guests and visitors",
			"Pair with dinner at Sudama or the rooftop"
		]
	}
];
var amenities = [
	{
		title: "Complimentary Wi-Fi",
		detail: "In rooms and public areas"
	},
	{
		title: "Free private parking",
		detail: "Space for about 60 cars"
	},
	{
		title: "24-hour front desk",
		detail: "Check-in, luggage, local help"
	},
	{
		title: "Room service",
		detail: "From the in-house kitchens"
	},
	{
		title: "Daily housekeeping",
		detail: "Every occupied room"
	},
	{
		title: "Laundry & dry cleaning",
		detail: "Same-property garment care"
	},
	{
		title: "Conference rooms",
		detail: "Board meetings and training days"
	},
	{
		title: "Banquet hall",
		detail: "400 seated · 600 standing"
	},
	{
		title: "Two restaurants",
		detail: "Sudama and Top In Town"
	},
	{
		title: "Two bars",
		detail: "Rooftop and Island Bar"
	},
	{
		title: "Terrace & garden",
		detail: "Outdoor pause between meetings"
	},
	{
		title: "Smoke-free house",
		detail: "No smoking on the premises"
	}
];
var events = {
	summary: "Air-conditioned halls, in-house catering, and 58 rooms upstairs — a practical address for weddings, receptions, and corporate days in Ambernath East.",
	capacities: [
		{
			label: "Seated banquet",
			value: "400"
		},
		{
			label: "Standing reception",
			value: "600"
		},
		{
			label: "Event floor",
			value: "5,000 sq ft"
		},
		{
			label: "Parking",
			value: "60 cars"
		}
	],
	plates: [
		{
			label: "Vegetarian",
			value: "From ₹675 / plate"
		},
		{
			label: "Non-vegetarian",
			value: "From ₹725 / plate"
		},
		{
			label: "Décor",
			value: "From ₹35,000"
		},
		{
			label: "Advance",
			value: "₹10,000 to hold a date"
		}
	],
	includes: [
		"In-house catering — outside food is not permitted",
		"Air-conditioned halls",
		"Two complimentary air-conditioned changing rooms",
		"Alcohol permitted; corkage applies for outside bottles",
		"Havan and baarat permitted; firecrackers and overnight weddings are not",
		"Lodging on the same property"
	],
	occasions: [
		"Weddings & receptions",
		"Engagement & sangeet",
		"Mehndi & baby shower",
		"Corporate conferences",
		"Training & dealer meets",
		"Family functions"
	]
};
var nearby = [
	{
		name: "Ambernath Railway Station",
		detail: "About 3–4 km · Central & Harbour line access"
	},
	{
		name: "Ambreshwar Shiv Mandir",
		detail: "11th-century stone temple, a short drive from the hotel"
	},
	{
		name: "Anand Nagar & Additional MIDC",
		detail: "On the doorstep — built for industrial and corporate visits"
	},
	{
		name: "Chhatrapati Shivaji Maharaj International Airport",
		detail: "About 46 km · allow 90 minutes in traffic"
	}
];
var policies = [
	{
		label: "Check-in",
		value: "From 2:00 PM"
	},
	{
		label: "Check-out",
		value: "Until 12:00 PM"
	},
	{
		label: "Front desk",
		value: "Open 24 hours"
	},
	{
		label: "Smoking",
		value: "Not permitted on the premises"
	},
	{
		label: "Parking",
		value: "Free, private, subject to availability"
	},
	{
		label: "Children",
		value: "Family rooms available; extra bed on request"
	}
];
var gallery = [
	{
		src: "/images/hero-exterior.jpg",
		alt: "Hotel Krishna Palace at dusk",
		caption: "The house at blue hour"
	},
	{
		src: "/images/lobby.jpg",
		alt: "Hotel lobby and reception",
		caption: "Reception"
	},
	{
		src: "/images/room-deluxe.jpg",
		alt: "Deluxe guest room",
		caption: "Deluxe Room"
	},
	{
		src: "/images/room-executive.jpg",
		alt: "Executive guest room",
		caption: "Executive Room"
	},
	{
		src: "/images/room-suite.jpg",
		alt: "Palace Suite sitting room",
		caption: "Palace Suite"
	},
	{
		src: "/images/room-classic.jpg",
		alt: "Classic guest room",
		caption: "Classic Room"
	},
	{
		src: "/images/dine-sudama.jpg",
		alt: "Sudama vegetarian restaurant",
		caption: "Sudama"
	},
	{
		src: "/images/dine-rooftop.jpg",
		alt: "Top In Town rooftop bar",
		caption: "Top In Town"
	},
	{
		src: "/images/dine-bar.jpg",
		alt: "Island Bar",
		caption: "Island Bar"
	},
	{
		src: "/images/banquet.jpg",
		alt: "Banquet hall set for a celebration",
		caption: "Banquet hall"
	}
];
function formatInr(n) {
	return new Intl.NumberFormat("en-IN", {
		style: "currency",
		currency: "INR",
		maximumFractionDigits: 0
	}).format(n);
}
function roomBySlug(slug) {
	return rooms.find((room) => room.slug === slug);
}
var jsonLd = {
	"@context": "https://schema.org",
	"@type": "Hotel",
	name: "Hotel Krishna Palace Ambernath",
	description: hotel.description,
	telephone: hotel.phoneTel,
	starRating: {
		"@type": "Rating",
		ratingValue: "3"
	},
	address: {
		"@type": "PostalAddress",
		streetAddress: "Plot No. P-35/36, Anand Nagar, Additional Ambernath M.I.D.C.",
		addressLocality: "Ambernath",
		addressRegion: "Maharashtra",
		postalCode: "421506",
		addressCountry: "IN"
	},
	geo: {
		"@type": "GeoCoordinates",
		latitude: hotel.lat,
		longitude: hotel.lng
	},
	checkinTime: "14:00",
	checkoutTime: "12:00",
	numberOfRooms: 58,
	amenityFeature: amenities.map((item) => ({
		"@type": "LocationFeatureSpecification",
		name: item.title
	}))
};
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-CH0OuQL8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: error.message || "An unexpected error occurred. Try reloading the page."
			})
		]
	});
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	if (typeof window === "undefined") return () => {};
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	const parentOrigin = resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		if (envelope.data.type === "hello") {
			if (!HelloSchema.safeParse(event.data).success) return;
			announce();
			return;
		}
		if (envelope.data.type === "navigate") {
			const parsed = NavigateSchema.safeParse(event.data);
			if (!parsed.success) return;
			navigate(parsed.data.path);
			queueMicrotask(reportLocation);
			return;
		}
		if (envelope.data.type === "history") {
			const parsed = HistorySchema.safeParse(event.data);
			if (!parsed.success) return;
			if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
			window.history.go(parsed.data.delta);
		}
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
function PalaceMark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 36 36",
		className: cn("size-8", className),
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M18 4.5 31 16.2V31H5V16.2L18 4.5Z",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M18 8.2 27.2 16.4V27.4H8.8V16.4L18 8.2Z",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.1",
				opacity: "0.7"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "18",
				cy: "19.5",
				r: "1.6",
				fill: "currentColor"
			})
		]
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "bg-ink text-ivory",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:gap-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PalaceMark, { className: "text-champagne" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl",
							children: "Krishna Palace"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] uppercase tracking-[0.2em] text-champagne",
							children: "Ambernath East"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-md text-sm leading-relaxed text-mist",
						children: hotel.description
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] uppercase tracking-[0.2em] text-champagne",
							children: "Visit"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm leading-relaxed text-ivory/85",
							children: hotel.addressLines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block",
								children: line
							}, line))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-mist",
							children: hotel.landmark
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] uppercase tracking-[0.2em] text-champagne",
						children: "Desk"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "hover:text-champagne",
								href: `tel:${hotel.phoneTel}`,
								children: hotel.phoneDisplay
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Check-in ",
								hotel.checkIn,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block text-mist",
									children: ["Check-out ", hotel.checkOut]
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "hover:text-champagne",
								href: hotel.instagram,
								target: "_blank",
								rel: "noreferrer",
								children: "Instagram"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "hover:text-champagne",
								href: hotel.facebook,
								target: "_blank",
								rel: "noreferrer",
								children: "Facebook"
							}) })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] uppercase tracking-[0.2em] text-champagne",
						children: "Explore"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-3 text-sm",
						children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							className: "hover:text-champagne",
							children: item.label
						}) }, item.to))
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-ivory/10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-taupe sm:flex-row sm:items-center sm:justify-between sm:px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Hotel Krishna Palace Ambernath. All rights reserved."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Smoke-free house · 58 rooms · Additional MIDC" })]
			})
		})]
	});
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium tracking-wide transition-[color,background-color,border-color,transform,opacity] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:pointer-events-none disabled:opacity-50 active:not-disabled:scale-[0.96]", {
	variants: {
		variant: {
			primary: "bg-champagne text-ink hover:bg-champagne-deep hover:text-ivory",
			ink: "bg-ink text-ivory hover:bg-stone",
			outline: "border border-champagne/50 bg-transparent text-ivory hover:border-champagne hover:bg-ivory/10",
			ghost: "text-ivory/80 hover:bg-ivory/10 hover:text-ivory",
			light: "bg-ink text-ivory hover:bg-stone",
			line: "border border-ink/20 bg-transparent text-ink hover:border-ink/50"
		},
		size: {
			default: "h-11 px-5",
			sm: "h-10 px-4 text-xs uppercase tracking-[0.16em]",
			lg: "h-12 px-6",
			icon: "size-11"
		}
	},
	defaultVariants: {
		variant: "primary",
		size: "default"
	}
});
function Button({ className, variant, size, asChild = false, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		...props
	});
}
function SiteHeader() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	const [scrolled, setScrolled] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setScrolled(window.scrollY > 24);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		setOpen(false);
	}, [pathname]);
	(0, import_react.useEffect)(() => {
		document.body.style.overflow = open ? "hidden" : "";
		return () => {
			document.body.style.overflow = "";
		};
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: cn("fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200", scrolled || open ? "border-b border-ivory/10 bg-ink/95 backdrop-blur-md" : "border-b border-transparent bg-transparent"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex min-w-0 items-center gap-3 text-ivory",
					"aria-label": `${hotel.name} home`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PalaceMark, { className: "size-8 shrink-0 text-champagne" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "min-w-0 leading-tight",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-display text-lg tracking-wide sm:text-xl",
							children: "Krishna Palace"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-[10px] uppercase tracking-[0.22em] text-champagne",
							children: "Ambernath"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-7 lg:flex",
					"aria-label": "Primary",
					children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						className: cn("text-[11px] uppercase tracking-[0.2em] transition-colors duration-150", pathname === item.to || pathname.startsWith(`${item.to}/`) ? "text-champagne" : "text-ivory/75 hover:text-ivory"),
						children: item.label
					}, item.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `tel:${hotel.phoneTel}`,
							className: "hidden h-11 items-center gap-2 px-2 text-ivory/80 transition-colors hover:text-ivory md:inline-flex",
							"aria-label": `Call ${hotel.phoneDisplay}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm",
								children: hotel.phoneDisplay
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							size: "sm",
							className: "hidden sm:inline-flex",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contact",
								children: "Reserve"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "inline-flex size-11 items-center justify-center text-ivory lg:hidden",
							"aria-expanded": open,
							"aria-controls": "mobile-nav",
							"aria-label": open ? "Close menu" : "Open menu",
							onClick: () => setOpen((v) => !v),
							children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-6" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-6" })
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			id: "mobile-nav",
			hidden: !open,
			className: "border-t border-ivory/10 bg-ink lg:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "flex flex-col px-4 py-4",
				"aria-label": "Mobile",
				children: [nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: item.to,
					className: "flex min-h-12 items-center border-b border-ivory/10 text-sm uppercase tracking-[0.18em] text-ivory/90",
					children: item.label
				}, item.to)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							children: "Reserve a stay"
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
		})]
	});
}
function WhatsAppIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className,
		"aria-hidden": "true",
		fill: "currentColor",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.55 2 2.08 6.45 2.08 11.94c0 1.75.46 3.45 1.33 4.95L2 22l5.25-1.38a10 10 0 0 0 4.79 1.22h.01c5.49 0 9.96-4.45 9.96-9.94 0-2.66-1.04-5.16-2.96-7zM12.05 20.15h-.01a8.3 8.3 0 0 1-4.23-1.16l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.27-4.34c0-4.57 3.73-8.29 8.32-8.29 2.22 0 4.3.86 5.87 2.43a8.23 8.23 0 0 1 2.43 5.86c0 4.57-3.73 8.21-8.32 8.21zm4.56-6.2c-.25-.12-1.47-.72-1.7-.81-.23-.08-.4-.12-.56.13-.17.24-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74 1.49.64 1.89.7 2.56.59.39-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.17-.48-.29z" })
	});
}
function WhatsAppDock() {
	const wa = `https://wa.me/${hotel.whatsapp}?text=${encodeURIComponent("Hello, I would like to enquire about a stay at Hotel Krishna Palace Ambernath.")}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: wa,
		target: "_blank",
		rel: "noreferrer",
		className: "fixed right-4 z-40 hidden size-12 items-center justify-center rounded-full bg-ink text-champagne shadow-soft transition-transform duration-150 hover:scale-[1.03] md:bottom-6 md:inline-flex",
		"aria-label": "Chat on WhatsApp",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, { className: "size-6" })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-ivory/95 p-2 backdrop-blur-md md:hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-3 gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: `tel:${hotel.phoneTel}`,
					className: "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-ink/15 text-sm font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4" }), "Call"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: wa,
					target: "_blank",
					rel: "noreferrer",
					className: "inline-flex h-12 items-center justify-center gap-2 rounded-md border border-ink/15 text-sm font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, { className: "size-4" }), "WhatsApp"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					className: "inline-flex h-12 items-center justify-center rounded-md bg-ink text-sm font-medium text-ivory",
					children: "Reserve"
				})
			]
		})
	})] });
}
var styles_default = "/assets/styles-CocVrYzJ.css";
var APP_NAME = "Hotel Krishna Palace Ambernath";
var Route$9 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: APP_NAME },
			{
				name: "description",
				content: "Boutique 58-room hotel in Additional Ambernath M.I.D.C. — Sudama restaurant, Top In Town rooftop, Island Bar, banquet hall, and 24-hour front desk."
			},
			{
				name: "theme-color",
				content: "#0c0b09"
			},
			{
				name: "application-name",
				content: APP_NAME
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Outfit:wght@300;400;500;600&display=swap"
			}
		]
	}),
	component: RootDocument
});
function RootDocument() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		className: "antialiased",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "bg-ivory font-sans text-ink",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AuthProvider, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppDock, {})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	});
}
var $$splitComponentImporter$8 = () => import("./routes-Dfvneuv4.mjs");
var Route$8 = createFileRoute("/")({
	component: lazyRouteComponent($$splitComponentImporter$8, "component"),
	head: () => ({ meta: [{ title: "Hotel Krishna Palace Ambernath | Boutique Stay in MIDC" }, {
		name: "description",
		content: hotel.description
	}] })
});
var $$splitComponentImporter$7 = () => import("./about-0vjAXHLd.mjs");
var Route$7 = createFileRoute("/about")({
	component: lazyRouteComponent($$splitComponentImporter$7, "component"),
	head: () => ({ meta: [{ title: "The Hotel — Krishna Palace Ambernath" }, {
		name: "description",
		content: "Business-class boutique hotel with 58 rooms in Additional Ambernath M.I.D.C. Smoke-free, 24-hour desk, dining, and banquet halls."
	}] })
});
var $$splitComponentImporter$6 = () => import("./contact-B5fZJjIy.mjs");
var Route$6 = createFileRoute("/contact")({
	component: lazyRouteComponent($$splitComponentImporter$6, "component"),
	head: () => ({ meta: [{ title: "Contact & Reservations — Hotel Krishna Palace Ambernath" }, {
		name: "description",
		content: `Call ${hotel.phoneDisplay}. Plot P-35/36, Anand Nagar, Additional Ambernath M.I.D.C., Ambernath East.`
	}] })
});
var $$splitComponentImporter$5 = () => import("./dining-B_IFuONS.mjs");
var Route$5 = createFileRoute("/dining")({
	component: lazyRouteComponent($$splitComponentImporter$5, "component"),
	head: () => ({ meta: [{ title: "Dining — Sudama, Top In Town & Island Bar" }, {
		name: "description",
		content: "Sudama vegetarian multi-cuisine restaurant, Top In Town 8th-floor rooftop kitchen & bar, and Island Bar at Hotel Krishna Palace Ambernath."
	}] })
});
var $$splitComponentImporter$4 = () => import("./events-BpmgZnfF.mjs");
var Route$4 = createFileRoute("/events")({
	component: lazyRouteComponent($$splitComponentImporter$4, "component"),
	head: () => ({ meta: [{ title: "Banquets & Conferences — Hotel Krishna Palace Ambernath" }, {
		name: "description",
		content: "Banquet hall for 400 seated or 600 standing, conference rooms, in-house catering, and 58 guest rooms on the same plot in Ambernath MIDC."
	}] })
});
var $$splitComponentImporter$3 = () => import("./gallery-DjyT7msr.mjs");
var Route$3 = createFileRoute("/gallery")({
	component: lazyRouteComponent($$splitComponentImporter$3, "component"),
	head: () => ({ meta: [{ title: "Gallery — Hotel Krishna Palace Ambernath" }, {
		name: "description",
		content: "Rooms, Sudama restaurant, Top In Town rooftop, Island Bar, lobby, and banquet hall."
	}] })
});
var $$splitComponentImporter$2 = () => import("./rooms-KLTcBIr4.mjs");
var Route$2 = createFileRoute("/rooms")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./rooms.index-DS_otq2l.mjs");
var Route$1 = createFileRoute("/rooms/")({
	component: lazyRouteComponent($$splitComponentImporter$1, "component"),
	head: () => ({ meta: [{ title: "Rooms — Hotel Krishna Palace Ambernath" }, {
		name: "description",
		content: "58 air-conditioned rooms: Classic, Deluxe, Executive, and Palace Suite. Free Wi-Fi, private baths, from ₹2,100 a night."
	}] })
});
var $$splitComponentImporter = () => import("./rooms._slug-C4UA0Bc9.mjs");
var Route = createFileRoute("/rooms/$slug")({
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	loader: ({ params }) => {
		const room = roomBySlug(params.slug);
		if (!room) throw notFound();
		return { room };
	},
	head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.room.name} — Hotel Krishna Palace Ambernath` : "Room — Hotel Krishna Palace Ambernath" }] })
});
var IndexRoute = Route$8.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$9
});
var AboutRoute = Route$7.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$9
});
var ContactRoute = Route$6.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$9
});
var DiningRoute = Route$5.update({
	id: "/dining",
	path: "/dining",
	getParentRoute: () => Route$9
});
var EventsRoute = Route$4.update({
	id: "/events",
	path: "/events",
	getParentRoute: () => Route$9
});
var GalleryRoute = Route$3.update({
	id: "/gallery",
	path: "/gallery",
	getParentRoute: () => Route$9
});
var RoomsRoute = Route$2.update({
	id: "/rooms",
	path: "/rooms",
	getParentRoute: () => Route$9
});
var RoomsIndexRoute = Route$1.update({
	id: "/",
	path: "/",
	getParentRoute: () => RoomsRoute
});
var RoomsRouteChildren = {
	RoomsSlugRoute: Route.update({
		id: "/$slug",
		path: "/$slug",
		getParentRoute: () => RoomsRoute
	}),
	RoomsIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	ContactRoute,
	DiningRoute,
	EventsRoute,
	GalleryRoute,
	RoomsRoute: RoomsRoute._addFileChildren(RoomsRouteChildren)
};
var routeTree = Route$9._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { cn as a, formatInr as c, jsonLd as d, nearby as f, amenities as i, gallery as l, rooms as m, Route as n, dining as o, policies as p, Button as r, events as s, router_exports as t, hotel as u };
