/**
 * Brauzerda Python: Skulpt (MIT, public/skulpt). Fayllar faqat "Ishga tushirish" birinchi bosilganda yuklanadi.
 * Kod o'quvchining o'z brauzerida ishlaydi, serverga yuborilmaydi.
 */
type SkError = { toString(): string; traceback?: { lineno?: number }[] };
interface SkulptApi {
  configure(o: Record<string, unknown>): void;
  builtinFiles?: { files: Record<string, string> };
  python3: unknown;
  importMainWithBody(name: string, dumpJS: boolean, body: string, canSuspend: boolean): unknown;
  misceval: { asyncToPromise(fn: () => unknown, handlers?: Record<string, () => void>): Promise<unknown> };
  builtin: { float_: { prototype: Record<string, unknown> }; str: new (s: string) => unknown };
}
declare global {
  interface Window {
    Sk?: SkulptApi;
  }
}

const FILES = ["/skulpt/skulpt-1.2.0.min.js", "/skulpt/skulpt-stdlib-1.2.0.js"];
const STOPPED = "nv-stop";
/** Cheksiz chiqarish sahifani to'ldirib yubormasin */
const MAX_OUTPUT = 20_000;

let loading: Promise<SkulptApi> | null = null;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => {
      s.remove();
      reject(new Error("load"));
    };
    document.head.appendChild(s);
  });
}

/** Python'dagidek kasr son yozuvi: 10/3 → 3.3333333333333335 (Skulpt oxirgi raqamlarni tashlab yuboradi) */
export function floatRepr(v: number): string {
  if (Number.isNaN(v)) return "nan";
  if (!Number.isFinite(v)) return v > 0 ? "inf" : "-inf";
  if (Object.is(v, -0)) return "-0.0";
  const a = Math.abs(v);
  if (a !== 0 && (a < 1e-4 || a >= 1e16)) return v.toExponential().replace(/e([+-])(\d)$/, "e$10$2");
  const s = String(v);
  return s.includes(".") ? s : `${s}.0`;
}

export function patchFloat(Sk: SkulptApi) {
  Sk.builtin.float_.prototype.$r = function (this: { v: number }) {
    return new Sk.builtin.str(floatRepr(this.v));
  };
}

function load(): Promise<SkulptApi> {
  loading ??= (async () => {
    for (const f of FILES) await loadScript(f);
    if (!window.Sk) throw new Error("load");
    patchFloat(window.Sk);
    return window.Sk;
  })().catch((e) => {
    loading = null; // internet qaytgach yana urinib ko'rish mumkin
    throw e;
  });
  return loading;
}

/** Eng ko'p uchraydigan xatolarning o'zbekcha izohi */
const HINTS: [RegExp, string][] = [
  [/^IndentationError|unindent|indent/i, "Qator boshidagi bo'sh joylar noto'g'ri. `if`, `for`, `while` ichidagi qatorlar 4 ta bo'sh joy bilan suriladi."],
  [/EOL while|unterminated|EOF in multi-line string/i, "Qo'shtirnoq yopilmagan."],
  [/^SyntaxError/i, "Yozuvda xato bor. Qavs va qo'shtirnoqlar yopilganini, `if` yoki `for` qatori oxirida `:` borligini tekshiring."],
  [/^NameError/i, "Bunday nom topilmadi. Harf xatosi yo'qligini va o'zgaruvchi avval yaratilganini tekshiring. Matn bo'lsa, qo'shtirnoq ichiga oling."],
  [/^ZeroDivisionError/i, "Sonni nolga bo'lib bo'lmaydi."],
  [/^IndexError/i, "Bunday indeksli element yo'q. Indekslar 0 dan boshlanishini unutmang."],
  [/^ValueError.*(int|float)/i, "Kiritilgan matnni songa aylantirib bo'lmadi. Faqat son kiriting yoki qatorda bir nechta son bo'lsa `split()` dan foydalaning."],
  [/^TypeError/i, "Bu amal bunday turdagi qiymatlar bilan ishlamaydi. Masalan, matn va sonni qo'shish uchun avval `int()` yoki `str()` kerak."],
  [/^(ImportError|ModuleNotFoundError)|No module named/i, "Bu modul sahifadagi muharrirda yo'q."],
];

