/* BD ICONS — v2.0 — Body — Dept. */
/* Use: <bd-icon name="arrow-right"></bd-icon> */
/* Size with font-size, colour with color, line weight with --bd-icon-stroke */
(function () {

/* ICON DATA — 24 × 24 GRID. class "f" = filled part, class "s0" = no stroke */
var BD_ICONS = {
/* ARROWS */
"arrow-right": '<path d="M3 12H21M15 6L21 12L15 18"/>',
"arrow-left": '<path d="M21 12H3M9 6L3 12L9 18"/>',
"arrow-up": '<path d="M12 21V3M6 9L12 3L18 9"/>',
"arrow-down": '<path d="M12 3V21M6 15L12 21L18 15"/>',
"arrow-up-right": '<path d="M5 19L19 5M9 5H19V15"/>',
"arrow-up-left": '<path d="M19 19L5 5M15 5H5V15"/>',
"arrow-down-right": '<path d="M5 5L19 19M19 9V19H9"/>',
"arrow-down-left": '<path d="M19 5L5 19M5 9V19H15"/>',
"arrow-tail": '<path d="M4.5 12H23M18 7L23 12L18 17"/><circle class="f" cx="2.5" cy="12" r="1.5"/>',
"chevron-right": '<path d="M9 4L17 12L9 20"/>',
"chevron-left": '<path d="M15 4L7 12L15 20"/>',
"chevron-up": '<path d="M4 15.5L12 7.5L20 15.5"/>',
"chevron-down": '<path d="M4 8.5L12 16.5L20 8.5"/>',
"chevrons-right": '<path d="M5 5L12 12L5 19M12 5L19 12L12 19"/>',
"chevrons-left": '<path d="M19 5L12 12L19 19M12 5L5 12L12 19"/>',
"caret-up": '<path class="f" d="M12 7L18 16H6Z"/>',
"caret-down": '<path class="f" d="M12 17L6 8H18Z"/>',
"caret-right": '<path class="f" d="M17 12L8 18V6Z"/>',
"caret-left": '<path class="f" d="M7 12L16 6V18Z"/>',
"undo": '<path d="M9 5L4 10L9 15M4 10H15A5 5 0 0 1 15 20H11"/>',
"redo": '<path d="M15 5L20 10L15 15M20 10H9A5 5 0 0 0 9 20H13"/>',
"swap": '<path d="M4 8H20M16 4L20 8L16 12M20 16H4M8 12L4 16L8 20"/>',
"sound": '<path d="M4 9.5H8L13 5.5V18.5L8 14.5H4Z"/><path d="M16.5 9A4 4 0 0 1 16.5 15M19 6.5A7.5 7.5 0 0 1 19 17.5"/>',
"type": '<path d="M5 20L12 4L19 20M8 13.5H16"/>',
"layers": '<path d="M12 3L21 8L12 13L3 8Z"/><path d="M3 12.5L12 17.5L21 12.5"/><path d="M3 17L12 22L21 17"/>',
"sound-off": '<path d="M4 9.5H8L13 5.5V18.5L8 14.5H4Z"/><path d="M16.5 9.5L21 14M21 9.5L16.5 14"/>',
"refresh": '<path d="M21 12A9 9 0 1 1 17.4 4.8"/><path d="M14.6 1.6L17.6 4.9L14.3 7.9"/>',
"sync": '<path d="M4 12A8 8 0 0 1 18.5 7.3M20 12A8 8 0 0 1 5.5 16.7M18.5 2.8V7.3H14M5.5 21.2V16.7H10"/>',
"expand": '<path d="M14 3H21V10M10 21H3V14M21 3L14 10M3 21L10 14"/>',
"collapse": '<path d="M10 3V10H3M14 21V14H21M3 3L10 10M21 21L14 14"/>',
"external": '<path d="M14 3H21V10M21 3L11 13M19 14V20A1 1 0 0 1 18 21H4A1 1 0 0 1 3 20V6A1 1 0 0 1 4 5H10"/>',
"download": '<path d="M12 3V16M6 10L12 16L18 10M3 21H21"/>',
"upload": '<path d="M12 16V3M6 9L12 3L18 9M3 21H21"/>',
"move": '<path d="M12 2V22M2 12H22M9 5L12 2L15 5M9 19L12 22L15 19M5 9L2 12L5 15M19 9L22 12L19 15"/>',
"cursor": '<path d="M5 3L19 13L12.5 14L16 21L13.5 22.2L10 15.3L5 20Z"/>',
/* INTERFACE */
"plus": '<path d="M12 3V21M3 12H21"/><circle class="f" cx="12" cy="12" r="1.3"/>',
"minus": '<path d="M3 12H21"/>',
"close": '<path d="M5 5L19 19M19 5L5 19"/>',
"check": '<path d="M3 12.5L9 18.5L21 5.5"/>',
"check-circle": '<circle cx="12" cy="12" r="10"/><path d="M7 12.5L10.5 16L17 8.5"/>',
"checks": '<path d="M2 13L7 18L16 7M12 16.5L13.5 18L22 7"/>',
"folder": '<path d="M3 6H9.5L11.5 8.5H21V19H3Z"/>',
"menu": '<path d="M3 9H21M3 15H21"/>',
"more": '<circle class="f" cx="5" cy="12" r="1.5"/><circle class="f" cx="12" cy="12" r="1.5"/><circle class="f" cx="19" cy="12" r="1.5"/>',
"search": '<circle cx="10.5" cy="10.5" r="7"/><path d="M15.5 15.5L21 21"/>',
"info": '<circle cx="12" cy="12" r="10"/><path d="M12 11V17"/><circle class="f" cx="12" cy="7.5" r="1"/>',
"alert": '<path d="M12 3L22 20H2Z"/><path d="M12 9.5V14"/><circle class="f" cx="12" cy="17" r="1"/>',
"help": '<circle cx="12" cy="12" r="10"/><path d="M9.2 9.2A2.9 2.9 0 1 1 13 11.9C12.3 12.3 12 12.9 12 13.7V14.2"/><circle class="f" cx="12" cy="17.2" r="1"/>',
"heart": '<path d="M12 20.5C12 20.5 3 14.8 3 8.8A4.6 4.6 0 0 1 12 6.6A4.6 4.6 0 0 1 21 8.8C21 14.8 12 20.5 12 20.5Z"/>',
"view": '<path d="M2 12Q12 3 22 12Q12 21 2 12Z"/><circle cx="12" cy="12" r="3"/>',
"eye": '<ellipse cx="12" cy="12" rx="10" ry="5"/><circle class="f" cx="12" cy="12" r="2.5"/><path d="M4 20L20 4"/>',
"lock": '<rect x="4.5" y="10" width="15" height="11.5" rx="1"/><path d="M8 10V7A4 4 0 0 1 16 7V10"/><circle class="f" cx="12" cy="15.75" r="1.5"/>',
"unlock": '<rect x="4.5" y="10" width="15" height="11.5" rx="1"/><path d="M8 10V7A4 4 0 0 1 15.7 5.6"/><circle class="f" cx="12" cy="15.75" r="1.5"/>',
"bell": '<path d="M6 16V11A6 6 0 0 1 18 11V16L20 18H4Z"/><path d="M10 21H14"/>',
"filter": '<path d="M3 4H21L14 12.5V20L10 18V12.5Z"/>',
"sliders": '<path d="M3 6H21M3 12H21M3 18H21"/><circle class="f" cx="8" cy="6" r="2"/><circle class="f" cx="16" cy="12" r="2"/><circle class="f" cx="10" cy="18" r="2"/>',
"grid": '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
"list": '<path d="M8 6H21M8 12H21M8 18H21"/><circle class="f" cx="4" cy="6" r="1"/><circle class="f" cx="4" cy="12" r="1"/><circle class="f" cx="4" cy="18" r="1"/>',
"link": '<path d="M9.5 14.5L14.5 9.5M8.5 11.5L6 14A3.5 3.5 0 0 0 10.95 18.95L13.5 16.5M15.5 12.5L18 10A3.5 3.5 0 0 0 13.05 5.05L10.5 7.5"/>',
"copy": '<rect x="8" y="8" width="13" height="13" rx="1"/><path d="M16 8V4A1 1 0 0 0 15 3H4A1 1 0 0 0 3 4V15A1 1 0 0 0 4 16H8"/>',
"edit": '<path d="M4 20L5 15L16 4L20 8L9 19Z"/><path d="M14 6L18 10"/>',
"trash": '<path d="M4 6H20M9 6V3.5H15V6M6 6L7 21H17L18 6M10 10V17M14 10V17"/>',
"share": '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="5.5" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8L15.8 6.7M8.2 13.2L15.8 17.3"/>',
"send": '<path d="M22 2L11 13M22 2L15 22L11 13L2 9Z"/>',
"play": '<path d="M7 4L20 12L7 20Z"/>',
"pause": '<path d="M8 4V20M16 4V20"/>',
"stop": '<rect x="5" y="5" width="14" height="14"/>',
"power": '<path d="M12 2V11M6.3 5.8A8.5 8.5 0 1 0 17.7 5.8"/>',
"image": '<rect x="3" y="4" width="18" height="16" rx="1"/><circle cx="9" cy="9.5" r="1.75"/><path d="M3 17L9 12L13 15.5L16 13L21 17"/>',
"camera": '<rect x="2" y="7" width="20" height="13" rx="1"/><path d="M8 7L9.5 4H14.5L16 7"/><circle cx="12" cy="13.5" r="4"/>',
"toggle": '<rect x="2" y="7" width="20" height="10" rx="5"/><circle class="f" cx="17" cy="12" r="3"/>',
"guides": '<path d="M9 3V21M15 3V21M3 9H21M3 15H21"/>',
"frame": '<path d="M2 7V2H7M17 2H22V7M22 17V22H17M7 22H2V17M12 8V16M8 12H16"/>',
/* BOOKING */
"calendar": '<rect x="3" y="5" width="18" height="16" rx="1"/><path d="M3 10H21M8 3V7M16 3V7"/>',
"clock": '<circle cx="12" cy="12" r="10"/><path d="M12 6V12L16 14"/>',
"timer": '<circle cx="12" cy="13.5" r="8"/><path d="M12 13.5V9M10 2.5H14M12 2.5V5.5"/>',
"hourglass": '<path d="M6 3H18M6 21H18M7.5 3H16.5L7.5 21H16.5Z"/>',
"mail": '<rect x="2" y="5" width="20" height="14" rx="1"/><path d="M2 6L12 13L22 6"/>',
"phone": '<path d="M5 3.5H8.5L10 8L7.8 9.5A11 11 0 0 0 14.5 16.2L16 14L20.5 15.5V19A1.5 1.5 0 0 1 19 20.5C10.4 20.5 3.5 13.6 3.5 5A1.5 1.5 0 0 1 5 3.5Z"/>',
"mobile": '<rect x="6.5" y="2" width="11" height="20" rx="2"/><path d="M10.5 18.5H13.5"/>',
"user": '<circle cx="12" cy="8" r="4"/><path d="M4 21A8 8 0 0 1 20 21"/>',
"home": '<path d="M3 11L12 3L21 11M5 9.5V21H19V9.5M10 21V15H14V21"/>',
"building": '<rect x="5" y="2" width="14" height="20"/><path d="M9 6H10M14 6H15M9 10H10M14 10H15M9 14H10M14 14H15M10.5 22V18H13.5V22"/>',
"car": '<path d="M2.5 16.5V12L5 6.5H19L21.5 12V16.5Z"/><path d="M2.5 12H21.5"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
"parking": '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 17V7H13A3 3 0 0 1 13 13H9"/>',
"pin": '<path d="M12 22.5S19.5 15 19.5 9.5A7.5 7.5 0 0 0 4.5 9.5C4.5 15 12 22.5 12 22.5Z"/><circle class="f" cx="12" cy="9.5" r="2.25"/>',
"map": '<path d="M3 6L9 3L15 6L21 3V18L15 21L9 18L3 21Z"/><path d="M9 3V18M15 6V21"/>',
"card": '<rect x="2" y="5" width="20" height="14" rx="1.5"/><path d="M2 9.5H22M5.5 15H9"/>',
"cash": '<rect x="2" y="6" width="20" height="12" rx="1"/><circle cx="12" cy="12" r="2.75"/><circle class="f" cx="5.5" cy="12" r=".9"/><circle class="f" cx="18.5" cy="12" r=".9"/>',
/* BODY */
"wave": '<path d="M2 7Q4.5 4.5 7 7T12 7T17 7T22 7M2 12Q4.5 9.5 7 12T12 12T17 12T22 12M2 17Q4.5 14.5 7 17T12 17T17 17T22 17"/>',
"bolt": '<path d="M13.5 1.5L4 13.5H11L9.5 22.5L20 9.5H12.5Z"/>',
"target": '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 1V7M12 17V23M1 12H7M17 12H23"/>',
"drop": '<path d="M12 2.5C12 2.5 5 10.5 5 15A7 7 0 0 0 19 15C19 10.5 12 2.5 12 2.5Z"/>',
"flame": '<path d="M12 22A7 7 0 0 1 5 15C5 10 9 8 9 3C12 5 13 8 12.5 10.5C14 9.5 15 8 15.5 6.5C18 9 19 12 19 15A7 7 0 0 1 12 22Z"/>',
"pulse": '<path d="M2 12H7L9 7L12 18L15 4L17 12H22"/>',
"dumbbell": '<path d="M6 7V17M18 7V17M3 9.5V14.5M21 9.5V14.5M6 12H18"/>',
"spine": '<path d="M12 2V22M9 4H15M8 8H16M9 12H15M8 16H16M9 20H15"/>',
"sun": '<circle cx="12" cy="12" r="10"/><path d="M12 2V8M12 16V22M2 12H8M16 12H22M4.9 4.9L9.2 9.2M14.8 14.8L19.1 19.1M19.1 4.9L14.8 9.2M9.2 14.8L4.9 19.1M7.5 2.7L10.1 8.3M13.9 15.7L16.5 21.3M16.5 2.7L13.9 8.3M10.1 15.7L7.5 21.3M2.7 7.5L8.3 10.1M15.7 13.9L21.3 16.5M21.3 7.5L15.7 10.1M8.3 13.9L2.7 16.5"/>',
"moon": '<path d="M14 2.5A9.5 9.5 0 1 0 21.5 15.5A7.5 7.5 0 0 1 14 2.5Z"/>',
/* SHAPES */
"spark": '<path class="f" d="M12 2C12 9 15 12 22 12C15 12 12 15 12 22C12 15 9 12 2 12C9 12 12 9 12 2Z"/>',
"spark-sharp": '<path class="f" d="M12 1C12.6 9 15 11.4 23 12C15 12.6 12.6 15 12 23C11.4 15 9 12.6 1 12C9 11.4 11.4 9 12 1Z"/>',
"spark-soft": '<path class="f" d="M12 2Q14 10 22 12Q14 14 12 22Q10 14 2 12Q10 10 12 2Z"/>',
"sparkles": '<path class="f" d="M14.5 2.5C14.5 8.65 15.85 10 22 10C15.85 10 14.5 11.35 14.5 17.5C14.5 11.35 13.15 10 7 10C13.15 10 14.5 8.65 14.5 2.5Z"/><path class="f" d="M5.5 2.5C5.5 4.96 6.04 5.5 8.5 5.5C6.04 5.5 5.5 6.04 5.5 8.5C5.5 6.04 4.96 5.5 2.5 5.5C4.96 5.5 5.5 4.96 5.5 2.5Z"/><path class="f" d="M6.5 15C6.5 17.87 7.13 18.5 10 18.5C7.13 18.5 6.5 19.13 6.5 22C6.5 19.13 5.87 18.5 3 18.5C5.87 18.5 6.5 17.87 6.5 15Z"/>',
"star": '<path d="M12 1C12 9 15 12 23 12C15 12 12 15 12 23C12 15 9 12 1 12C9 12 12 9 12 1Z"/><path d="M12 1C12 9 15 12 23 12C15 12 12 15 12 23C12 15 9 12 1 12C9 12 12 9 12 1Z" transform="rotate(45 12 12) scale(.7) translate(5.1 5.1)"/>',
"star5": '<path d="M12 2.6L14.7 9.08L21.7 9.65L16.37 14.22L18 21.05L12 17.4L6 21.05L7.63 14.22L2.3 9.65L9.3 9.08Z"/>',
"asterisk": '<path d="M12 2V22M3.34 7L20.66 17M3.34 17L20.66 7"/>',
"burst": '<path d="M12 2V22M2 12H22M5 5L19 19M19 5L5 19M8.2 2.8L15.8 21.2M15.8 2.8L8.2 21.2"/>',
"sun-wave": '<circle cx="12" cy="12" r="4.5"/><path d="M18.5 12Q21 13.6 23.5 12M17.63 15.25Q18.99 17.89 21.96 17.75M15.25 17.63Q15.11 20.59 17.75 21.96M12 18.5Q10.4 21 12 23.5M8.75 17.63Q6.11 18.99 6.25 21.96M6.37 15.25Q3.41 15.11 2.04 17.75M5.5 12Q3 10.4 0.5 12M6.37 8.75Q5.01 6.11 2.04 6.25M8.75 6.37Q8.89 3.41 6.25 2.04M12 5.5Q13.6 3 12 0.5M15.25 6.37Q17.89 5.01 17.75 2.04M17.63 8.75Q20.59 8.89 21.96 6.25"/>',
"spiral": '<path d="M12.6 12L12.72 12.16L12.79 12.37L12.81 12.61L12.75 12.87L12.61 13.13L12.39 13.37L12.1 13.56L11.74 13.68L11.34 13.71L10.91 13.65L10.49 13.47L10.09 13.19L9.75 12.8L9.5 12.32L9.35 11.76L9.33 11.16L9.46 10.54L9.73 9.94L10.14 9.39L10.69 8.93L11.35 8.58L12.1 8.38L12.9 8.36L13.72 8.51L14.51 8.85L15.23 9.37L15.84 10.06L16.3 10.9L16.57 11.84L16.64 12.84L16.48 13.87L16.09 14.86L15.48 15.77L14.66 16.54L13.67 17.14L12.55 17.51L11.34 17.64L10.11 17.49L8.9 17.08L7.79 16.4L6.84 15.47L6.09 14.34L5.59 13.05L5.38 11.64L5.47 10.2L5.89 8.78L6.61 7.46L7.62 6.3L8.88 5.38L10.34 4.73L11.93 4.41L13.58 4.43L15.22 4.82L16.76 5.57L18.13 6.64L19.26 8.01L20.07 9.62L20.53 11.39L20.6 13.24L20.27 15.1L19.53 16.87L18.41 18.47L16.95 19.8L15.22 20.81L13.28 21.43L11.22 21.62L9.14 21.36L7.14 20.65L5.31 19.52L3.75 18"/>',
"apex": '<path d="M12 3L22 20H2Z"/><path class="f" d="M12 10C12 13 13 14 16 14C13 14 12 15 12 18C12 15 11 14 8 14C11 14 12 13 12 10Z"/>',
"lens": '<path d="M2 12Q12 3 22 12Q12 21 2 12Z"/><path class="f" d="M12 8C12 11 13 12 16 12C13 12 12 13 12 16C12 13 11 12 8 12C11 12 12 11 12 8Z"/>',
"badge": '<ellipse cx="12" cy="12" rx="10.5" ry="5.5"/><path class="f" transform="translate(12 12) scale(1 .5) translate(-12 -12)" d="M12 5.5C12 10.83 13.17 12 18.5 12C13.17 12 12 13.17 12 18.5C12 13.17 10.83 12 5.5 12C10.83 12 12 10.83 12 5.5Z"/>',
"metaball": '<circle class="f" cx="5" cy="12" r="3.5"/><circle class="f" cx="14.5" cy="12" r="2.5"/><circle class="f" cx="21" cy="12" r="1.5"/><path class="f s0" d="M5 8.5Q10 11.2 14.5 9.5V14.5Q10 12.8 5 15.5Z"/>',
"xblob": '<circle class="f" cx="6.5" cy="6.5" r="3.5"/><circle class="f" cx="17.5" cy="6.5" r="3.5"/><circle class="f" cx="6.5" cy="17.5" r="3.5"/><circle class="f" cx="17.5" cy="17.5" r="3.5"/><path class="f s0" d="M6.5 6.5Q12 10 17.5 6.5Q14 12 17.5 17.5Q12 14 6.5 17.5Q10 12 6.5 6.5Z"/>',
"bloom": '<circle cx="12" cy="6.5" r="4.5"/><circle cx="17.5" cy="12" r="4.5"/><circle cx="12" cy="17.5" r="4.5"/><circle cx="6.5" cy="12" r="4.5"/><circle class="f" cx="12" cy="12" r="1.5"/>',
"hearts": '<path d="M12 20.5C12 20.5 3 14.8 3 8.8A4.6 4.6 0 0 1 12 6.6A4.6 4.6 0 0 1 21 8.8C21 14.8 12 20.5 12 20.5Z"/><path d="M12 20.5C12 20.5 3 14.8 3 8.8A4.6 4.6 0 0 1 12 6.6A4.6 4.6 0 0 1 21 8.8C21 14.8 12 20.5 12 20.5Z" transform="translate(12 13) scale(.62) translate(-12 -13)"/>',
"plane": '<path class="f s0" d="M7 8L8.67 8L7.68 10.6L5.51 10.6ZM10.33 8L12 8L12 10.6L9.84 10.6ZM13.67 8L15.33 8L16.32 10.6L14.16 10.6ZM7.68 10.6L9.84 10.6L9.21 13.9L6.42 13.9ZM12 10.6L14.16 10.6L14.79 13.9L12 13.9ZM16.32 10.6L18.49 10.6L20.37 13.9L17.58 13.9ZM3.63 13.9L6.42 13.9L4.67 18.5L1 18.5ZM9.21 13.9L12 13.9L12 18.5L8.33 18.5ZM14.79 13.9L17.58 13.9L19.33 18.5L15.67 18.5Z"/><path d="M7 8H17L23 18.5H1Z"/>',
"hatch": '<path class="f s0" d="M4 9H6L4 15H2ZM8 9H10L8 15H6ZM12 9H14L12 15H10ZM16 9H18L16 15H14ZM20 9H22L20 15H18Z"/>',
"code": '<path class="f s0" d="M2 5H3V19H2ZM4.5 5H7V19H4.5ZM8.5 5H9.2V19H8.5ZM10.5 5H12.5V19H10.5ZM14 5H14.7V19H14ZM16 5H19V19H16ZM20.3 5H21V19H20.3Z"/>',
"divider": '<path d="M1 12H9M15 12H23"/><path class="f" d="M12 8.5C12 11.37 12.63 12 15.5 12C12.63 12 12 12.63 12 15.5C12 12.63 11.37 12 8.5 12C11.37 12 12 11.37 12 8.5Z"/>',
"node": '<path d="M2 12H22M6 9V15M18 9V15"/><circle class="f" cx="12" cy="12" r="2"/>',
"triad": '<path d="M12 3L21 19H3Z"/><circle cx="12" cy="13.7" r="3"/><circle class="f" cx="12" cy="3" r="1.3"/><circle class="f" cx="21" cy="19" r="1.3"/><circle class="f" cx="3" cy="19" r="1.3"/>',
"cube": '<path d="M12 2L21 7V17L12 22L3 17V7ZM3 7L12 12L21 7M12 12V22"/>',
"quad": '<circle cx="12" cy="12" r="9"/><path d="M12 1V23M1 12H23"/><path class="f" d="M12 12V6A6 6 0 0 1 18 12ZM12 12V18A6 6 0 0 1 6 12Z"/><circle cx="12" cy="12" r="6"/>',
"beam": '<path d="M4 2Q11 9 12 18M7 2Q11.5 9 12 18M10 2Q12 9 12 18M14 2Q12 9 12 18M17 2Q12.5 9 12 18M20 2Q13 9 12 18"/><path class="f" d="M12 19C12 20.5 12.5 21 14 21C12.5 21 12 21.5 12 23C12 21.5 11.5 21 10 21C11.5 21 12 20.5 12 19Z"/>',
/* COSMIC */
"globe": '<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><ellipse cx="12" cy="12" rx="8" ry="10"/><path d="M2 12H22M3.3 7H20.7M3.3 17H20.7"/>',
"globe-wide": '<ellipse cx="12" cy="12" rx="11" ry="6"/><ellipse cx="12" cy="12" rx="5.5" ry="6"/><path d="M12 6V18M1 12H23M2.47 9H21.53M2.47 15H21.53"/>',
"sphere": '<g transform="rotate(-25 12 12)"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="10" ry="3"/><ellipse cx="12" cy="12" rx="3" ry="10"/><ellipse cx="12" cy="12" rx="7" ry="10"/></g>',
"orbit": '<circle class="f" cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-20 12 12)"/>',
"saturn": '<circle cx="12" cy="12" r="6"/><ellipse cx="12" cy="12" rx="11" ry="3.2" transform="rotate(-15 12 12)"/>',
"satellite": '<ellipse cx="12" cy="12" rx="10" ry="4"/><path class="f" d="M12 9C12 11.46 12.54 12 15 12C12.54 12 12 12.54 12 15C12 12.54 11.46 12 9 12C11.46 12 12 11.46 12 9Z"/><circle class="f" cx="20.66" cy="10" r="1.2"/>',
"atom": '<ellipse cx="12" cy="12" rx="10" ry="3.5"/><ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="3.5" transform="rotate(120 12 12)"/><circle class="f" cx="12" cy="12" r="1.5"/>',
"x-ring": '<ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(25 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-25 12 12)"/><path d="M12 9.5V14.5M9.5 12H14.5"/>',
"rings": '<ellipse cx="12" cy="5" rx="9" ry="2.5"/><ellipse cx="12" cy="9.7" rx="9" ry="2.5"/><ellipse cx="12" cy="14.3" rx="9" ry="2.5"/><ellipse cx="12" cy="19" rx="9" ry="2.5"/>',
"loops": '<ellipse cx="9" cy="12" rx="7" ry="5"/><ellipse cx="12" cy="12" rx="7" ry="5"/><ellipse cx="15" cy="12" rx="7" ry="5"/>',
"coil": '<ellipse cx="6" cy="12" rx="4" ry="8"/><ellipse cx="10" cy="12" rx="4" ry="8"/><ellipse cx="14" cy="12" rx="4" ry="8"/><ellipse cx="18" cy="12" rx="4" ry="8"/>',
"scan": '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="6.5"/><circle cx="12" cy="12" r="10"/><path d="M1 12H23"/>'
};

/* GROUPS — USED BY THE LIBRARY PAGE */
var BD_GROUPS = {
"arrows": ["arrow-right", "arrow-left", "arrow-up", "arrow-down", "arrow-up-right", "arrow-up-left", "arrow-down-right", "arrow-down-left", "arrow-tail", "chevron-right", "chevron-left", "chevron-up", "chevron-down", "chevrons-right", "chevrons-left", "caret-up", "caret-down", "caret-right", "caret-left", "undo", "redo", "swap", "refresh", "sync", "expand", "collapse", "external", "download", "upload", "move", "cursor"],
"interface": ["plus", "minus", "close", "check", "check-circle", "checks", "folder", "menu", "more", "search", "info", "alert", "help", "heart", "view", "eye", "lock", "unlock", "bell", "filter", "sliders", "grid", "list", "link", "copy", "edit", "trash", "share", "send", "play", "pause", "stop", "power", "image", "camera", "toggle", "frame"],
"booking": ["calendar", "clock", "timer", "hourglass", "mail", "phone", "mobile", "user", "home", "building", "car", "parking", "pin", "map", "card", "cash"],
"body": ["wave", "bolt", "target", "drop", "flame", "pulse", "dumbbell", "spine", "sun", "moon"],
"shapes": ["spark", "spark-sharp", "spark-soft", "sparkles", "star", "star5", "asterisk", "burst", "sun-wave", "spiral", "apex", "lens", "badge", "metaball", "xblob", "bloom", "hearts", "plane", "hatch", "code", "divider", "node", "triad", "cube", "quad", "beam"],
"cosmic": ["globe", "globe-wide", "sphere", "orbit", "saturn", "satellite", "atom", "x-ring", "rings", "loops", "coil", "scan"]
};

/* ALIASES — OLD NAMES KEEP WORKING */
var BD_ALIAS = {
"arrow": "arrow-right"
};

/* SHADOW STYLES */
var BD_CSS =
":host{" +
"display:inline-block;" +
"width:1em;" +
"height:1em;" +
"line-height:0;" +
"vertical-align:-0.125em;" +
"color:inherit;" +
"}" +
"svg{" +
"width:100%;" +
"height:100%;" +
"overflow:visible;" +
"}" +
"path,circle,ellipse,rect{" +
"fill:none;" +
"stroke:currentColor;" +
"stroke-width:var(--bd-icon-stroke,1px);" +
"stroke-linecap:round;" +
"stroke-linejoin:round;" +
"vector-effect:non-scaling-stroke;" +
"}" +
".f{" +
"fill:currentColor;" +
"}" +
".s0{" +
"stroke:none;" +
"}";

/* ELEMENT */
class BdIcon extends HTMLElement {
static get observedAttributes() {
return ["name", "label"];
}
constructor() {
super();
this.attachShadow({ mode: "open" });
}
connectedCallback() {
this.render();
}
attributeChangedCallback() {
this.render();
}
render() {
var name = this.getAttribute("name");
var body = BD_ICONS[BD_ALIAS[name] || name];
var label = this.getAttribute("label");
if (!body) {
this.shadowRoot.innerHTML = "";
this.classList.add("is-missing");
return;
}
this.classList.remove("is-missing");
var a11y = label ? 'role="img" aria-label="' + label + '"' : 'aria-hidden="true"';
this.shadowRoot.innerHTML =
"<style>" + BD_CSS + "</style>" +
'<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" ' + a11y + ">" + body + "</svg>";
}
}

/* REGISTER */
window.BD_ICONS = BD_ICONS;
window.BD_GROUPS = BD_GROUPS;
window.BD_ALIAS = BD_ALIAS;
if (!customElements.get("bd-icon")) {
customElements.define("bd-icon", BdIcon);
}

})();
