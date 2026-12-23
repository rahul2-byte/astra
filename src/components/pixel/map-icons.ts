import { skillIcons } from "./skill-icons";
import { sprites } from "./sprites";

/** What stands at each stop of a "How it works" map: a picture of what happens there. Same palette as sprites.ts. */
const art = (rows: string) => rows.trim().split(/\s+/);

export const mapIcons = {
  search: art(`...kkkk..... ..kwwwwk.... .kwbbwwwk... .kwbwwwwk... .kwwwwwwk... .kwwwwwwk... ..kwwwwk.... ...kkkkkk... ......kook.. .......kook. ........kook .........kk.`),
  shield: art(`kkkkkkkkkkkk kGGGGGGGGGGk kGGGGGGGGwGk kGGGGGGGwwGk kGwGGGGwwGGk kGwwGGwwGGGk kGGwwwwGGGGk .kGGwwGGGGk. .kGGGGGGGGk. ..kGGGGGGk.. ...kGGGGk... ....kkkk....`),
  calculator: art(`.kkkkkkkkkk. .kssssssssk. .ksGGGGGGsk. .ksGGGGGGsk. .kssssssssk. .kswswswosk. .kssssssssk. .kswswswosk. .kssssssssk. .kswswswosk. .kssssssssk. .kkkkkkkkkk.`),
  scroll: art(`.kkkkkkkkk.. kwwwwwwwwwk. kkkwwwwwwwk. ..kwkkkkwwk. ..kwwwwwwwk. ..kwkkkkkwk. ..kwwwwwwwk. ..kwkkkwwwk. ..kwwwwwkkkk ..kwwwwkwwwk ..kkkkkkkkk.`),
  key: art(`...kkkk..... ..kyyyyk.... .kyykkyyk... .kyk..kyk... .kyykkyyk... ..kyyyyk.... ...kyyk..... ...kyyk..... ...kyykk.... ...kyyyk.... ...kyykk.... ...kkkk.....`),
  lock: art(`....kkkk.... ...kssssk... ..kskkkksk.. ..ksk..ksk.. ..ksk..ksk.. .kkkkkkkkkk. .kyyyyyyyyk. .kyyykkyyyk. .kyyykkyyyk. .kyyykkyyyk. .kyyyyyyyyk. .kkkkkkkkkk.`),
  podium: art(`....kkkk.... ....kyyk.... ....kwyk.... kkkkkwyk.... ksskkwyk.... ksskkwykkkkk kwskkyykkook kwskkyykkwok kwskkyykkwok ksskkyykkook ksskkyykkook kkkkkkkkkkkk`),
  blocks: art(`kkkkkk...... kbbbbk...... kbwbbk...... kbbbbkkk.... kbbbbk.k.... kkkkkk.k.... ....k.kkkkkk ....k.kGGGGk ....kkkGwGGk ......kGGGGk ......kGGGGk ......kkkkkk`),
  dial: art(`...kkkkkk... ..kwwwwwwk.. .kwwwwwwpwk. .kwwwwwpwwk. kwwwwwwpwwwk kGwwwwpwwwok kGGwwkkwwook kGGwwkkwwook kkkkkkkkkkkk`),
  person: art(`....kkkk.... ...kooook... ...kooook... ...kooook... ....kkkk.... ..kkbbbbkk.. .kbbbbbbbbk. kbbbbbbbbbbk kbbkbbbbkbbk kbbkbbbbkbbk kkkkkkkkkkkk`),
  speech: art(`.kkkkkkkkkk. kwwwwwwwwwwk kwwwwwwwwwwk kwkkwkkwkkwk kwkkwkkwkkwk kwwwwwwwwwwk kwwwwwwwwwwk .kkkwwkkkkk. ...kwwk..... ...kwk...... ...kk.......`),
  bell: art(`.....kk..... ....kyyk.... ...kyyyyk... ..kyyyyyyk.. ..kywyyyyk.. ..kywyyyyk.. ..kywyyyyk.. .kyyyyyyyyk. kyyyyyyyyyyk kkkkkkkkkkkk ....kook.... .....kk.....`),
  scissors: art(`kk........kk ksk......ksk .ksk....ksk. ..ksk..ksk.. ...kskksk... ....kssk.... ...kskksk... .kkpk..kpkk. kppkk..kkppk kpkpk..kpkpk kpppk..kpppk .kkk....kkk.`),
  ice: art(`kkkkkkkkkkkk kbbbbbbbbbbk kbwwbbbbbbbk kbwbbbbbbwbk kbbbbwbbwbbk kbbwbwbwbbbk kbbbwwwbbbbk kbbwbwbwbbbk kbbbbwbbbbbk kbwbbbbbbwbk kbbbbbbbbbbk kkkkkkkkkkkk`),
  matrices: art(`kkk.kkkkkkkk kGk.kooooook kGk.kkkkkkkk kGk......... kGk....kk... kGk....kk... kGk..kkkkkk. kGk..kkkkkk. kGk....kk... kGk....kk... kGk......... kkk.........`),
  twins: art(`kkkkk..kkkkk kyyyk..kyyyk kywyk..kywyk kyyyk..kyyyk kkkkk..kkkkk ............ ..kkkkkkkk.. ............ ..kkkkkkkk..`),
  scales: art(`.....kk..... .kkkkkkkkkk. ..k..kk..k.. .k.k.kk.k.k. k...kkkk...k kyyykkkkyyyk .kkk.kk.kkk. .....kk..... .....kk..... ...kkkkkk...`),
  funnel: art(`kkkkkkkkkkkk kpbyGpbyGpbk .kbyGpbyGpk. ..kssssssk.. ...kssssk... ....kssk.... ....kssk.... ....kssk.... .....kk..... ............ ....kyyk.... ....kkkk....`),
  box: art(`kkkkkkkkkkkk kooookkooook kooookkooook kkkkkkkkkkkk kooooooooook kooowwwwoook kooowwwwoook kooooooooook kooooooooook kkkkkkkkkkkk`),
  eye: art(`...kkkkkk... ..kwwwwwwk.. .kwwbbbbwwk. kwwbbkkbbwwk kwwbbkkbbwwk .kwwbbbbwwk. ..kwwwwwwk.. ...kkkkkk...`),
  sign: art(`....kk...... .kkkkkkkkk.. .kGGGGGGGGk. .kGGGGGGGGGk .kGGGGGGGGk. .kkkkkkkkk.. ....kk...... ....kk...... ....kk...... ....kk...... ...kkkk.....`),
  graph: skillIcons["LangGraph"],
  scatter: skillIcons["scikit-learn"],
  chest: sprites.chest,
  page: sprites.page,
  chip: sprites.chip,
  pump: sprites.pump,
  battery: sprites.battery,
  tag: sprites.tag,
} satisfies Record<string, string[]>;

export type MapIcon = keyof typeof mapIcons;