/** Skulpt yozuv xatolarini aniq aytmaydi ("bad input"), shuning uchun kodning o'zidan eng ko'p uchraydigan sabab qidiriladi */
function explainSyntax(code: string): string {
  const lines = code.split("\n").map((l) => l.replace(/("[^"]*"|'[^']*')/g, "S"));
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i].replace(/#.*$/, "").trimEnd();
    const at = `${i + 1}-qator: `;
    if (/["']/.test(l) && !/"""|'''/.test(code)) return `${at}qo'shtirnoq yopilmagan.`;
    if (/^\s*(if|elif|else|for|while)\b/.test(l) && !l.includes(":")) return `${at}oxirida ikki nuqta \`:\` yo'q.`;
    if (/^\s*(if|elif|while)\b[^=!<>]*[^=!<>]=[^=]/.test(l)) return `${at}tenglikni tekshirish uchun \`==\` yoziladi, bitta \`=\` qiymat beradi.`;
    if (/^\s*(if|elif|else|for|while|def)\b.*:$/.test(l)) {
      const next = lines.slice(i + 1).find((x) => x.replace(/#.*$/, "").trim());
      const pad = (x: string) => /^ */.exec(x)![0].length;
      if (!next || pad(next) <= pad(l)) return `${at}ikki nuqtadan keyingi qator 4 ta bo'sh joy bilan surilishi kerak.`;
    }
  }
  const count = (c: string) => lines.join("\n").split(c).length - 1;
  if (count("(") !== count(")")) return "Ochilgan va yopilgan qavslar soni teng emas.";
  return "";
}

export function explainError(raw: string, code = ""): string {
  if (/^(SyntaxError|IndentationError)/.test(raw)) {
    const why = explainSyntax(code);
    if (why) return why;
  }
  return HINTS.find(([re]) => re.test(raw))?.[1] ?? "";
}

export interface RunHandlers {
  onOutput(text: string): void;
  /** `input()` chaqirilganda: foydalanuvchi javobini kutadi */
  onInput(): Promise<string>;
}
export type RunResult = { status: "ok" | "stopped" } | { status: "error"; error: string; hint: string };

export function runPython(code: string, h: RunHandlers): { done: Promise<RunResult>; stop: () => void } {
  let stopped = false;
  let rejectInput: ((e: string) => void) | null = null;
  const check = () => {
    if (stopped) throw STOPPED;
  };
  const stop = () => {
    stopped = true;
    rejectInput?.(STOPPED);
  };

  const done = (async (): Promise<RunResult> => {
    let Sk: SkulptApi;
    try {
      Sk = await load();
    } catch {
      return { status: "error", error: "Muharrir yuklanmadi.", hint: "Internet aloqasini tekshirib, qayta urinib ko'ring." };
    }
    let size = 0;
    Sk.configure({
      __future__: Sk.python3,
      output: (t: string) => {
        size += t.length;
        if (size > MAX_OUTPUT) throw "nv-limit";
        h.onOutput(t);
      },
      inputfunTakesPrompt: true,
      inputfun: (prompt: string) => {
        if (prompt) h.onOutput(prompt);
        return new Promise<string>((resolve, reject) => {
          rejectInput = reject;
          h.onInput().then(resolve, reject);
        });
      },
      read: (f: string) => {
        const src = Sk.builtinFiles?.files[f];
        if (src === undefined) throw `File not found: '${f}'`;
        return src;
      },
      yieldLimit: 100, // har 100 ms da brauzerga nafas: sahifa qotmaydi, "To'xtatish" ishlaydi
      killableWhile: true,
      killableFor: true,
    });
    try {
      check();
      await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody("<stdin>", false, code, true), { "*": check });
      return { status: stopped ? "stopped" : "ok" };
    } catch (e) {
      if (stopped || e === STOPPED) return { status: "stopped" };
      if (e === "nv-limit" || String(e).includes("nv-limit"))
        return { status: "error", error: "Dastur juda ko'p matn chiqardi.", hint: "Sikl cheksiz bo'lib qolgan bo'lishi mumkin. Shart o'zgarayotganini tekshiring." };
      const raw = (e as SkError).toString();
      const line = /on line (\d+)/.exec(raw)?.[1];
      const text = raw.replace(/ on line \d+[\s\S]*$/, "").trim();
      return { status: "error", error: line ? `${line}-qator. ${text}` : text, hint: explainError(text, code) };
    }
  })();

  return { done, stop };
}
