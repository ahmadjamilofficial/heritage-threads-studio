/** Unsplash stock imagery — w=1200, q=80, crop for storefront use */

const q = "auto=format&fit=crop&w=1200&h=1600&q=80";

const u = (id: string) => `https://images.unsplash.com/${id}?${q}`;

const premium = (id: string) => `https://plus.unsplash.com/${id}?${q}`;

export const stockImages = {
  suitBlueStanding: u("photo-1617137984095-74e4e5e3613f"),
  suitBlackLapel: u("photo-1519085360753-af0119f7cbe7"),
  suitBlueSidewalk: u("photo-1617137968427-85924c800a22"),
  sherwaniTraditional: premium("premium_photo-1682090778813-3938ba76ee57"),
  greenShirtOutdoor: u("photo-1727835523545-70ee992b5763"),
  sleevesRollUp: u("photo-1744551358303-46edae8b374b"),
  yellowShirtWall: u("photo-1701365676249-9d7ab5022dec"),
  blackShirtPocket: u("photo-1711044871601-301f9b0ecf91"),
  /** https://unsplash.com/photos/nE4b6ss0AR0 */
  shalwarPool: u("photo-1710242350089-65eef7e49364"),
  /** https://unsplash.com/photos/SrsIBiJPpxs */
  dressShirtMug: u("photo-1622020920816-cd528763211a"),
  /** https://unsplash.com/photos/azMZaQCUyV8 */
  unstitchedTextile: u("photo-1601056639638-c53c50e13ead"),
  /** https://unsplash.com/photos/F4qWxfcd5I0 */
  dressPantsDenim: u("photo-1611937669166-be4e0503b115"),
} as const;

export const stockImageList = Object.values(stockImages);
