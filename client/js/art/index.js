// Public face of the art package: everything the game needs, in one object.
import { artSettings, paint } from "./util.js";
import { monster, themeOf, loopOf, areaName, loopFilter, T } from "./themes.js";
import { background } from "./backgrounds.js";
import { portrait } from "./portraits.js";
import { ancientIcon, skillIcon, coin, soulIcon } from "./icons.js";

export const ART = {
  setEyes: (v) => { artSettings.eyeStyle = v; },
  monster, background, portrait, paint, ancientIcon, skillIcon,
  themeOf, loopOf, areaName, loopFilter, themes: T, coin, soulIcon,
};
