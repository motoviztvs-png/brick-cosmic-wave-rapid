import { b as require_jsx_runtime, v as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as MapPin, o as ArrowRight, r as Phone } from "../_libs/lucide-react.mjs";
import { c as formatInr, d as jsonLd, f as nearby, m as rooms, o as dining, r as Button, u as hotel } from "./router-CH0OuQL8.mjs";
import { t as SectionHead } from "./section-head-yfIJt2Wr.mjs";
import { t as BookingForm } from "./booking-form-B27xjY9o.mjs";
import { t as GoogleMap } from "./google-map-YdyJH3vS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Dfvneuv4.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "pb-16 md:pb-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				dangerouslySetInnerHTML: { __html: JSON.stringify(jsonLd) }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative isolate min-h-[100svh] overflow-hidden bg-ink",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/images/hero-exterior.jpg",
						alt: "Hotel Krishna Palace Ambernath at dusk",
						className: "absolute inset-0 size-full object-cover",
						fetchPriority: "high",
						decoding: "async"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-linear-to-t from-ink via-ink/50 to-ink/30" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-24 pt-28 sm:px-6 lg:pb-28",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "reveal text-[11px] uppercase tracking-[0.32em] text-champagne",
								children: "Ambernath East · Additional MIDC"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "reveal mt-4 max-w-4xl font-display text-[3.4rem] leading-[0.9] text-ivory sm:text-7xl md:text-8xl",
								children: ["A quiet house", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block italic text-champagne",
									children: "above the workday."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "reveal-delay mt-6 max-w-xl text-base leading-relaxed text-ivory/80 sm:text-lg",
								children: "Fifty-eight rooms, two kitchens, a rooftop bar, and banquet halls — the business-class boutique hotel of Ambernath East."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "reveal-delay mt-8 flex flex-col gap-3 sm:flex-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/contact",
										children: "Reserve a stay"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									size: "lg",
									variant: "outline",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/rooms",
										children: "View rooms"
									})
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-y border-ink/10 bg-ivory",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto grid max-w-7xl grid-cols-2 divide-x divide-ink/10 md:grid-cols-4",
					children: [
						["58", "Guest rooms"],
						["9", "Floors"],
						["400", "Banquet seats"],
						["24h", "Front desk"]
					].map(([value, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "px-5 py-8 sm:px-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-4xl text-ink sm:text-5xl",
							children: value
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-[11px] uppercase tracking-[0.18em] text-taupe",
							children: label
						})]
					}, label))
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid items-end gap-10 lg:grid-cols-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "lg:col-span-7",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
							index: "01",
							kicker: "The hotel",
							title: "Built for the MIDC calendar — and for the evening after it.",
							lede: "Krishna Palace sits on Plot P-35/36 in Additional Ambernath M.I.D.C.: close to factories and offices, 3–4 km from the railway station, and a short drive from the 11th-century Ambreshwar Shiv Mandir."
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "lg:col-span-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-relaxed text-taupe",
							children: "Guests come for overnight business, family functions, and rooftop dinners. The house is smoke-free, the desk is awake all night, and parking is on the plot."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "line",
							className: "mt-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/about",
								children: ["The hotel", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
							})
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 overflow-hidden rounded-xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/images/lobby.jpg",
						alt: "Reception lobby at Hotel Krishna Palace",
						className: "aspect-16/9 w-full object-cover",
						loading: "lazy",
						decoding: "async"
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "bg-ink py-20 text-ivory lg:py-28",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-7xl px-4 sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between gap-6 md:flex-row md:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
							invert: true,
							index: "02",
							kicker: "Stay",
							title: "Four room types. Fifty-eight keys.",
							lede: "Classic, Deluxe, Executive, and Suite — all air-conditioned, with private baths and complimentary Wi-Fi."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/rooms",
								children: "All rooms"
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid gap-6 md:grid-cols-2",
						children: rooms.map((room) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/rooms/$slug",
							params: { slug: room.slug },
							className: "group overflow-hidden rounded-xl bg-stone",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "aspect-3/2 overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: room.image,
									alt: room.name,
									className: "size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]",
									loading: "lazy",
									decoding: "async"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-end justify-between gap-4 p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[11px] uppercase tracking-[0.18em] text-champagne",
										children: room.kicker
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-1 font-display text-3xl",
										children: room.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-mist",
										children: room.sleeps
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-right text-sm",
									children: [
										"From ",
										formatInr(room.fromPrice),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-mist",
											children: "per night"
										})
									]
								})]
							})]
						}, room.slug))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:py-28",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					index: "03",
					kicker: "Dine",
					title: "Sudama downstairs. The city lights upstairs.",
					lede: "Two restaurants and two bars — vegetarian thalis at Sudama, Indian plates and cocktails at Top In Town on the eighth floor, and a quieter pour at Island Bar."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid gap-6 lg:grid-cols-3",
					children: dining.map((place) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/dining",
						className: "group block",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "overflow-hidden rounded-xl",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: place.image,
									alt: place.name,
									className: "aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]",
									loading: "lazy",
									decoding: "async"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-[11px] uppercase tracking-[0.18em] text-champagne-deep",
								children: place.kicker
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-1 font-display text-3xl",
								children: place.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-taupe",
								children: place.summary
							})
						]
					}, place.slug))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative isolate overflow-hidden bg-ink py-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/images/banquet.jpg",
						alt: "Banquet hall at Hotel Krishna Palace",
						className: "absolute inset-0 size-full object-cover opacity-40",
						loading: "lazy",
						decoding: "async"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-ink/55" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mx-auto max-w-7xl px-4 sm:px-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
							invert: true,
							index: "04",
							kicker: "Celebrate",
							title: "Hall, terrace, and rooms on the same plot.",
							lede: "Up to 400 seated or 600 standing, in-house catering, and two complimentary changing rooms. Weddings, receptions, and conference days."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							className: "mt-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/events",
								children: "Plan an event"
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
						index: "05",
						kicker: "Find us",
						title: "Anand Nagar, Additional MIDC.",
						lede: hotel.addressOneLine
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-8 space-y-4",
						children: nearby.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "border-t border-ink/10 pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-medium",
								children: item.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-taupe",
								children: item.detail
							})]
						}, item.name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col gap-3 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ink",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: hotel.mapsLink,
								target: "_blank",
								rel: "noreferrer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4" }), "Open in Google Maps"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "line",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `tel:${hotel.phoneTel}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4" }), hotel.phoneDisplay]
							})
						})]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleMap, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "border-t border-ink/10 bg-ivory-dim/50",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-24",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
						kicker: "Reserve",
						title: "Tell the desk your dates.",
						lede: "Enquiries reach the 24-hour front desk. For same-day rooms, call or WhatsApp — availability moves quickly around industrial weekdays and wedding weekends."
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookingForm, {})]
				})
			})
		]
	});
}
//#endregion
export { Home as component };
