/**
 * Filter metadata for wheels added through the admin console (Supabase `products`), keyed by product id.
 * Classified from the product photography (finish shown, spoke design, construction).
 * Products added later fall back to a forged monoblock with no colour/design facet.
 *
 * Codes — colour: b black, s silver, g gunmetal, z bronze, o gold, w white, t two-tone
 *         design: M multi-spoke, P split-spoke, H mesh, F five & six spoke, A aero disc, W window
 *         type:   1 monoblock (default), 2 two-piece, 3 three-piece, B beadlock
 */
export const DB_WHEEL_META_CODES: Record<number, string> = {
  1: "sP", 2: "sA", 7: "bP", 8: "zM", 9: "oW2", 10: "bF", 11: "tP", 12: "gF",
  13: "gP", 15: "sW", 16: "bA", 17: "bP", 18: "sM", 21: "tP", 22: "tH", 23: "sP",
  24: "tP", 25: "sWB", 26: "bMB", 27: "zPB", 28: "sMB", 29: "oH3", 30: "gH", 31: "sP",
  32: "sP", 33: "zW", 34: "gFB", 35: "gHB", 36: "gMB", 37: "gWB", 38: "gWB", 39: "gA",
  40: "gHB", 41: "gMB", 42: "gFB", 43: "bP", 44: "bP", 46: "bFB", 47: "gW", 48: "gM",
  49: "wF", 50: "sM", 51: "tP", 52: "bP", 53: "sP", 54: "sP", 55: "sP", 56: "sM",
  57: "sF", 58: "sM", 59: "zH2", 60: "oH2", 61: "sF", 62: "sM", 63: "tH", 64: "tP",
  65: "sP", 66: "sP", 67: "sP", 68: "bP", 69: "bP", 70: "bM", 71: "gH", 72: "bP",
  73: "tP", 74: "gH", 75: "bF", 76: "sP", 77: "sP", 78: "zP", 79: "tM", 80: "tM",
  81: "gP", 82: "tP", 83: "bP", 84: "oP", 85: "bF", 86: "tF", 87: "bP", 88: "tP",
  89: "gP", 90: "tF", 91: "bF", 92: "oH", 93: "tP", 94: "bP", 95: "bP", 96: "tP",
  97: "tP", 98: "tM", 99: "sM", 100: "bW", 101: "bM", 102: "tM", 103: "sM", 104: "gA",
  105: "sM", 106: "sM", 107: "tW", 108: "sM", 109: "sW", 110: "sW", 111: "bA", 112: "tM",
  113: "tM", 114: "sW", 115: "wW", 116: "bM", 117: "tF", 118: "bF", 119: "tM", 120: "sA",
  121: "sA", 122: "bM", 123: "sH2", 124: "sW", 125: "sM", 126: "sH", 127: "bW", 128: "tM",
  129: "sH",
};
