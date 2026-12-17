import assert from 'node:assert/strict';
import { test } from 'node:test';
import { normalizeLatexFunctions } from '../src/shared/latex-functions';

test('bare function names become LaTeX commands', () => {
  assert.equal(
    normalizeLatexFunctions(String.raw`\Delta W_{p}=cos\varphi_{i}+sin x`),
    String.raw`\Delta W_{p}=\cos\varphi_{i}+\sin x`,
  );
  assert.equal(
    normalizeLatexFunctions(
      String.raw`\Delta W_{p}=\sum_{i=1}^{n}U_{i}\cdot I_{i}\cdot cos\varphi_{i}\cdot t_{i}\cdot n_{i}\,.`,
    ),
    String.raw`\Delta W_{p}=\sum_{i=1}^{n}U_{i}\cdot I_{i}\cdot \cos\varphi_{i}\cdot t_{i}\cdot n_{i}\,.`,
  );
  assert.equal(
    normalizeLatexFunctions('tan(x)+ln y+lim_{n} a_n'),
    String.raw`\tan(x)+\ln y+\lim_{n} a_n`,
  );
  assert.equal(
    normalizeLatexFunctions('arcsin x + sinh y + max_i'),
    String.raw`\arcsin x + \sinh y + \max_i`,
  );
  assert.equal(
    normalizeLatexFunctions('2cos x + cos2x + cos\\varphi'),
    String.raw`2\cos x + \cos2x + \cos\varphi`,
  );
});

test('common operators without a built-in command use operatorname', () => {
  assert.equal(
    normalizeLatexFunctions('arccot x + sech y'),
    String.raw`\operatorname{arccot} x + \operatorname{sech} y`,
  );
  assert.equal(
    normalizeLatexFunctions('sgn x + erf x + rank A'),
    String.raw`\operatorname{sgn} x + \operatorname{erf} x + \operatorname{rank} A`,
  );
  assert.equal(
    normalizeLatexFunctions('Re z + Im z'),
    String.raw`\operatorname{Re} z + \operatorname{Im} z`,
  );
  assert.equal(
    normalizeLatexFunctions('argmax_x f + limsup a_n'),
    String.raw`\argmax_x f + \limsup a_n`,
  );
});

test('existing commands, text and formatting arguments are preserved', () => {
  const source = String.raw`\cos x + \sin y + \mathrm{cos} + \mathbf{sin} + \text{tan} + \operatorname{arcsin} + \label{cos}`;
  assert.equal(normalizeLatexFunctions(source), source);
  assert.equal(
    normalizeLatexFunctions(
      String.raw`\text {cos} + \textcolor{red}{sin} + \href{https://cos.example}{tan}`,
    ),
    String.raw`\text {cos} + \textcolor{red}{sin} + \href{https://cos.example}{tan}`,
  );
  assert.equal(
    normalizeLatexFunctions(String.raw`\operatorname*{cos} + \begin{equation}cos x\end{equation}`),
    String.raw`\operatorname*{cos} + \begin{equation}\cos x\end{equation}`,
  );
  assert.equal(
    normalizeLatexFunctions(String.raw`\color{red} sin x`),
    String.raw`\color{red} \sin x`,
  );
  assert.equal(
    normalizeLatexFunctions(String.raw`\textbf{cos} + \fcolorbox{red}{blue}{sin}`),
    String.raw`\textbf{cos} + \fcolorbox{red}{blue}{sin}`,
  );
});

test('whole words only and comments/verbatim are left alone', () => {
  assert.equal(normalizeLatexFunctions('cosine sinx xcos cost'), 'cosine sinx xcos cost');
  assert.equal(
    normalizeLatexFunctions('% cos x\nsin x'),
    String.raw`% cos x` + '\n' + String.raw`\sin x`,
  );
  assert.equal(
    normalizeLatexFunctions(String.raw`\verb|cos x| + sin y`),
    String.raw`\verb|cos x| + \sin y`,
  );
  assert.equal(normalizeLatexFunctions(String.raw`100\% cos x`), String.raw`100\% \cos x`);
});

test('normalization is idempotent and still works inside math groups', () => {
  const once = normalizeLatexFunctions(String.raw`\sqrt{\frac{sin x}{cos x}} + \boxed{tan y}`);
  assert.equal(once, String.raw`\sqrt{\frac{\sin x}{\cos x}} + \boxed{\tan y}`);
  assert.equal(normalizeLatexFunctions(once), once);
});
