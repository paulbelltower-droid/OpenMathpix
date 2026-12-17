/**
 * Recognise common mathematical function names written without a backslash.
 *
 * The scanner is deliberately conservative: only whole ASCII-letter tokens are converted
 * (`sin x`, `cos\varphi`, `lim_{n}`, but not `sinx` or `cosine`). Text and formatting
 * command arguments are left untouched, so `\text{cos}`, `\mathrm{cos}` and
 * `\operatorname{cos}` keep their original meaning.
 */
const DIRECT_FUNCTIONS = [
  'arcsin',
  'arccos',
  'arctan',
  'argmax',
  'argmin',
  'sin',
  'cos',
  'tan',
  'cot',
  'sec',
  'csc',
  'sinh',
  'cosh',
  'tanh',
  'coth',
  'ln',
  'log',
  'lg',
  'exp',
  'lim',
  'limsup',
  'liminf',
  'max',
  'min',
  'sup',
  'inf',
  'arg',
  'deg',
  'det',
  'dim',
  'gcd',
  'hom',
  'ker',
  'Pr',
  'injlim',
  'projlim',
  'varinjlim',
  'varprojlim',
];

/**
 * Functions without a built-in KaTeX/LaTeX command. They become `\operatorname{...}` so they
 * render upright and with the usual operator spacing.
 */
const OPERATOR_FUNCTIONS = [
  'arccot',
  'arcsec',
  'arccsc',
  'sech',
  'csch',
  'arcsinh',
  'arccosh',
  'arctanh',
  'arccoth',
  'arcsech',
  'arccsch',
  'arsinh',
  'arcosh',
  'artanh',
  'arcoth',
  'sgn',
  'sign',
  'erf',
  'erfc',
  'lcm',
  'rank',
  'trace',
  'tr',
  'diag',
  'Re',
  'Im',
];

const FUNCTION_COMMANDS = new Map<string, string>([
  ...DIRECT_FUNCTIONS.map((name) => [name, `\\${name}`] as const),
  ...OPERATOR_FUNCTIONS.map((name) => [name, `\\operatorname{${name}}`] as const),
]);

/**
 * Commands whose arguments are text, labels or formatting data rather than math content.
 * The number is how many mandatory brace groups to preserve verbatim.
 */
const PROTECTED_ARGUMENTS: Record<string, number> = {
  text: 1,
  textrm: 1,
  textit: 1,
  textbf: 1,
  textsf: 1,
  texttt: 1,
  textup: 1,
  textnormal: 1,
  textmd: 1,
  textsl: 1,
  textsc: 1,
  textsuperscript: 1,
  textsubscript: 1,
  mbox: 1,
  hbox: 1,
  mathrm: 1,
  mathbf: 1,
  mathit: 1,
  mathsf: 1,
  mathtt: 1,
  mathnormal: 1,
  mathbb: 1,
  mathcal: 1,
  mathfrak: 1,
  mathscr: 1,
  operatorname: 1,
  DeclareMathOperator: 2,
  tag: 1,
  label: 1,
  ref: 1,
  eqref: 1,
  cite: 1,
  url: 1,
  href: 2,
  color: 1,
  textcolor: 2,
  colorbox: 2,
  fcolorbox: 3,
  begin: 1,
  end: 1,
  ce: 1,
  pu: 1,
  SI: 2,
  si: 1,
  unit: 1,
  qty: 2,
  qtyrange: 3,
  num: 1,
  ang: 1,
  includegraphics: 1,
  input: 1,
  include: 1,
};

const isAsciiLetter = (character: string | undefined): boolean =>
  character !== undefined &&
  ((character >= 'a' && character <= 'z') || (character >= 'A' && character <= 'Z'));

const skipSpace = (source: string, index: number): number => {
  while (index < source.length && /\s/.test(source[index])) index++;
  return index;
};

/** End of a balanced group, or -1 when it is not closed. */
function balancedEnd(source: string, start: number, open: string, close: string): number {
  let depth = 0;
  for (let index = start; index < source.length; index++) {
    const character = source[index];
    if (character === '\\') {
      index++;
      continue;
    }
    if (character === open) depth++;
    else if (character === close && --depth === 0) return index + 1;
  }
  return -1;
}

/**
 * Preserve a protected command's `*`, optional arguments and mandatory brace groups.
 * Whitespace before an argument is preserved; trailing whitespace after the last argument is
 * left for the main scanner.
 */
function protectedArgumentsEnd(source: string, start: number, mandatory: number): number {
  let index = start;
  if (source[index] === '*') index++;
  for (;;) {
    const option = skipSpace(source, index);
    if (source[option] !== '[') break;
    const end = balancedEnd(source, option, '[', ']');
    if (end === -1) return source.length;
    index = end;
  }
  for (let count = 0; count < mandatory; count++) {
    const group = skipSpace(source, index);
    if (source[group] !== '{') return index;
    const end = balancedEnd(source, group, '{', '}');
    if (end === -1) return source.length;
    index = end;
  }
  return index;
}

/**
 * Convert known bare function names into LaTeX commands.
 * Existing commands, text arguments, labels and comments are preserved.
 */
export function normalizeLatexFunctions(source: string): string {
  if (!source) return source;
  let output = '';
  let index = 0;
  while (index < source.length) {
    const character = source[index];
    if (character === '\\') {
      const start = index;
      index++;
      if (index >= source.length) {
        output += source.slice(start);
        break;
      }
      if (isAsciiLetter(source[index])) {
        while (index < source.length && isAsciiLetter(source[index])) index++;
      } else {
        const codePoint = source.codePointAt(index)!;
        index += codePoint > 0xffff ? 2 : 1;
      }
      const command = source.slice(start, index);
      if (command === '\\verb') {
        let cursor = index;
        if (source[cursor] === '*') cursor++;
        const delimiter = source[cursor];
        if (delimiter !== undefined) {
          const close = source.indexOf(delimiter, cursor + 1);
          if (close !== -1) {
            output += source.slice(start, close + 1);
            index = close + 1;
            continue;
          }
        }
      }
      const protectedCount = PROTECTED_ARGUMENTS[command.slice(1)];
      if (protectedCount !== undefined) {
        const end = protectedArgumentsEnd(source, index, protectedCount);
        output += source.slice(start, end);
        index = end;
        continue;
      }
      output += command;
      continue;
    }
    if (character === '%') {
      const end = source.indexOf('\n', index);
      const stop = end === -1 ? source.length : end;
      output += source.slice(index, stop);
      index = stop;
      continue;
    }
    if (isAsciiLetter(character)) {
      const start = index;
      while (index < source.length && isAsciiLetter(source[index])) index++;
      const word = source.slice(start, index);
      output += FUNCTION_COMMANDS.get(word) ?? word;
      continue;
    }
    output += character;
    index++;
  }
  return output;
}
