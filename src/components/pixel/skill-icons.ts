/** 12x12 pixel icons for the skills, keyed by technology name. Same palette as sprites.ts. */
const art = (rows: string) => rows.trim().split(/\s+/);

export const skillIcons: Record<string, string[]> = {
  "RAG": art(`kkkkkkkk.... kwwwwwwk.... kwGGGGwk.... kwwwwwwk.... kwGGkkkk.... kwwkbbbbk... kwGkbwwbk... kwwkbwbbk... kwwkbbbbk... kkkkkkkkkk.. ........kkk. .........kk.`),
  "LangGraph": art(`.kkk....kkk. .kGk....kpk. .kkkkkkkkkk. ..k......k.. ..k..kkk.k.. ..kkkkykkk.. ..k..kkk.k.. ..k......k.. .kkkkkkkkkk. .kok....kbk. .kkk....kkk. ............`),
  "Tool calling": art(`...kkk..kkk. ...ksk..ksk. ...ksk..ksk. ...ksskkssk. ....kssssk.. ....ksskk... ...kssk..... ..kssk...... .kssk....... kssk........ ksk......... kk..........`),
  "LoRA / parameter-efficient fine-tuning": art(`kkkkkkkkkkkk kssssssssssk kssssssssssk kssskkkksssk ksskGGGGkssk ksskGwGGkssk ksskGGwGkssk ksskGGGGkssk kssskkkksssk kssssssssssk kssssssssssk kkkkkkkkkkkk`),
  "PyTorch": art(`.....k...... ....kok..... ....kook.... ...kooookk.. ..koooookok. .kooooooook. .koooyyoook. .kooyyyyook. .kooyyyyook. ..kooyyook.. ...kooook... ....kkkk....`),
  "TensorFlow / Keras": art(`kkkkkkkkkkkk kooooooooook kooooooooook kkkkkookkkkk ....kook.... ....kook.... ....kookkk.. ....koooook. ....kookkk.. ....kook.... ....kook.... ....kkkk....`),
  "Hugging Face Transformers / PEFT": art(`...kkkkkk... ..kyyyyyyk.. .kyyyyyyyyk. kyykyyyykyyk kyykyyyykyyk kyyyyyyyyyyk kyyykkkkyyyk kyyykppkyyyk .kyyykkyyyk. kokyyyyyykok kookkkkkkook .kk......kk.`),
  "scikit-learn": art(`k........... k.oo.....k.. k.oo....k... k......k.... k...oo.k.bb. k...oo.k.bb. k.....k..... k....k.bb... k...k..bb.b. k..k......b. k.k......... kkkkkkkkkkkk`),
  "pgvector": art(`..kkkkkk.... .kbbbbbbk... .kkkkkkkk... .kbbbbbbk... .kbbbkkkkkkk .kkkkkGGGGGk .kbbbkkkGGGk .kbbbbkGGkGk .kkkkkGGkkkk ..kkkGGk.... ....kGk..... ....kk......`),
  "Python": art(`...kkkkk.... ..kbkbbbk... ..kbbbbbk... ..kkkkbbkkk. .kbbbbbbkyyk .kbbkkkkkyyk .kbbkyyyyyyk ..kkkyykkkk. ...kyyyyyk.. ...kyyykyk.. ....kkkkk... ............`),
  "SQL": art(`kkkkkkkkkkkk kbbbbbbbbbbk kkkkkkkkkkkk kwwkwwwkwwwk kkkkkkkkkkkk kwwkwwwkwwwk kkkkkkkkkkkk kwwkwwwkwwwk kkkkkkkkkkkk kwwkwwwkwwwk kkkkkkkkkkkk ............`),
  "FastAPI": art(`...kkkkkk... ..kddddddk.. .kdddddwddk. kddddwwddddk kdddwwdddddk kddwwwwwdddk kdddddwwdddk kddddwwddddk kdddwwdddddk .kddwdddddk. ..kddddddk.. ...kkkkkk...`),
  "RabbitMQ": art(`.kkk..kkk... .kok..kok... .kok..kok... .kok..kok... .kokkkkok... .kooooookkk. .koooooooook .kookooooook .koooooooook .koooooooook .koooooooook .kkkkkkkkkkk`),
  "Docker": art(`............ ....kkk..... ....kbk..... .kkkkkkk.... .kbkbkbk..k. kkkkkkkkkkbk kbbbbbbbbbbk kbwbbbbbbbk. .kbbbbbbbk.. ..kkkkkkk... .bb..bb..bb. ............`),
  "AWS": art(`............ ....kkkk.... ...kwwwwkk.. ..kwwwwwwwk. .kkwwwwwwwwk kwwwwwwwwwwk kwwwwwwwwwwk .kkkkkkkkkk. ..o......o.. ...oooooo.o. .........oo. ............`),
  "GitHub Actions (CI/CD)": art(`...kkkkkk... ..kbbbbbbk.. .kbbbbbbbbk. kbbbwbbbbbbk kbbbwwbbbbbk kbbbwwwwbbbk kbbbwwwwbbbk kbbbwwbbbbbk kbbbwbbbbbbk .kbbbbbbbbk. ..kbbbbbbk.. ...kkkkkk...`),
};
