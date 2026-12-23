/** Same palette and 12 x 12 grid as skill-icons.ts. */
const art = (rows: string) => rows.trim().split(/\s+/);

export const contactIcons = {
  email: art(`............ kkkkkkkkkkkk kkwwwwwwwwkk kwkwwwwwwkwk kwwkwwwwkwwk kwwwkwwkwwwk kwwwwkkwwwwk kwwkwwwwkwwk kwkwwwwwwkwk kkwwwwwwwwkk kkkkkkkkkkkk ............`),
  github: art(`...kkkkkk... ..kkkkkkkk.. .kkwkkkkwkk. kkkwwwwwwkkk kkwwwwwwwwkk kkwwwwwwwwkk kkwwwwwwwwkk kkkwwwwwwkkk kwkkkwwkkkkk .kwwwwwwkkk. ..kkwwwwkk.. ...kwwwwk...`),
  linkedin: art(`kkkkkkkkkkkk kbbbbbbbbbbk kbwwbbbbbbbk kbwwbbbbbbbk kbbbbbbbbbbk kbwwbwwwwbbk kbwwbwwwwwbk kbwwbwwbwwbk kbwwbwwbwwbk kbwwbwwbwwbk kbbbbbbbbbbk kkkkkkkkkkkk`),
};
