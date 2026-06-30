/* Favicon / app-icon sizes and what each is used for. */

const SIZES = [16, 32, 48, 57, 60, 72, 76, 96, 114, 120, 144, 152, 180, 192, 512];

const SIZE_LABELS = {
  16: "Browser tab",
  32: "Browser tab (retina)",
  48: "Windows site",
  57: "iOS home (legacy)",
  60: "iOS home",
  72: "iPad home (legacy)",
  76: "iPad home",
  96: "Google TV",
  114: "iOS retina (legacy)",
  120: "iOS retina",
  144: "iPad retina",
  152: "iPad retina iOS7+",
  180: "iPhone 6+",
  192: "Android Chrome",
  512: "PWA / splash",
};

const DEFAULT_SIZES = [16, 32, 48, 180, 192, 512];

export { SIZES, SIZE_LABELS, DEFAULT_SIZES };
