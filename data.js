// Course content. $...$ is KaTeX. Video refs: p:playlist, v:video, u:full url.
// Question: [text, options|null, answer(index or number), solution, tolerance, check-expression]
const R = String.raw;
const SUBJECTS = [];
let cur;
function subject(id, name, short, line, playlists) { cur = { id, name, short, line, playlists, topics: [] }; SUBJECTS.push(cur); }
function T(id, title, idea, trap, formulas, videos, sim, qs) { cur.topics.push({ id, title, idea, trap, formulas, videos, sim, qs, sub: cur.id }); }

subject('maths', 'Engineering mathematics', 'Maths', 'The tools every other subject borrows.', [
  ['Engineering Mathematics for GATE, Vishal Soni', 'p:PLs5_Rtf2P2r7S1HCmxmyaUJR5vypmeYSF'],
  ['All-topic maths revision session', 'v:wtGav_k3Q4Y']]);
T('linalg', 'Linear algebra', R`A matrix is a machine that moves space. Most vectors get turned; a few special ones only get stretched. Those are the eigenvectors, and the stretch is the eigenvalue. Rank tells you how many dimensions survive the machine.`,
  R`For $Ax=b$, compare rank of $A$ with rank of $[A|b]$ first. "Infinite solutions" needs both ranks equal and less than the number of unknowns.`,
  [['Characteristic equation', R`\det(A-\lambda I)=0`], ['Trace and determinant', R`\sum\lambda_i=\mathrm{tr}(A),\quad \prod\lambda_i=\det A`], ['Rank–nullity', R`\mathrm{rank}(A)+\mathrm{nullity}(A)=n`], ['Cayley–Hamilton', R`p(A)=0`]],
  [['Linear Algebra for GATE, GP Sir', 'p:PLU6SqdYcYsfKV1QmzQNtzMuIH7mq5qb62'], ['Linear Algebra part 1, GATE crash course', 'v:PBCqn3WG9Dk'], ['Eigenvalues and eigenvectors', 'v:530Ydwz3zgU']], 'eigen',
  [[R`Find the larger eigenvalue of $\begin{bmatrix}4&1\\2&3\end{bmatrix}$.`, null, 5, R`Trace is 7 and determinant is 10, so $\lambda^2-7\lambda+10=0$ and $\lambda=5,2$.`, 0.01],
   [R`$A$ is $3\times3$ with rank 2, and $Ax=b$ is consistent. How many solutions are there?`, ['None', 'Exactly one', 'Exactly two', 'Infinitely many'], 3, R`Consistent with rank 2 and 3 unknowns leaves one free variable, so there are infinitely many.`]]);
T('calculus', 'Calculus', R`Derivatives measure change, integrals add up tiny pieces. Most GATE questions are one of three moves: find where slope is zero, rewrite an integral into a known form, or expand with Taylor and keep the first terms.`,
  R`For the maximum on a closed interval, check the end points too. The interior critical point is often only a local maximum.`,
  [['Mean value theorem', R`f'(c)=\frac{f(b)-f(a)}{b-a}`], ['Taylor series', R`f(x)=\sum_{n}\frac{f^{(n)}(a)}{n!}(x-a)^n`], ['Gamma integral', R`\int_0^\infty x^{n}e^{-ax}\,dx=\frac{n!}{a^{n+1}}`], ['Two-variable test', R`D=f_{xx}f_{yy}-f_{xy}^2`]],
  [['Engineering Mathematics for GATE, Vishal Soni', 'p:PLs5_Rtf2P2r7S1HCmxmyaUJR5vypmeYSF'], ['Linear algebra, calculus and probability practice', 'v:rMDrG4pgUAk']], null,
  [[R`Evaluate $\int_0^\infty x e^{-2x}\,dx$.`, null, 0.25, R`Gamma form with $n=1,a=2$: $1!/2^2=0.25$.`, 0.005],
   [R`The maximum of $f(x)=x^3-3x$ on $[0,3]$ is`, ['$-2$', '$2$', '$18$', '$27$'], 2, R`The critical point $x=1$ gives $-2$. End points give $f(0)=0$ and $f(3)=18$. The end point wins.`]]);
T('diffeq', 'Differential equations', R`A linear differential equation with constant coefficients becomes algebra once you try $e^{mx}$. The roots tell the whole story: real roots decay or grow, complex roots oscillate, repeated roots pick up an extra $x$.`,
  R`Repeated roots need $(A+Bx)e^{mx}$. Forgetting the $x$ is the most common slip, and it also applies when the forcing term matches a root.`,
  [['Constant coefficients', R`y=c_1e^{m_1x}+c_2e^{m_2x}`], ['Euler–Cauchy', R`x^2y''+axy'+by=0\Rightarrow m(m-1)+am+b=0`], ['Variation of parameters', R`y_p=-y_1\!\int\!\frac{y_2 r}{W}+y_2\!\int\!\frac{y_1 r}{W}`], ['Heat equation', R`u_t=\alpha^2u_{xx}`]],
  [['Complete Differential Equations for GATE and ESE', 'p:PLMaNnDEjr-rVan8zLRSZj5qhlUszIrv-Z'], ['Ordinary Differential Equations, Dr. Trefor Bazett', 'p:PLHXZ9OQGMqxde-SlgmWlCmNHroIWtujBw']], null,
  [[R`The general solution of $y''+4y'+4y=0$ is`, [R`$Ae^{-2x}+Be^{2x}$`, R`$(A+Bx)e^{-2x}$`, R`$A\cos2x+B\sin2x$`, R`$(A+Bx)e^{2x}$`], 1, R`$m^2+4m+4=0$ has the repeated root $-2$.`],
   [R`For $x^2y''-2y=0$, solutions are $x^m$. What is the positive value of $m$?`, null, 2, R`$m(m-1)-2=0$ gives $m=2,-1$.`, 0.01]]);
T('vector', 'Vector calculus', R`Gradient points uphill. Divergence asks "is this point a source?" Curl asks "would a tiny paddle wheel spin here?" The big theorems trade a hard integral over a region for an easier one on its boundary. All of electromagnetics rests on this.`,
  R`Gauss's theorem needs a closed surface. If the surface is open, close it with a lid and subtract the lid's flux.`,
  [['Divergence theorem', R`\oint_S \vec F\cdot d\vec S=\int_V \nabla\cdot\vec F\,dV`], ["Stokes' theorem", R`\oint_C \vec F\cdot d\vec l=\int_S(\nabla\times\vec F)\cdot d\vec S`], ["Green's theorem", R`\oint P\,dx+Q\,dy=\iint(Q_x-P_y)\,dA`], ['Identities', R`\nabla\times\nabla f=0,\quad \nabla\cdot(\nabla\times\vec F)=0`]],
  [['Vector Calculus complete playlist', 'p:PLVCBPCYGv7bA4lGJO1tUEKqB1thieCcLc']], null,
  [[R`Find $\nabla\cdot\vec F$ at $(1,1,1)$ for $\vec F=x^2\hat i+y^2\hat j+z^2\hat k$.`, null, 6, R`$2x+2y+2z=6$.`, 0.01],
   [R`Find the outward flux of $\vec F=x\hat i+y\hat j+z\hat k$ through the unit sphere.`, null, 12.566, R`$\nabla\cdot\vec F=3$, volume is $\frac43\pi$, so flux is $4\pi\approx12.57$.`, 0.05, '4*Math.PI']]);
T('complex', 'Complex analysis', R`An analytic function is so rigid that its values on a loop fix everything inside. That is why a closed integral only cares about the poles it surrounds: add up the residues, multiply by $2\pi i$, done.`,
  R`Check which poles lie inside the contour before computing any residue. A pole outside contributes nothing.`,
  [['Cauchy–Riemann', R`u_x=v_y,\quad u_y=-v_x`], ['Cauchy integral formula', R`f(a)=\frac1{2\pi i}\oint\frac{f(z)}{z-a}dz`], ['Residue theorem', R`\oint f\,dz=2\pi i\sum \mathrm{Res}`], ['Pole of order n', R`\mathrm{Res}=\frac1{(n-1)!}\lim_{z\to a}\frac{d^{n-1}}{dz^{n-1}}(z-a)^nf`]],
  [['Complex Analysis basics for GATE', 'v:gPlLnzz5Os8'], ['Engineering Mathematics for GATE, Vishal Soni', 'p:PLs5_Rtf2P2r7S1HCmxmyaUJR5vypmeYSF']], null,
  [[R`Find the magnitude of $\oint_{|z|=2}\frac{e^z}{z-1}dz$.`, null, 17.08, R`The pole $z=1$ is inside. The integral is $2\pi i\,e$, with magnitude $17.08$.`, 0.1, '2*Math.PI*Math.E'],
   [R`The residue of $\frac1{z^2+1}$ at $z=i$ is`, ['$i/2$', '$-i/2$', '$1/2$', '$2i$'], 1, R`$\frac1{2z}$ at $z=i$ is $\frac1{2i}=-\frac i2$.`]]);
T('probability', 'Probability and statistics', R`Probability is careful counting. Conditioning means shrinking the world to the cases you know happened, then counting again inside it. A distribution is a recipe for spreading a total of 1 across the possible outcomes.`,
  R`Independent and mutually exclusive are different ideas. Two exclusive events with nonzero probability can never be independent.`,
  [["Bayes' theorem", R`P(A|B)=\frac{P(B|A)P(A)}{P(B)}`], ['Poisson', R`P(k)=\frac{\lambda^ke^{-\lambda}}{k!},\ \mu=\sigma^2=\lambda`], ['Exponential', R`f(x)=\lambda e^{-\lambda x},\ \mu=\tfrac1\lambda`], ['Variance', R`\sigma^2=E[X^2]-E[X]^2`], ['Correlation', R`\rho=\frac{\mathrm{cov}(X,Y)}{\sigma_X\sigma_Y}`]],
  [['Probability and Statistics, GATE Unacademy', 'p:PLk7ptZcI9vmid8UAvmwu_fCu1FEfxPQN6'], ['Probability and Statistics for BTech', 'p:PLaKuhNGl3vKnpajrY9Ya68i8Z3lHuiBY0']], 'gauss',
  [[R`Two fair dice are rolled and the first shows an even number. What is the probability that the sum is 7?`, ['1/12', '1/6', '1/4', '1/3'], 1, R`Whatever the first die shows, exactly one value of the second gives 7, so it is $1/6$.`],
   [R`Calls arrive as Poisson with mean 2 per minute. Find the probability of no call in a minute.`, null, 0.1353, R`$P(0)=e^{-2}=0.135$.`, 0.003, 'Math.exp(-2)']]);

subject('signals', 'Networks, signals and systems', 'Networks & signals', 'Circuits as systems, signals as sums of waves.', [
  ['Network Theory, Neso Academy', 'p:PLBlnK6fEyqRgLR-hMp7wem-bdVN1iEhsh'],
  ['Signals and Systems full lectures', 'p:PLKqQa2b_GjJI-6GNFPAQe2EP3b-pELlJn'],
  ['Network Analysis and Synthesis', 'p:PL-JvKqQx2Atd-cUDWknFYW892ynfhh9lV']]);
T('circuits', 'Circuit theorems', R`Any linear two-terminal mess of sources and resistors looks from outside like one battery and one resistor. That is Thevenin. Once you believe it, most circuit questions shrink to a single loop.`,
  R`To find $R_{th}$, kill only independent sources. With dependent sources present, apply a test source or use $V_{oc}/I_{sc}$.`,
  [['Thevenin and Norton', R`R_{th}=\frac{V_{oc}}{I_{sc}}`], ['Maximum power', R`P_{max}=\frac{V_{th}^2}{4R_{th}}`], ['Delta to wye', R`R_a=\frac{R_{ab}R_{ca}}{R_{ab}+R_{bc}+R_{ca}}`], ['Superposition', R`v=\sum v_k\ \text{(one source at a time)}`]],
  [["Thevenin's theorem, network theory", 'v:veAFVTIpKyM'], ['Network Theory, Neso Academy', 'p:PLBlnK6fEyqRgLR-hMp7wem-bdVN1iEhsh'], ["Thevenin's theorem solved problem", 'v:faG-VgKx4so']], 'power',
  [[R`A 12 V source feeds a series 6 Ω resistor, then a 3 Ω resistor across the output. What is the maximum power, in watts, available to a load at the output?`, null, 2, R`$V_{th}=12\cdot\frac3{9}=4$ V, $R_{th}=6\parallel3=2$ Ω, $P=\frac{16}{8}=2$ W.`, 0.02, '4*4/(4*2)'],
   [R`A circuit contains a dependent source and no independent source. Its Thevenin voltage is`, ['Always zero', 'Equal to the dependent source', 'Infinite', 'Undefined'], 0, R`With nothing independent to excite it, $V_{oc}=0$. The circuit is just an equivalent resistance.`]]);
T('ac', 'Phasors, power and resonance', R`A phasor freezes a spinning sine wave so you can use ordinary algebra. Inductors push the current late, capacitors push it early, and at resonance the two cancel exactly, so only the resistor is left.`,
  R`If the load can only be a pure resistor, maximum power needs $R_L=|Z_{th}|$, not $R_{th}$.`,
  [['Complex power', R`S=VI^*=P+jQ`], ['Resonance', R`\omega_0=\frac1{\sqrt{LC}}`], ['Quality factor (series)', R`Q=\frac{\omega_0L}{R}=\frac1R\sqrt{\frac LC}`], ['Bandwidth', R`BW=\frac{\omega_0}{Q}`], ['Max power', R`Z_L=Z_{th}^*`]],
  [['Network Theory, Neso Academy', 'p:PLBlnK6fEyqRgLR-hMp7wem-bdVN1iEhsh'], ['Network Analysis and Synthesis', 'p:PL-JvKqQx2Atd-cUDWknFYW892ynfhh9lV']], 'resonance',
  [[R`A series RLC circuit has $R=10$ Ω, $L=10$ mH and $C=1$ µF. Find its quality factor.`, null, 10, R`$\omega_0=10^4$ rad/s, so $Q=\frac{10^4\cdot0.01}{10}=10$.`, 0.1, 'Math.sqrt(0.01/1e-6)/10'],
   [R`A source has impedance $3+j4$ Ω. The load must be purely resistive. Which value, in Ω, takes maximum power?`, null, 5, R`$R_L=|Z|=\sqrt{9+16}=5$ Ω.`, 0.02]]);
T('transient', 'RL, RC and RLC transients', R`Capacitors refuse to change voltage instantly and inductors refuse to change current instantly. So every transient is a journey from a starting value to a final value, and the time constant sets the pace.`,
  R`At $t=0^+$ use the capacitor voltage and inductor current from $t=0^-$. Everything else is allowed to jump.`,
  [['First-order response', R`x(t)=x(\infty)+[x(0^+)-x(\infty)]e^{-t/\tau}`], ['Time constants', R`\tau=RC,\quad \tau=\frac LR`], ['Series RLC', R`\alpha=\frac R{2L},\quad \omega_0=\frac1{\sqrt{LC}}`], ['Damping', R`\alpha>\omega_0:\text{over},\ \alpha=\omega_0:\text{critical},\ \alpha<\omega_0:\text{under}`]],
  [['Circuit Analysis: Transient Analysis', 'p:PLAgQu9xXSXOPOE4d9rzb8iDCeqCiso7v6'], ['Network Theory, Neso Academy', 'p:PLBlnK6fEyqRgLR-hMp7wem-bdVN1iEhsh']], 'rlc',
  [[R`An uncharged 10 µF capacitor charges from 10 V through 10 kΩ. Find its voltage at $t=0.2$ s.`, null, 8.647, R`$\tau=0.1$ s, so $v=10(1-e^{-2})=8.65$ V.`, 0.05, '10*(1-Math.exp(-2))'],
   [R`A series RLC circuit has $R=2$ Ω, $L=1$ H, $C=1$ F. Its response is`, ['Overdamped', 'Critically damped', 'Underdamped', 'Undamped'], 1, R`$\alpha=\frac{2}{2}=1$ and $\omega_0=1$. Equal means critically damped.`]]);
T('twoport', 'Two-port networks', R`Seal a circuit in a box with an input pair and an output pair. Four numbers describe everything it can do. Pick the set that makes connecting boxes easy: z for series, y for parallel, ABCD for a chain.`,
  R`ABCD uses $-I_2$ (current leaving port 2). Watch the arrow in the figure.`,
  [['z-parameters', R`V_1=z_{11}I_1+z_{12}I_2`], ['ABCD', R`\begin{bmatrix}V_1\\I_1\end{bmatrix}=\begin{bmatrix}A&B\\C&D\end{bmatrix}\begin{bmatrix}V_2\\-I_2\end{bmatrix}`], ['Reciprocal', R`z_{12}=z_{21},\ y_{12}=y_{21},\ AD-BC=1`], ['Symmetric', R`z_{11}=z_{22},\ A=D`]],
  [['ABCD parameters of a two-port', 'v:QQ410WT0yW8'], ['h-parameters worked example', 'v:sBhKIhH1K1U'], ['Thevenin equivalent of a two-port', 'v:nIsnCzJeuOs']], null,
  [[R`A T-network has series arms of 2 Ω (input side) and 3 Ω (output side), and a 5 Ω shunt arm. Find $z_{11}$ in Ω.`, null, 7, R`With port 2 open, $z_{11}=2+5=7$ Ω. Also $z_{12}=5$ Ω.`, 0.02],
   [R`Two networks are cascaded. The overall matrix is the product of their`, ['z matrices', 'y matrices', 'h matrices', 'ABCD matrices'], 3, R`The output variables of one ABCD stage are the input variables of the next, so the matrices multiply.`]]);
T('lti', 'LTI systems and convolution', R`If you know how a system answers one tiny tap (the impulse response), you know how it answers everything: any input is a row of scaled, delayed taps. Convolution just adds up all those echoes.`,
  R`Stability needs $h$ to be absolutely summable. Causality needs $h=0$ for negative time. They are separate tests.`,
  [['Convolution', R`y(t)=\int x(\tau)h(t-\tau)\,d\tau`], ['Stable', R`\int|h(t)|dt<\infty`], ['Causal', R`h(t)=0,\ t<0`], ['Group delay', R`\tau_g=-\frac{d\phi}{d\omega}`], ['Phase delay', R`\tau_p=-\frac{\phi(\omega)}{\omega}`]],
  [['Signals and Systems full lectures', 'p:PLKqQa2b_GjJI-6GNFPAQe2EP3b-pELlJn'], ['Discrete-time signals lectures, IIT professors', 'v:0bs6nnVoG5Q']], 'conv',
  [[R`$x[n]=\{1,1,1\}$ and $h[n]=\{1,2\}$, both starting at $n=0$. Find $y[1]$.`, null, 3, R`$y=\{1,3,3,2\}$, so $y[1]=1\cdot2+1\cdot1=3$.`, 0.01],
   [R`A system has $h(t)=e^{2t}u(-t)$. It is`, ['Causal and stable', 'Causal and unstable', 'Non-causal and stable', 'Non-causal and unstable'], 2, R`It lives in negative time, so non-causal. Its area is $\int_{-\infty}^0e^{2t}dt=\frac12$, which is finite, so stable.`]]);
T('fourier', 'Fourier series and transform', R`Every signal is a chord. Fourier tells you which notes are in it and how loud each one is. Sharp edges in time need many high notes; a short pulse in time is always wide in frequency.`,
  R`The $\frac1{2\pi}$ moves depending on whether you use $\omega$ or $f$. Decide once at the top of the question.`,
  [['Transform', R`X(\omega)=\int x(t)e^{-j\omega t}dt`], ['Series', R`c_k=\frac1T\int_Tx(t)e^{-jk\omega_0t}dt`], ['Parseval', R`\int|x|^2dt=\frac1{2\pi}\int|X|^2d\omega`], ['Decaying exponential', R`e^{-at}u(t)\leftrightarrow\frac1{a+j\omega}`], ['Time scaling', R`x(at)\leftrightarrow\frac1{|a|}X\!\left(\frac\omega a\right)`]],
  [['Fourier Transform, Neso Academy', 'p:PLBlnK6fEyqRhkN2yGQpH40Pk-paIJzzvv'], ['Fourier Transform, Engineering Funda', 'p:PLgwJf8NK-2e5uj3COye2craTD6zrXQt7R'], ['Fourier series and transform lectures', 'p:PLqaCBRYJhA4bpJIsUt1fTjvIhVHgMSeNj']], 'fourier',
  [[R`Find $|X(\omega)|$ at $\omega=4$ rad/s for $x(t)=e^{-3t}u(t)$.`, null, 0.2, R`$\frac1{\sqrt{9+16}}=0.2$.`, 0.003],
   [R`A periodic signal has half-wave symmetry. Its Fourier series contains`, ['Only even harmonics', 'Only odd harmonics', 'Only sine terms', 'A DC term'], 1, R`$x(t+T/2)=-x(t)$ cancels every even harmonic, including DC.`]]);
T('sampling', 'Sampling and reconstruction', R`Film a spinning wheel too slowly and it seems to turn backwards. Sampling does the same to signals: anything above half the sampling rate folds back and pretends to be a lower frequency.`,
  R`Squaring a signal doubles its bandwidth, so the Nyquist rate doubles too.`,
  [['Nyquist rate', R`f_s\ge2f_{max}`], ['Sampled spectrum', R`X_s(f)=f_s\sum_kX(f-kf_s)`], ['Alias frequency', R`f_a=|f-kf_s|`], ['Ideal reconstruction', R`x(t)=\sum x[n]\,\mathrm{sinc}\!\left(\tfrac{t-nT}{T}\right)`]],
  [['Aliasing, convolution and the sampling theorem', 'v:0AMY1EfYhqE'], ['Signals and Systems full lectures', 'p:PLKqQa2b_GjJI-6GNFPAQe2EP3b-pELlJn']], 'sampling',
  [[R`A 3 kHz cosine is sampled at 4 kHz. Which frequency, in kHz, appears after an ideal 2 kHz low-pass filter?`, null, 1, R`$|3-4|=1$ kHz.`, 0.01],
   [R`Find the Nyquist rate in Hz for $\left(\frac{\sin100\pi t}{\pi t}\right)^2$.`, null, 200, R`$\frac{\sin100\pi t}{\pi t}$ reaches 50 Hz. Squaring gives 100 Hz, so the Nyquist rate is 200 Hz.`, 1]]);
T('laplace', 'Laplace and z-transforms', R`Fourier asks how a system answers steady waves. Laplace and z also allow growing and dying waves, so you can see poles. Where the poles sit decides everything: how fast it rings, whether it settles, whether it blows up.`,
  R`The same $X(z)$ can belong to two different signals. The region of convergence decides which one.`,
  [['Final value', R`x(\infty)=\lim_{s\to0}sX(s)\ \text{(stable poles only)}`], ['Derivative', R`\dot x\leftrightarrow sX(s)-x(0^-)`], ['Right-sided', R`a^nu[n]\leftrightarrow\frac1{1-az^{-1}},\ |z|>|a|`], ['Left-sided', R`-a^nu[-n-1]\leftrightarrow\frac1{1-az^{-1}},\ |z|<|a|`]],
  [['Z-Transform, Neso Academy', 'p:PLBlnK6fEyqRhMF6jWHU5LgxAp2Wax6P_K'], ['Z Transform, Engineering Funda', 'p:PLgwJf8NK-2e6BCgJnyv00Ivd1aKoqNAX8'], ['MIT Signals and Systems: the Laplace transform', 'v:GSag8uxQ2hA']], 'zplane',
  [[R`$X(z)=\frac1{1-0.5z^{-1}}$ with $|z|<0.5$. Then $x[n]$ is`, [R`$(0.5)^nu[n]$`, R`$-(0.5)^nu[n]$`, R`$-(0.5)^nu[-n-1]$`, R`$(0.5)^nu[-n-1]$`], 2, R`An ROC inside the pole means a left-sided signal, with the minus sign.`],
   [R`$X(s)=\frac{10}{s(s+5)}$. Find $x(\infty)$.`, null, 2, R`$\lim_{s\to0}\frac{10}{s+5}=2$. The other pole is in the left half plane, so the theorem applies.`, 0.02]]);
T('dsp', 'DFT and digital filters', R`The DTFT is a continuous spectrum. The DFT samples it at $N$ evenly spaced points, which is what a computer can hold. FIR filters look back only at inputs; IIR filters also feed back their own output.`,
  R`Multiplying two DFTs gives circular convolution. For linear convolution, zero-pad to at least $L+M-1$ points.`,
  [['DFT', R`X[k]=\sum_{n=0}^{N-1}x[n]e^{-j2\pi kn/N}`], ['Linear phase FIR', R`h[n]=\pm h[N-1-n],\ \tau_g=\frac{N-1}2`], ['Bilinear transform', R`s=\frac2T\frac{1-z^{-1}}{1+z^{-1}}`], ['FFT cost', R`\frac N2\log_2N\ \text{multiplications}`]],
  [['The Z-Transform and discrete-time systems', 'p:PLdciPPorsHulgKbIuP770TkF4V0vZ3i1O'], ['Discrete-time signals lectures, IIT professors', 'v:0bs6nnVoG5Q']], 'zplane',
  [[R`A symmetric FIR filter has 11 taps. Find its group delay in samples.`, null, 5, R`$(11-1)/2=5$.`, 0.01],
   [R`What is the smallest DFT size that gives linear convolution of sequences of length 5 and 4?`, null, 8, R`$5+4-1=8$.`, 0.01]]);

subject('devices', 'Electronic devices', 'Devices', 'What electrons actually do inside silicon.', [
  ['Modern Semiconductor Devices for ICs', 'p:PLBDB2c4Mp7hABqyBf9nXvTRWi2OwgWcWI'],
  ['PN Junction Concepts', 'p:PLgG3VRIaPeXOcAZSF962G0I7J-IfVj66V']]);
T('bands', 'Energy bands and carriers', R`Think of a two-storey car park. The lower floor (valence band) is full, so nothing moves. Give an electron enough energy to reach the upper floor and both it and the hole it left can move. Doping adds cars or empty bays on purpose.`,
  R`$np=n_i^2$ holds only at thermal equilibrium. With light or bias applied, it does not.`,
  [['Mass action', R`np=n_i^2`], ['Fermi level (n-type)', R`E_F-E_i=kT\ln\frac{N_D}{n_i}`], ['Intrinsic density', R`n_i\propto T^{3/2}e^{-E_g/2kT}`], ['Thermal voltage', R`V_T=\frac{kT}q\approx26\text{ mV at 300 K}`]],
  [['Electronic devices for GATE, syllabus lecture', 'v:PK-WGGJeAt8'], ['Electronic Devices and Circuits overview', 'v:gn1XPKxYINM']], null,
  [[R`Silicon has $n_i=1.5\times10^{10}$ and $N_D=10^{16}$ per cm³. The hole density is $k\times10^4$ per cm³. Find $k$.`, null, 2.25, R`$p=\frac{(1.5\times10^{10})^2}{10^{16}}=2.25\times10^4$.`, 0.02, '1.5e10**2/1e16/1e4'],
   [R`Heating an n-type semiconductor strongly moves its Fermi level`, ['Up to the conduction band', 'Towards the middle of the gap', 'Down to the valence band', 'Not at all'], 1, R`Thermally made pairs swamp the dopants, so it becomes intrinsic and $E_F$ approaches mid-gap.`]]);
T('transport', 'Drift, diffusion and continuity', R`Carriers move for two reasons. A field pushes them (drift), or a crowd spreads out (diffusion). Einstein's relation says the two are the same jiggling seen from two sides.`,
  R`Electron diffusion current is $+qD_n\frac{dn}{dx}$; hole diffusion current is $-qD_p\frac{dp}{dx}$. The sign flips with the charge.`,
  [['Conductivity', R`\sigma=q(n\mu_n+p\mu_p)`], ['Electron current', R`J_n=qn\mu_nE+qD_n\frac{dn}{dx}`], ['Einstein relation', R`\frac D\mu=V_T`], ['Diffusion length', R`L=\sqrt{D\tau}`], ['Continuity', R`\frac{\partial p}{\partial t}=-\frac1q\frac{\partial J_p}{\partial x}+G-U`]],
  [['Modern Semiconductor Devices for ICs', 'p:PLBDB2c4Mp7hABqyBf9nXvTRWi2OwgWcWI'], ['Carrier transport, GATE EC 2008 problem', 'v:z33aes1F21s']], null,
  [[R`Electron mobility is 1350 cm²/V·s at 300 K, with $V_T=26$ mV. Find $D_n$ in cm²/s.`, null, 35.1, R`$D=\mu V_T=1350\times0.026=35.1$.`, 0.3, '1350*0.026'],
   [R`An n-type bar has $n=10^{16}$ cm⁻³ and $\mu_n=1350$ cm²/V·s. Find its conductivity in S/cm, with $q=1.6\times10^{-19}$ C.`, null, 2.16, R`$\sigma=qn\mu=1.6\times10^{-19}\cdot10^{16}\cdot1350=2.16$.`, 0.03, '1.6e-19*1e16*1350']]);
T('pn', 'P-N junction and Zener', R`Join p and n and carriers rush across, leaving behind charged atoms that build a wall. Forward bias lowers the wall, and current grows exponentially. Reverse bias raises it, until the field is strong enough to break through.`,
  R`The depletion region reaches further into the lightly doped side, because $N_Ax_p=N_Dx_n$.`,
  [['Built-in potential', R`V_{bi}=V_T\ln\frac{N_AN_D}{n_i^2}`], ['Width', R`W=\sqrt{\frac{2\varepsilon}{q}\left(\frac1{N_A}+\frac1{N_D}\right)(V_{bi}-V)}`], ['Diode law', R`I=I_s\left(e^{V/\eta V_T}-1\right)`], ['Junction capacitance', R`C_j=\frac{\varepsilon A}W`], ['Small-signal resistance', R`r_d=\frac{\eta V_T}{I}`]],
  [['PN Junction Concepts', 'p:PLgG3VRIaPeXOcAZSF962G0I7J-IfVj66V'], ['Modern Semiconductor Devices for ICs', 'p:PLBDB2c4Mp7hABqyBf9nXvTRWi2OwgWcWI']], 'pn',
  [[R`Find $V_{bi}$ in volts for $N_A=10^{17}$, $N_D=10^{16}$, $n_i=1.5\times10^{10}$ cm⁻³ and $V_T=26$ mV.`, null, 0.757, R`$0.026\ln\frac{10^{33}}{2.25\times10^{20}}=0.757$ V.`, 0.006, '0.026*Math.log(1e33/2.25e20)'],
   [R`In a p⁺n junction, most of the depletion region lies in`, ['The p⁺ side', 'The n side', 'Both equally', 'Neither side'], 1, R`Charge balance puts more width on the lightly doped side.`]]);
T('bjt', 'Bipolar transistor', R`A thin base sits between an emitter that throws carriers and a collector that catches them. Because the base is thin, nearly all get across. A small base current controls a large collector current.`,
  R`Find the region first. If your active-region answer gives $V_{CE}<0.2$ V, the transistor is saturated and $I_C\neq\beta I_B$.`,
  [['Current gain', R`\beta=\frac\alpha{1-\alpha}`], ['Collector current', R`I_C=I_Se^{V_{BE}/V_T}`], ['Early effect', R`r_o=\frac{V_A}{I_C}`], ['Leakage', R`I_{CEO}=(1+\beta)I_{CBO}`]],
  [['BJT, MOSFET and MOS capacitor basics with example', 'v:3Pd1JkYGwcg'], ['Analog Electronics, Neso Academy', 'p:PLBlnK6fEyqRiw-GZRqfnlVIBz9dxrqHJS']], null,
  [[R`A BJT has $\alpha=0.99$. Find $\beta$.`, null, 99, R`$\frac{0.99}{0.01}=99$.`, 0.2],
   [R`The Early effect comes from`, ['Avalanche multiplication', 'Base width shrinking as $V_{CB}$ rises', 'Emitter crowding', 'Temperature rise'], 1, R`More reverse bias widens the collector junction into the base, narrows the neutral base and raises $I_C$ slightly.`]]);
T('moscap', 'MOS capacitor', R`A gate, a thin insulator, and silicon. Turn the voltage up and the surface goes through three moods: carriers pile up, then get pushed away, then the opposite type appears. That last layer is the channel of every MOSFET.`,
  R`At high frequency the inversion layer cannot follow the signal, so the C–V curve stays at its minimum.`,
  [['Fermi potential', R`\phi_F=V_T\ln\frac{N_A}{n_i}`], ['Strong inversion', R`\psi_s=2\phi_F`], ['Threshold', R`V_T=V_{FB}+2\phi_F+\frac{\sqrt{2\varepsilon_sqN_A\,2\phi_F}}{C_{ox}}`], ['Oxide capacitance', R`C_{ox}=\frac{\varepsilon_{ox}}{t_{ox}}`]],
  [['MOS capacitor: accumulation, depletion, inversion', 'v:9FPZQeLkCnE'], ['BJT, MOSFET and MOS capacitor basics', 'v:3Pd1JkYGwcg']], null,
  [[R`For $N_A=10^{16}$ and $n_i=1.5\times10^{10}$ cm⁻³ with $kT/q=26$ mV, find the surface potential at strong inversion in volts.`, null, 0.697, R`$2\phi_F=2\cdot0.026\ln(6.67\times10^5)=0.697$ V.`, 0.006, '2*0.026*Math.log(1e16/1.5e10)'],
   [R`Making the oxide thinner`, ['Raises $C_{ox}$', 'Lowers $C_{ox}$', 'Leaves $C_{ox}$ unchanged', 'Removes the depletion region'], 0, R`$C_{ox}=\varepsilon_{ox}/t_{ox}$, so a thinner oxide gives a larger capacitance.`]]);
T('mosfet', 'MOSFET and scaling', R`The gate voltage digs a channel. A small drain voltage makes the channel behave like a resistor. A large one pinches it off at the drain end, and the current stops caring about $V_{DS}$: that is saturation.`,
  R`Always compare $V_{DS}$ with $V_{GS}-V_{TH}$ before choosing a formula.`,
  [['Saturation', R`I_D=\tfrac12\mu C_{ox}\tfrac WL(V_{GS}-V_{TH})^2(1+\lambda V_{DS})`], ['Triode', R`I_D=\mu C_{ox}\tfrac WL\left[(V_{GS}-V_{TH})V_{DS}-\tfrac{V_{DS}^2}2\right]`], ['Transconductance', R`g_m=\frac{2I_D}{V_{OV}}=\sqrt{2\mu C_{ox}\tfrac WLI_D}`], ['Constant-field scaling', R`L,W,t_{ox},V\to\frac1S,\ N_A\to S,\ P\to\frac1{S^2}`]],
  [['MOSFET conceptual lecture for GATE ECE', 'v:eoJyWrY3bkM'], ['Modern Semiconductor Devices for ICs', 'p:PLBDB2c4Mp7hABqyBf9nXvTRWi2OwgWcWI']], 'mosfet',
  [[R`An NMOS has $\mu C_{ox}\frac WL=1$ mA/V² and $V_{TH}=1$ V. Find $I_D$ in mA at $V_{GS}=3$ V and $V_{DS}=5$ V, ignoring $\lambda$.`, null, 2, R`$V_{DS}>2$ V, so saturation: $\frac12\cdot1\cdot2^2=2$ mA.`, 0.02],
   [R`For the same device at $V_{GS}=3$ V and very small $V_{DS}$, find the channel resistance in Ω.`, null, 500, R`$r=\frac1{k(V_{GS}-V_{TH})}=\frac1{10^{-3}\cdot2}=500$ Ω.`, 2]]);
T('opto', 'LED, photodiode and solar cell', R`Three uses of one junction. An LED turns falling electrons into light. A photodiode, in reverse bias, turns light into current. A solar cell does the same with no bias at all and delivers power.`,
  R`LEDs need a direct band gap. Silicon is indirect, so it makes good detectors and solar cells but poor emitters.`,
  [['Wavelength', R`\lambda(\mu m)=\frac{1.24}{E_g(eV)}`], ['Solar cell current', R`I=I_L-I_0\left(e^{V/V_T}-1\right)`], ['Open-circuit voltage', R`V_{oc}=V_T\ln\left(1+\frac{I_L}{I_0}\right)`], ['Fill factor', R`FF=\frac{P_{max}}{V_{oc}I_{sc}}`], ['Responsivity', R`\mathcal R=\eta\frac{\lambda(\mu m)}{1.24}`]],
  [['Electronic devices for GATE, syllabus lecture', 'v:PK-WGGJeAt8'], ['Electronic Devices and Circuits overview', 'v:gn1XPKxYINM']], null,
  [[R`GaAs has $E_g=1.42$ eV. Find its emission wavelength in µm.`, null, 0.873, R`$1.24/1.42=0.873$ µm, in the infrared.`, 0.006, '1.24/1.42'],
   [R`A solar cell has $V_{oc}=0.6$ V, $I_{sc}=3$ A and gives 1.35 W at best. Find its fill factor.`, null, 0.75, R`$1.35/1.8=0.75$.`, 0.01]]);

subject('analog', 'Analog circuits', 'Analog', 'Biasing, gain, and keeping amplifiers honest.', [
  ['Analog Electronics, Neso Academy', 'p:PLBlnK6fEyqRiw-GZRqfnlVIBz9dxrqHJS'],
  ['Analog IC Design, IIT Madras (Prof. Nagendra Krishnapura)', 'p:PLbMVogVj5nJRlMz5diOg9wBizaU6-egJc']]);
T('diodeckt', 'Diode circuits', R`Treat an ideal diode as a one-way door. Guess whether it is open or closed, solve the circuit, then check your guess. Clippers cut the wave, clampers lift it, rectifiers fold it.`,
  R`A clamper moves the whole waveform without changing its shape. Peak-to-peak stays the same.`,
  [['Half-wave average', R`V_{dc}=\frac{V_m}\pi`], ['Full-wave average', R`V_{dc}=\frac{2V_m}\pi`], ['Ripple (capacitor filter)', R`V_r\approx\frac{I_{dc}}{fC}`], ['Peak inverse voltage', R`\text{bridge }V_m,\ \text{centre-tap }2V_m`]],
  [['Analog Electronics, Neso Academy', 'p:PLBlnK6fEyqRiw-GZRqfnlVIBz9dxrqHJS']], 'clipper',
  [[R`An ideal half-wave rectifier has a 10 V peak sine input. Find the average output in volts.`, null, 3.183, R`$10/\pi=3.18$ V.`, 0.03, '10/Math.PI'],
   [R`A clamper works well when its discharge time constant is`, ['Much smaller than the period', 'Equal to the period', 'Much larger than the period', 'Zero'], 2, R`The capacitor must hold its voltage through the whole cycle, so $RC\gg T$.`]]);
T('amp', 'Biasing and small-signal amplifiers', R`Bias puts the transistor at a good resting point. Then you zoom in so far that its curve looks like a straight line, and the whole device becomes one number: $g_m$. Gain is $g_m$ times the resistance the current sees.`,
  R`An unbypassed emitter or source resistor cuts the gain. Check whether the bypass capacitor is really across all of it.`,
  [['BJT', R`g_m=\frac{I_C}{V_T},\quad r_\pi=\frac\beta{g_m}`], ['Common emitter / source', R`A_v=-g_m(R_C\parallel r_o)`], ['With degeneration', R`A_v=\frac{-g_mR_D}{1+g_mR_S}`], ['Follower', R`A_v\approx1,\ R_{out}\approx\frac1{g_m}`]],
  [['Analog Electronics, Neso Academy', 'p:PLBlnK6fEyqRiw-GZRqfnlVIBz9dxrqHJS'], ['Analog IC Design, IIT Madras', 'p:PLbMVogVj5nJRlMz5diOg9wBizaU6-egJc']], null,
  [[R`A common-emitter stage has $I_C=1$ mA, $R_C=5$ kΩ, $V_T=26$ mV and $r_o\to\infty$. Find $|A_v|$.`, null, 192.3, R`$g_m=38.46$ mS, times 5 kΩ gives 192.3.`, 1.5, '1e-3/0.026*5000'],
   [R`Which stage is best for driving a low-resistance load?`, ['Common emitter', 'Common base', 'Emitter follower', 'Common source'], 2, R`The follower has high input and low output resistance, with gain close to 1.`]]);
T('freqresp', 'Frequency response', R`Big coupling capacitors block slow signals, tiny internal ones short out fast signals, and the amplifier is flat in between. The Miller effect makes one tiny capacitor look huge, because its far end swings with the amplified signal.`,
  R`Miller multiplication needs the gain between the two capacitor nodes, with its sign. For inverting gain $-A$, the input sees $C(1+A)$.`,
  [['Miller capacitance', R`C_{in}=C(1-A_v)`], ['Upper cut-off', R`f_H=\frac1{2\pi R_{eq}C_{eq}}`], ['Gain–bandwidth', R`A\cdot BW=\text{constant}`], ['Transition frequency', R`f_T=\frac{g_m}{2\pi(C_{gs}+C_{gd})}`]],
  [['Differential amplifier frequency response, Dr. Hesham Omran', 'v:1rv18G5un5Y'], ['Analog Electronics, Neso Academy', 'p:PLBlnK6fEyqRiw-GZRqfnlVIBz9dxrqHJS']], 'gbw',
  [[R`$C_{gd}=2$ pF and the stage gain is $-50$. Find the Miller input capacitance in pF.`, null, 102, R`$2(1+50)=102$ pF.`, 0.5],
   [R`An op-amp has a 1 MHz gain–bandwidth product. Find its bandwidth in kHz at a closed-loop gain of 20.`, null, 50, R`$1000/20=50$ kHz.`, 0.3]]);
T('diffpair', 'Differential pairs and current mirrors', R`Two matched transistors share one tail current. They respond to the difference between inputs and ignore what is common to both, such as noise. Current mirrors copy a reference current so every stage on a chip can be biased from one source.`,
  R`A mirror copies in the ratio of $W/L$, and only while the output device stays in saturation.`,
  [['Differential gain', R`A_d=g_mR_D`], ['Common-mode gain', R`A_{cm}\approx-\frac{R_D}{2R_{SS}}`], ['CMRR', R`20\log_{10}\left|\frac{A_d}{A_{cm}}\right|`], ['MOS mirror', R`I_{out}=I_{ref}\frac{(W/L)_2}{(W/L)_1}`]],
  [['Differential amplifier small-signal, Dr. Hesham Omran', 'v:FUGQ3mszJV4'], ['Differential amplifier with current-mirror load', 'v:PMbjdfqIk6A']], null,
  [[R`$A_d=1000$ and $A_{cm}=0.1$. Find the CMRR in dB.`, null, 80, R`$20\log_{10}10^4=80$ dB.`, 0.3],
   [R`A mirror has $(W/L)_1=2$ and $(W/L)_2=6$ with $I_{ref}=100$ µA. Find $I_{out}$ in µA.`, null, 300, R`Ratio 3 gives 300 µA.`, 1]]);
T('opamp', 'Op-amp circuits and active filters', R`With negative feedback, an op-amp does whatever it takes to keep its two inputs at the same voltage, and draws no input current. Those two facts solve nearly every op-amp question.`,
  R`The "virtual short" fails without negative feedback. In comparators and Schmitt triggers the inputs are not equal.`,
  [['Inverting', R`A=-\frac{R_f}{R_1}`], ['Non-inverting', R`A=1+\frac{R_f}{R_1}`], ['Integrator', R`v_o=-\frac1{RC}\int v_i\,dt`], ['Second-order low-pass', R`H=\frac{K\omega_0^2}{s^2+\frac{\omega_0}Qs+\omega_0^2}`]],
  [['Schmitt trigger, integrator and differentiator', 'v:eVaEH8aulm0'], ['Instrumentation amplifier and op-amp frequency response', 'v:R8QtG__1nGY'], ['Analog Electronics, Neso Academy', 'p:PLBlnK6fEyqRiw-GZRqfnlVIBz9dxrqHJS']], null,
  [[R`An inverting amplifier has $R_f=100$ kΩ, $R_1=10$ kΩ and $V_{in}=0.5$ V. Find $V_{out}$ in volts.`, null, -5, R`$-10\times0.5=-5$ V.`, 0.03],
   [R`A square wave drives an ideal op-amp integrator. The output is`, ['A square wave', 'A triangular wave', 'A sine wave', 'A train of spikes'], 1, R`Integrating a constant gives a ramp; alternating signs give a triangle.`]]);
T('osc', 'Schmitt triggers and oscillators', R`Positive feedback has two faces. Strong, it snaps: a Schmitt trigger remembers which side it was on, so noise cannot make it chatter. Balanced exactly, it sings: an oscillator feeds its own output back with the right size and phase.`,
  R`Barkhausen needs both conditions: loop gain magnitude 1 and total phase a multiple of 360°.`,
  [['Barkhausen', R`|A\beta|=1,\ \angle A\beta=0^\circ`], ['Wien bridge', R`f=\frac1{2\pi RC},\ A=3`], ['RC phase shift', R`f=\frac1{2\pi RC\sqrt6},\ A=29`], ['Hysteresis (inverting)', R`V_H=\frac{2R_1}{R_1+R_2}V_{sat}`]],
  [['Inverting Schmitt trigger', 'v:HSYVVKrooXQ'], ['Non-inverting Schmitt trigger', 'v:PdC-pnMyQtg'], ['Quick method for Schmitt trigger sums', 'v:aqCL61iXrDs']], null,
  [[R`A Wien bridge oscillator uses $R=10$ kΩ and $C=10$ nF. Find its frequency in Hz.`, null, 1591.5, R`$\frac1{2\pi\cdot10^4\cdot10^{-8}}=1592$ Hz.`, 10, '1/(2*Math.PI*1e4*1e-8)'],
   [R`An inverting Schmitt trigger saturates at ±12 V, with 1 kΩ from the + input to ground and 11 kΩ from output to + input. Find the hysteresis width in volts.`, null, 2, R`Thresholds are $\pm12\cdot\frac1{12}=\pm1$ V, so the width is 2 V.`, 0.02]]);
T('compensation', 'Miller compensation and phase margin', R`Feedback plus delay can turn into applause that never stops: oscillation. Compensation slows one pole on purpose so that the gain falls below 1 before the phase runs out. Phase margin is how much safety is left.`,
  R`Phase margin is read at the gain crossover, not at the phase crossover.`,
  [['Phase margin', R`PM=180^\circ+\angle L(j\omega_{gc})`], ['Dominant pole', R`\omega_{p1}\approx\frac1{g_{m2}R_1R_2C_c}`], ['Unity-gain frequency', R`\omega_u=\frac{g_{m1}}{C_c}`], ['Right half-plane zero', R`\omega_z=\frac{g_{m2}}{C_c}`], ['Slew rate', R`SR=\frac{I_{tail}}{C_c}`]],
  [['Analog IC Design, IIT Madras', 'p:PLbMVogVj5nJRlMz5diOg9wBizaU6-egJc']], 'bode',
  [[R`An op-amp has $A_0=10^5$ with poles at 10 Hz and 1 MHz. In unity-gain feedback, find the exact phase margin in degrees.`, null, 51.8, R`Solving $|L|=1$ gives $f=0.786$ MHz. $PM\approx180-90-\tan^{-1}0.786=51.8^\circ$.`, 0.6, '(()=>{const f=Math.sqrt((Math.sqrt(5)-1)/2);return 90-Math.atan(f)*180/Math.PI})()'],
   [R`Increasing the Miller capacitor in a two-stage op-amp`, ['Raises the slew rate', 'Lowers the unity-gain frequency', 'Raises the DC gain', 'Removes the second pole'], 1, R`$\omega_u=g_{m1}/C_c$ falls. The slew rate falls too.`]]);

subject('digital', 'Digital circuits', 'Digital', 'From a single gate to a pipelined processor.', [
  ['Digital Electronics, Neso Academy', 'p:PLBlnK6fEyqRjMH3mWf6kwqiTbT798eAOm'],
  ['GATE Solved Problems: Digital, Neso Academy', 'p:PLBlnK6fEyqRiHqaYKYVtjQh4o4oXkXZMb']]);
T('numbers', 'Number representation', R`The same bits mean different things under different rules. Two's complement gives the top bit a negative weight, so subtraction becomes addition. Floating point is scientific notation in binary: sign, exponent, fraction.`,
  R`Overflow in two's complement happens only when two numbers of the same sign give a result of the other sign. A carry out is not overflow.`,
  [["Two's complement range", R`-2^{n-1}\ \text{to}\ 2^{n-1}-1`], ['IEEE 754 single', R`(-1)^S\,1.F\times2^{E-127}`], ['Overflow', R`V=C_n\oplus C_{n-1}`]],
  [['Digital Electronics, Neso Academy', 'p:PLBlnK6fEyqRjMH3mWf6kwqiTbT798eAOm']], null,
  [[R`Find the decimal value of the 8-bit two's complement number 11110100.`, null, -12, R`Invert to 00001011, add 1 to get 00001100, which is 12. So the value is $-12$.`, 0.01],
   [R`An IEEE 754 single-precision word has sign 0, exponent bits 10000001 and fraction 0100…0. Find its value.`, null, 5, R`$E=129$, so $1.01_2\times2^2=1.25\times4=5$.`, 0.01]]);
T('kmap', 'Boolean algebra and K-maps', R`A K-map lays out the truth table so that neighbours differ in one variable. A block of 1s means that variable does not matter. Bigger blocks mean fewer gates.`,
  R`The map wraps around: the four corners are neighbours. Use don't-cares only when they make a block bigger.`,
  [['De Morgan', R`\overline{AB}=\bar A+\bar B`], ['Consensus', R`AB+\bar AC+BC=AB+\bar AC`], ['Absorption', R`A+\bar AB=A+B`], ['Functions of n variables', R`2^{2^n}`]],
  [['Digital Electronics, Neso Academy', 'p:PLBlnK6fEyqRjMH3mWf6kwqiTbT798eAOm'], ['GATE Solved Problems: Digital, Neso Academy', 'p:PLBlnK6fEyqRiHqaYKYVtjQh4o4oXkXZMb']], 'kmap',
  [[R`Simplify $F(A,B,C)=\sum m(0,1,2,3)$.`, [R`$A$`, R`$\bar A$`, R`$\bar B$`, R`$\bar A\bar B$`], 1, R`Those four minterms are exactly the cases with $A=0$.`],
   [R`How many different Boolean functions of 3 variables exist?`, null, 256, R`$2^{2^3}=256$.`, 0.1]]);
T('cmos', 'Logic gates and static CMOS', R`A CMOS gate is two switch networks that never fight: PMOS on top pulls up, NMOS below pulls down. Series on one side is parallel on the other. Because only one side conducts, it burns power mainly when it switches.`,
  R`A static CMOS gate is always inverting. An AND needs a NAND plus an inverter.`,
  [['Dynamic power', R`P=\alpha CV_{DD}^2f`], ['Pull-down rule', R`\text{series}=\text{AND},\ \text{parallel}=\text{OR, then invert}`], ['Transistor count', R`2n\ \text{for an n-input gate}`], ['Noise margins', R`NM_L=V_{IL}-V_{OL},\ NM_H=V_{OH}-V_{IH}`]],
  [['Digital Electronics, Neso Academy', 'p:PLBlnK6fEyqRjMH3mWf6kwqiTbT798eAOm']], null,
  [[R`Two NMOS in series pull down, and two PMOS in parallel pull up. The gate is`, ['NOR', 'NAND', 'AND', 'XOR'], 1, R`The output goes low only when both inputs are high: NAND.`],
   [R`A node of 1 pF switches at 100 MHz with $V_{DD}=1.2$ V and $\alpha=1$. Find its dynamic power in µW.`, null, 144, R`$10^{-12}\cdot1.44\cdot10^8=144$ µW.`, 1, '1e-12*1.44*1e8*1e6']]);
T('comb', 'Combinational circuits', R`No memory: the output depends only on the inputs right now. A multiplexer is a rotary switch, and it can build any function if you wire the truth table to its inputs. A decoder lights up one line per input code.`,
  R`A $2^n$:1 MUX with one variable (and its complement) on the data lines makes any function of $n+1$ variables.`,
  [['Full adder', R`S=A\oplus B\oplus C,\ C_o=AB+C(A\oplus B)`], ['Carry look-ahead', R`G=AB,\ P=A\oplus B,\ C_{i+1}=G+PC_i`], ['Gray code', R`g_i=b_i\oplus b_{i+1}`], ['MUX', R`Y=\sum m_iD_i`]],
  [['Digital Electronics, Neso Academy', 'p:PLBlnK6fEyqRjMH3mWf6kwqiTbT798eAOm'], ['GATE Solved Problems: Digital, Neso Academy', 'p:PLBlnK6fEyqRiHqaYKYVtjQh4o4oXkXZMb']], null,
  [[R`What is the smallest single multiplexer that can build any 4-variable function, if inverters are allowed?`, ['2:1', '4:1', '8:1', '16:1'], 2, R`Three variables on the select lines and the fourth on the data lines: 8:1.`],
   [R`Each full adder takes 2 ns to produce its carry. When, in ns, is the final carry of a 16-bit ripple adder ready?`, null, 32, R`$16\times2=32$ ns.`, 0.1]]);
T('seq', 'Flip-flops, counters and FSMs', R`Add feedback to gates and they remember. A flip-flop looks at its input only at the clock edge. Chain them and you can count, shift, or walk through states like a board game with fixed rules.`,
  R`A Mealy output can change between clock edges because it depends on the input. A Moore output depends only on the state.`,
  [['JK', R`Q^+=J\bar Q+\bar KQ`], ['T', R`Q^+=T\oplus Q`], ['Ring / Johnson states', R`n\ /\ 2n`], ['Flip-flops for mod N', R`\lceil\log_2N\rceil`]],
  [['Counter design using the FSM approach', 'v:5WJKslZ-Od0'], ['State machine with D flip-flops', 'v:zX6jUhALAH4'], ['Digital Electronics, Neso Academy', 'p:PLBlnK6fEyqRjMH3mWf6kwqiTbT798eAOm']], null,
  [[R`How many distinct states does a 4-bit Johnson counter use?`, null, 8, R`$2n=8$.`, 0.01],
   [R`Tie $J=K=1$ on a JK flip-flop clocked at 8 MHz. Find the output frequency in MHz.`, null, 4, R`It toggles on each edge, so the frequency halves.`, 0.01]]);
T('timing', 'Setup, hold and critical path', R`Data must arrive before the clock edge (setup) and stay a little after it (hold). The slowest path through the logic decides how fast the clock can run. It is a relay race where the baton must be there before the whistle.`,
  R`Slowing the clock fixes setup violations but never hold violations.`,
  [['Clock period', R`T\ge t_{cq}+t_{comb,max}+t_{su}-t_{skew}`], ['Hold', R`t_{cq,min}+t_{comb,min}\ge t_h+t_{skew}`], ['Maximum frequency', R`f_{max}=\frac1{T_{min}}`]],
  [['Setup, hold and propagation delay explained', 'v:3t8ndX2hqHA'], ['Setup time and hold time of a flip-flop', 'v:QQjI_Aquu6M'], ['Propagation delay, setup and hold times', 'v:g8lRqQ-IfYw']], 'timing',
  [[R`$t_{cq}=2$ ns, the longest logic path is 5 ns and $t_{su}=1$ ns, with no skew. Find the maximum clock frequency in MHz.`, null, 125, R`$T=8$ ns, so 125 MHz.`, 0.5],
   [R`A chip fails hold time. Which change can fix it?`, ['Lower the clock frequency', 'Add delay to the short data path', 'Remove logic from the path', 'Raise the setup time'], 1, R`Hold compares the fastest data path with the same clock edge, so the data must be slowed.`]]);
T('converters', 'ADC and DAC', R`An ADC measures with a ruler that has $2^n$ marks. The leftover error is quantisation noise, and each extra bit halves it. Flash converters check every mark at once; successive approximation plays twenty questions.`,
  R`Flash needs $2^n-1$ comparators. SAR always takes $n$ clock cycles. A counter-type ADC can take up to $2^n-1$.`,
  [['Step size', R`\Delta=\frac{V_{FS}}{2^n}`], ['Quantisation noise', R`\frac{\Delta^2}{12}`], ['SQNR (sine)', R`6.02n+1.76\text{ dB}`], ['Flash', R`2^n-1\ \text{comparators}`]],
  [['Digital Electronics, Neso Academy', 'p:PLBlnK6fEyqRjMH3mWf6kwqiTbT798eAOm']], 'quant',
  [[R`Find the ideal SQNR in dB of a 10-bit ADC with a full-scale sine input.`, null, 61.96, R`$6.02\cdot10+1.76=61.96$ dB.`, 0.2, '60.2+1.76'],
   [R`How many comparators does a 6-bit flash ADC need?`, null, 63, R`$2^6-1=63$.`, 0.1]]);
T('memory', 'Semiconductor memories', R`SRAM is a pair of inverters holding each other up, so it is fast and big. DRAM is a tiny bucket of charge that leaks, so it is small and needs refilling. ROM is wired once and keeps its data without power.`,
  R`$64K\times8$ means 16 address lines and 8 data lines. Do not mix words with bits.`,
  [['Capacity', R`2^{address}\times data`], ['SRAM cell', R`6\text{ transistors}`], ['DRAM cell', R`1\text{ transistor}+1\text{ capacitor}`], ['Chips needed', R`\frac{\text{words}}{\text{words/chip}}\times\frac{\text{bits}}{\text{bits/chip}}`]],
  [['Digital Electronics, Neso Academy', 'p:PLBlnK6fEyqRjMH3mWf6kwqiTbT798eAOm']], null,
  [[R`How many address lines does a 64K × 8 memory need?`, null, 16, R`$64K=2^{16}$.`, 0.1],
   [R`DRAM must be refreshed because`, ['Its transistors wear out', 'The storage capacitor leaks', 'It uses six transistors', 'Its address is multiplexed'], 1, R`The charge on the storage capacitor leaks away within milliseconds.`]]);
T('coa', 'Computer organisation and pipelining', R`A processor fetches, decodes, executes, repeats. Pipelining is an assembly line: each instruction still takes the same time, but one finishes every cycle. Hazards are the moments when the line has to wait.`,
  R`Pipelining improves throughput, not the latency of a single instruction.`,
  [['Pipelined cycles', R`k+n-1+\text{stalls}`], ['Speed-up', R`S=\frac{nk}{k+n-1}`], ['CPU time', R`IC\times CPI\times T_{clk}`], ['Cycle time', R`\max(\text{stage})+t_{latch}`]],
  [['COA for GATE: instructions, addressing, pipelining', 'v:Z-Ll1wtvHLk'], ['Addressing modes examples', 'v:iJpPHgPUAZQ'], ['Addressing modes, Janibul Bashir', 'v:-pYKk2uPQVQ']], 'pipeline',
  [[R`A 5-stage pipeline runs 100 instructions with no stalls. How many cycles does it take?`, null, 104, R`$5+100-1=104$.`, 0.1],
   [R`In which addressing mode is the operand itself stored in the instruction?`, ['Direct', 'Immediate', 'Register indirect', 'Indexed'], 1, R`Immediate mode needs no further memory access for the operand.`]]);

subject('control', 'Control systems', 'Control', 'Make a system do what you ask, without shaking.', [
  ['Control Engineering, Engineering Funda', 'p:PLgwJf8NK-2e43et6qbo4IqYSJCv-6kN90'],
  ['Control Systems Lectures, Brian Douglas', 'u:https://www.youtube.com/@BrianBDouglas/playlists'],
  ['ECE 461/661 Controls Systems, NDSU', 'p:PLAWu8xH2-DFuTllj4pHbtaaAQyLXys5uw']]);
T('blocks', 'Feedback and block diagrams', R`Feedback means looking at your result and correcting. It makes a system accurate even when its parts are not, at the price of some gain. Block diagrams and signal flow graphs are two ways to draw the same equations.`,
  R`In Mason's formula, $\Delta_k$ keeps only the loops that do not touch path $k$.`,
  [['Closed loop', R`T=\frac G{1+GH}`], ["Mason's gain", R`T=\frac{\sum P_k\Delta_k}\Delta`], ['Graph determinant', R`\Delta=1-\sum L_i+\sum L_iL_j-\dots`], ['Sensitivity', R`S_G^T=\frac1{1+GH}`]],
  [['Control Engineering, Engineering Funda', 'p:PLgwJf8NK-2e43et6qbo4IqYSJCv-6kN90'], ['Control Systems Lectures, Brian Douglas', 'u:https://www.youtube.com/@BrianBDouglas/playlists']], null,
  [[R`$G(s)=\frac{10}{s+1}$ has unity negative feedback. Find the closed-loop DC gain.`, null, 0.909, R`$10/11=0.909$.`, 0.006, '10/11'],
   [R`For the same system, how does the time constant change when the loop is closed?`, ['Stays at 1 s', 'Falls to 1/11 s', 'Rises to 11 s', 'Falls to 1/10 s'], 1, R`$T=\frac{10}{s+11}$, so the time constant is $1/11$ s. Feedback made it faster.`]]);
T('time', 'Transient and steady-state response', R`Picture a car's suspension after a bump. Damping $\zeta$ decides whether it bounces or creeps; $\omega_n$ decides how fast. System type decides which commands it can follow with no error at all.`,
  R`Steady-state error means something only if the closed loop is stable. Check that first.`,
  [['Standard form', R`\frac{\omega_n^2}{s^2+2\zeta\omega_ns+\omega_n^2}`], ['Overshoot', R`M_p=e^{-\pi\zeta/\sqrt{1-\zeta^2}}`], ['Settling (2%)', R`t_s\approx\frac4{\zeta\omega_n}`], ['Peak time', R`t_p=\frac\pi{\omega_n\sqrt{1-\zeta^2}}`], ['Error constants', R`e_{step}=\frac1{1+K_p},\ e_{ramp}=\frac1{K_v}`]],
  [['Time and frequency response, Engineering Funda', 'p:PLgwJf8NK-2e4oFqjtIotZyjgt8PuXhYZo'], ['Control Systems Lectures, Brian Douglas', 'u:https://www.youtube.com/@BrianBDouglas/playlists']], 'second',
  [[R`Find the percentage overshoot of $\frac{25}{s^2+6s+25}$.`, null, 9.48, R`$\omega_n=5$, $\zeta=0.6$, so $M_p=e^{-\pi\cdot0.6/0.8}=9.48\%$.`, 0.15, '100*Math.exp(-Math.PI*0.75)'],
   [R`$G(s)=\frac{10}{s(s+2)}$ with unity feedback follows a unit ramp. Find the steady-state error.`, null, 0.2, R`$K_v=10/2=5$, so the error is $0.2$.`, 0.005]]);
T('routh', 'Routh–Hurwitz stability', R`You do not need the roots to know if a system is stable. The Routh table counts how many poles sit in the right half plane: one for each sign change in the first column.`,
  R`A full row of zeros means symmetric roots. Build the auxiliary polynomial from the row above and differentiate it.`,
  [['Third order', R`a_2a_1>a_3a_0`], ['Unstable poles', R`\text{sign changes in column 1}`], ['Row of zeros', R`A(s)=0\ \text{gives the }j\omega\text{ roots}`]],
  [['Routh Stability Criteria, Engineering Funda', 'p:PLgwJf8NK-2e5qibQoO3mf-ckQkKWOksw9'], ['Bode, Nyquist, root locus and Routh combined exercise', 'v:xf-aHkhsYis']], null,
  [[R`$s^3+6s^2+8s+K=0$ is stable for $0<K<K_{max}$. Find $K_{max}$.`, null, 48, R`$6\times8>K$, so $K<48$.`, 0.2],
   [R`$s^3+2s^2+s+2=0$ describes a system that is`, ['Stable', 'Marginally stable', 'Unstable with one right-half-plane pole', 'Unstable with two right-half-plane poles'], 1, R`It factors as $(s+2)(s^2+1)$. The simple roots at $\pm j$ make it marginally stable.`]]);
T('rootlocus', 'Root locus', R`Turn the gain knob and watch the closed-loop poles walk. They start at the open-loop poles and end at the zeros, or at infinity. The moment a branch crosses into the right half plane, the system is lost.`,
  R`Not every solution of $dK/ds=0$ is a breakaway point. Check that it lies on the locus.`,
  [['Angle condition', R`\angle GH=(2q+1)180^\circ`], ['Centroid', R`\sigma=\frac{\sum p-\sum z}{P-Z}`], ['Asymptotes', R`\theta=\frac{(2q+1)180^\circ}{P-Z}`], ['Breakaway', R`\frac{dK}{ds}=0`]],
  [['Root Locus, Engineering Funda', 'p:PLgwJf8NK-2e78NzXFirvPmyRzH_JE53tW'], ['Root locus: angle of departure', 'v:7wK_QCVB-fU']], 'rootlocus',
  [[R`Find the centroid of the root locus of $\frac K{s(s+2)(s+4)}$.`, null, -2, R`$(0-2-4)/3=-2$.`, 0.01],
   [R`At what frequency, in rad/s, does that locus cross the imaginary axis?`, null, 2.828, R`$K=48$ gives $6s^2+48=0$, so $\omega=\sqrt8=2.83$.`, 0.03, 'Math.sqrt(8)']]);
T('bode', 'Bode plots', R`On log axes, multiplication becomes addition. So a complicated transfer function is just straight lines stacked together: each pole bends the curve down by 20 dB per decade, each zero bends it up.`,
  R`At a corner frequency the true curve is 3 dB away from the straight-line sketch.`,
  [['Slope per pole', R`-20\text{ dB/dec},\ -90^\circ`], ['Gain margin', R`GM=-20\log|GH(j\omega_{pc})|`], ['Phase margin', R`PM=180^\circ+\angle GH(j\omega_{gc})`], ['Type N start', R`-20N\text{ dB/dec}`], ['Damping estimate', R`\zeta\approx\frac{PM}{100}`]],
  [['Procedure to draw a Bode plot', 'v:wCWr18-QWN4'], ['Control Systems Lectures, Brian Douglas', 'u:https://www.youtube.com/@BrianBDouglas/playlists']], 'bode',
  [[R`Find the phase margin, in degrees, of $\frac{100}{s(s+10)}$ with unity feedback.`, null, 51.8, R`$|G|=1$ at $\omega=7.86$ rad/s, so $PM=90-\tan^{-1}0.786=51.8^\circ$.`, 0.6, '(()=>{const w=Math.sqrt((-100+Math.sqrt(50000))/2);return 90-Math.atan(w/10)*180/Math.PI})()'],
   [R`The low-frequency slope of a type-1 system is`, ['0 dB/dec', '−20 dB/dec', '−40 dB/dec', '+20 dB/dec'], 1, R`One pole at the origin gives $-20$ dB per decade from the start.`]]);
T('nyquist', 'Nyquist criterion', R`Walk once around the whole right half plane and plot what $GH$ does. Each lap it makes around $-1$ is a closed-loop pole hiding on the wrong side. The distance from $-1$ is your safety margin.`,
  R`Fix the direction. With clockwise encirclements counted positive, $Z=N+P$. Stability needs $Z=0$.`,
  [['Criterion', R`Z=P+N_{cw}`], ['Gain margin', R`GM=\frac1{|GH(j\omega_{pc})|}`], ['Critical point', R`GH=-1+j0`]],
  [['Bode, Nyquist, root locus and Routh combined exercise', 'v:XWRIgzgiMhE'], ['Merging Bode, Nyquist, root locus and Routh', 'v:CTJin3TEkb4'], ['Control Systems Lectures, Brian Douglas', 'u:https://www.youtube.com/@BrianBDouglas/playlists']], 'nyquist',
  [[R`$GH$ has one right-half-plane pole, and its Nyquist plot circles $-1$ once counter-clockwise. The closed loop is`, ['Stable', 'Unstable with one bad pole', 'Unstable with two bad poles', 'Marginally stable'], 0, R`$N_{cw}=-1$ and $P=1$, so $Z=0$.`],
   [R`A Nyquist plot of a minimum-phase system crosses the negative real axis at $-0.4$. Find the gain margin in dB.`, null, 7.96, R`$20\log_{10}(1/0.4)=7.96$ dB.`, 0.06, '20*Math.log10(2.5)']]);
T('pid', 'Compensators and PID', R`P reacts to the present, I remembers the past, D guesses the future. Lead compensators act like D: quicker, more phase. Lag compensators act like I: better accuracy, slower.`,
  R`Pure derivative action amplifies noise, so it always comes with a filter pole.`,
  [['PID', R`K_p+\frac{K_i}s+K_ds`], ['Lead maximum phase', R`\sin\phi_m=\frac{1-\alpha}{1+\alpha}`], ['At frequency', R`\omega_m=\sqrt{z\,p}`], ['Lead / lag', R`z<p\ /\ p<z`]],
  [['PID Controller, Engineering Funda', 'p:PLgwJf8NK-2e7UfrnS3ikrFkd45Wq6oZhf'], ['Control Systems Lectures, Brian Douglas', 'u:https://www.youtube.com/@BrianBDouglas/playlists']], 'pid',
  [[R`Find the maximum phase lead, in degrees, of $\frac{s+1}{s+9}$.`, null, 53.13, R`$\alpha=1/9$, so $\sin\phi=\frac{8}{10}$ and $\phi=53.1^\circ$.`, 0.3, 'Math.asin(0.8)*180/Math.PI'],
   [R`Adding integral action to a type-0 plant`, ['Removes the step error and reduces phase margin', 'Removes the step error and adds phase margin', 'Leaves the step error unchanged', 'Always makes it unstable'], 0, R`The pole at the origin raises the type to 1 but brings 90° of extra lag.`]]);
T('state', 'State-space models', R`A state is the minimum you must know now to predict the future, such as position and speed. Matrices then handle any number of variables at once. The eigenvalues of $A$ are the system's poles.`,
  R`A pole-zero cancellation in the transfer function hides a mode that is uncontrollable or unobservable.`,
  [['Model', R`\dot x=Ax+Bu,\ y=Cx+Du`], ['Transfer function', R`C(sI-A)^{-1}B+D`], ['Solution', R`x(t)=e^{At}x(0)+\int_0^te^{A(t-\tau)}Bu\,d\tau`], ['Controllable', R`\mathrm{rank}[B\ AB\dots A^{n-1}B]=n`], ['Observable', R`\mathrm{rank}[C;CA;\dots]=n`]],
  [['State Space Analysis, Engineering Funda', 'p:PLgwJf8NK-2e7sTqDzC2oG9Q_FuYF3_7eF'], ['State Space series with intuition', 'p:PLn8PRpmsu08podBgFw66-IavqU2SqPg_w'], ['Transfer function to state space example', 'v:Zo3FNDcaptA']], null,
  [[R`$A=\begin{bmatrix}0&1\\-2&-3\end{bmatrix}$. Find the pole that is farther from the origin.`, null, -2, R`$s^2+3s+2=0$ gives $-1$ and $-2$.`, 0.01],
   [R`The state transition matrix at $t=0$ equals`, ['Zero', '$A$', 'The identity matrix', '$A^{-1}$'], 2, R`$e^{A\cdot0}=I$: no time has passed, so the state has not moved.`]]);

subject('comm', 'Communications', 'Comms', 'Getting a message through noise.', [
  ['Communication Engineering: Analog and Digital', 'p:PLXbLuD5WNA3LRlCaQ_uSN8S1ipxhhTkIm'],
  ['Digital Modulation Techniques, Engineering Funda', 'p:PLgwJf8NK-2e7EsR3v5fE9rXksY_6jQLiA'],
  ['Amplitude Modulation, Engineering Funda', 'p:PLgwJf8NK-2e7C78Hk8H7mwst8W5fVvMGA']]);
T('random', 'Random processes and noise', R`You cannot predict noise, but you can describe its habits. Autocorrelation asks how similar the signal is to itself a moment later. Its Fourier transform tells where the power lives. White noise has no memory at all.`,
  R`$N_0/2$ is the two-sided density. Integrate from $-B$ to $B$, or use $N_0$ from $0$ to $B$, but do not mix them.`,
  [['Wiener–Khinchin', R`S_X(f)\leftrightarrow R_X(\tau)`], ['Power', R`P=R_X(0)=\int S_X(f)df`], ['Through LTI', R`S_Y=|H(f)|^2S_X`], ['White noise', R`S=\frac{N_0}2,\ R=\frac{N_0}2\delta(\tau)`], ['Mean out', R`\mu_Y=H(0)\mu_X`]],
  [['What is power spectral density?', 'v:DoSLMEEo1Y0'], ['Autocorrelation and cross-correlation', 'v:qBdxCtN61jA'], ['Autocorrelation function and PSD', 'v:la3TrpUTWEU']], null,
  [[R`White noise with two-sided density $10^{-9}$ W/Hz passes an ideal 1 kHz low-pass filter. Find the output power in µW.`, null, 2, R`$10^{-9}\times2000=2$ µW.`, 0.02],
   [R`Which cannot be the autocorrelation of a real stationary process?`, [R`$e^{-|\tau|}$`, R`$\cos\tau$`, R`$\sin\tau$`, R`$\delta(\tau)$`], 2, R`Autocorrelation must be even with its maximum at $\tau=0$. Sine is odd.`]]);
T('am', 'Amplitude modulation', R`Let the message ride on the height of a fast carrier. Simple to receive, but wasteful: the carrier eats most of the power and carries no information. DSB drops the carrier; SSB drops half the bandwidth as well.`,
  R`Over-modulation ($\mu>1$) breaks envelope detection, not coherent detection.`,
  [['AM signal', R`A_c[1+\mu\,m(t)]\cos\omega_ct`], ['Total power', R`P_t=P_c\left(1+\frac{\mu^2}2\right)`], ['Efficiency', R`\eta=\frac{\mu^2}{2+\mu^2}`], ['Bandwidth', R`2f_m\ (\text{SSB: }f_m)`], ['Image', R`f_{im}=f_s+2f_{IF}`]],
  [['Amplitude Modulation, Engineering Funda', 'p:PLgwJf8NK-2e7C78Hk8H7mwst8W5fVvMGA'], ['Communication Engineering: Analog and Digital', 'p:PLXbLuD5WNA3LRlCaQ_uSN8S1ipxhhTkIm']], 'am',
  [[R`Find the power efficiency, in percent, of tone AM with $\mu=0.5$.`, null, 11.11, R`$\frac{0.25}{2.25}=11.1\%$.`, 0.1, '25/2.25'],
   [R`A superheterodyne receiver with high-side injection has IF 455 kHz and is tuned to 1000 kHz. Find the image frequency in kHz.`, null, 1910, R`$1000+2\cdot455=1910$ kHz.`, 1]]);
T('fm', 'Frequency modulation', R`Now the message shifts the pitch, not the height. Noise mostly hits the height, so FM can clip it away. The price is bandwidth, and Carson's rule tells you how much.`,
  R`Frequency deviation depends on message amplitude. Modulation index depends on both amplitude and message frequency.`,
  [['Modulation index', R`\beta=\frac{\Delta f}{f_m}`], ["Carson's rule", R`BW=2(\Delta f+f_m)`], ['Spectrum', R`A_c\sum J_n(\beta)\cos(\omega_c+n\omega_m)t`], ['Power', R`\frac{A_c^2}2\ \text{(constant)}`]],
  [['Types of analog and digital modulation', 'p:PLFxhgwM1F4yzpIC7NeH9oMlc2DDdgww3m'], ['Communication Engineering: Analog and Digital', 'p:PLXbLuD5WNA3LRlCaQ_uSN8S1ipxhhTkIm']], 'fm',
  [[R`An FM signal has 75 kHz deviation and a 15 kHz message. Find Carson's bandwidth in kHz.`, null, 180, R`$2(75+15)=180$ kHz.`, 0.5],
   [R`The message amplitude of an FM signal doubles. Its transmitted power`, ['Doubles', 'Becomes four times larger', 'Stays the same', 'Halves'], 2, R`The FM envelope is constant, so the power is always $A_c^2/2$.`]]);
T('info', 'Information theory', R`Information is surprise. A coin that always lands heads tells you nothing. Entropy is the average surprise, and it is also the fewest bits you can compress to. Capacity is the speed limit of a noisy channel.`,
  R`SNR in $B\log_2(1+SNR)$ is a plain ratio, not decibels.`,
  [['Entropy', R`H=-\sum p\log_2p`], ['Maximum entropy', R`\log_2M`], ['Mutual information', R`I(X;Y)=H(X)-H(X|Y)`], ['Shannon capacity', R`C=B\log_2(1+SNR)`], ['Binary symmetric channel', R`C=1-H(p)`], ['Infinite bandwidth', R`C\to1.44\frac{S}{N_0}`]],
  [['Information Theory and Coding, Dr. Mahmoud Abdelaziz', 'p:PL-XWNe_oYcGPQX2VCxONQgtAGsJspb0IZ']], 'entropy',
  [[R`A source has symbol probabilities $\frac12,\frac14,\frac18,\frac18$. Find its entropy in bits per symbol.`, null, 1.75, R`$0.5+0.5+0.375+0.375=1.75$.`, 0.01],
   [R`Find the capacity, in Mbps, of a 1 MHz channel with an SNR of 15 (ratio).`, null, 4, R`$1\cdot\log_2 16=4$ Mbps.`, 0.02]]);
T('pcm', 'PCM, DPCM and delta modulation', R`Turn a wave into numbers: sample it, round it, code it. DPCM sends only the surprise, meaning the difference from a prediction. Delta modulation goes to the extreme with one bit: up or down.`,
  R`Slope overload needs a bigger step; granular noise needs a smaller one. You cannot fix both with a fixed step.`,
  [['Bit rate', R`R_b=nf_s`], ['Minimum bandwidth', R`\frac{R_b}2`], ['SQNR', R`6.02n+1.76\text{ dB}`], ['No slope overload', R`\frac\Delta{T_s}\ge\left|\frac{dm}{dt}\right|_{max}`]],
  [['Pulse modulation: PAM, PWM, PPM, PCM, DPCM, DM', 'v:arlMAe82-54'], ['Analog and Digital Communication', 'p:PLDp9Jik5WjRsLppnN81bheIwGB8Hsx_Xa']], 'quant',
  [[R`Speech is sampled at 8 kHz with 8 bits per sample. Find the bit rate in kbps.`, null, 64, R`$8\times8=64$ kbps.`, 0.1],
   [R`A delta modulator tracks $2\sin(2\pi\cdot100t)$ at 64 kHz. Find the smallest step in mV that avoids slope overload.`, null, 19.63, R`$\Delta\ge\frac{2\cdot2\pi\cdot100}{64000}=19.6$ mV.`, 0.2, '400*Math.PI/64000*1000']]);
T('digmod', 'Digital modulation and ISI', R`Each symbol is a point on a map. More points mean more bits per symbol, but they sit closer together, so noise confuses them more easily. Pulses must also be shaped so that neighbours do not smear into each other.`,
  R`Bandwidth follows the symbol rate, not the bit rate.`,
  [['Symbol rate', R`R_s=\frac{R_b}{\log_2M}`], ['Raised cosine (baseband)', R`B=\frac{R_s}2(1+\alpha)`], ['Passband', R`B=R_s(1+\alpha)`], ['Nyquist zero-ISI', R`\sum_kP(f-kR_s)=T_s`], ['M-PSK distance', R`d=2\sqrt{E_s}\sin\frac\pi M`]],
  [['Digital Modulation Techniques, Engineering Funda', 'p:PLgwJf8NK-2e7EsR3v5fE9rXksY_6jQLiA'], ['Analog transmission: ASK, FSK, PSK, QAM', 'v:Kn1ZnqUfoN8']], 'constellation',
  [[R`A 16-QAM link carries 40 Mbps. Find its symbol rate in Msymbols/s.`, null, 10, R`$40/\log_216=10$.`, 0.05],
   [R`Binary data at 1 Mbps uses a raised cosine pulse with roll-off 0.25. Find the baseband bandwidth in MHz.`, null, 0.625, R`$0.5(1.25)=0.625$ MHz.`, 0.005]]);
T('detection', 'MAP, ML and the matched filter', R`The receiver sees a noisy point and must guess which symbol was sent. ML picks the nearest one. MAP also remembers which symbols are more common. The matched filter is the best possible listener, because it is shaped exactly like what it expects.`,
  R`The peak SNR of a matched filter depends only on pulse energy, never on pulse shape.`,
  [['Matched filter', R`h(t)=s(T-t)`], ['Peak SNR', R`\frac{2E}{N_0}`], ['BPSK', R`P_b=Q\!\left(\sqrt{\tfrac{2E_b}{N_0}}\right)`], ['Coherent orthogonal FSK', R`P_b=Q\!\left(\sqrt{\tfrac{E_b}{N_0}}\right)`], ['MAP = ML', R`\text{when priors are equal}`]],
  [['Matched filter: need, properties and derivation', 'v:XpGiDG0Bj2Y'], ['Matched filter design (Hindi)', 'v:aYdmUzoTnS0']], 'constellation',
  [[R`A pulse has energy $4\times10^{-6}$ J, and $N_0=10^{-6}$ W/Hz. Find the peak SNR ratio of its matched filter.`, null, 8, R`$2E/N_0=8$.`, 0.05],
   [R`For the same bit error rate, BPSK compared with coherent orthogonal FSK needs`, ['3 dB less energy', '3 dB more energy', 'The same energy', '6 dB less energy'], 0, R`BPSK has $2E_b/N_0$ inside the Q function against $E_b/N_0$: a factor of 2, or 3 dB.`]]);
T('coding', 'Hamming codes and CRC', R`Add a few carefully chosen extra bits and the receiver can find and even fix mistakes. Hamming's parity groups overlap so that the pattern of failures spells out the address of the wrong bit.`,
  R`To correct $t$ errors you need $d_{min}\ge2t+1$. To detect $s$ errors you need only $d_{min}\ge s+1$.`,
  [['Hamming code', R`n=2^r-1,\ k=n-r,\ d_{min}=3`], ['Correct', R`t=\left\lfloor\frac{d_{min}-1}2\right\rfloor`], ['Detect', R`d_{min}-1`], ['Syndrome', R`s=rH^T`], ['CRC', R`x^{r}M(x)\bmod G(x)`]],
  [['Error correction with the Hamming code', 'v:cBBTWcHkVVY'], ['Information Theory and Coding, Dr. Mahmoud Abdelaziz', 'p:PL-XWNe_oYcGPQX2VCxONQgtAGsJspb0IZ']], 'hamming',
  [[R`How many errors per block can a (7,4) Hamming code correct?`, null, 1, R`$d_{min}=3$, so $t=1$.`, 0.01],
   [R`Data 1101 is sent with the CRC generator 1011. The check bits are`, ['001', '010', '101', '110'], 0, R`Divide 1101000 by 1011 modulo 2. The remainder is 001.`]]);

subject('emt', 'Electromagnetics', 'EM fields', 'Waves in space, on wires, and down pipes.', [
  ['Electromagnetic fields playlist, Engineering Funda', 'p:PLgwJf8NK-2e6YBJCILFQLEdo1we2kRRUT'],
  ['Microwave Engineering, Engineering Funda', 'p:PLgwJf8NK-2e6A4Mtxud6xPHE1UecxWsHW'],
  ['Transmission Line in Microwave, Engineering Funda', 'p:PLgwJf8NK-2e6HWPlWMhNzRoit6cr_UZqB']]);
T('maxwell', "Maxwell's equations", R`Four sentences. Charges make electric field lines. Magnetic field lines have no ends. A changing magnetic field makes electric field. A current, or a changing electric field, makes magnetic field. The last two chase each other, and that chase is light.`,
  R`Tangential $E$ is continuous across any boundary. Tangential $H$ jumps only if there is a surface current.`,
  [['Gauss', R`\nabla\cdot\vec D=\rho,\quad\nabla\cdot\vec B=0`], ['Faraday', R`\nabla\times\vec E=-\frac{\partial\vec B}{\partial t}`], ['Ampère–Maxwell', R`\nabla\times\vec H=\vec J+\frac{\partial\vec D}{\partial t}`], ['Boundary', R`E_{t1}=E_{t2},\ D_{n1}-D_{n2}=\rho_s`], ['Poynting', R`\vec S=\vec E\times\vec H`]],
  [["Maxwell's equations in different forms", 'v:OrWIOuaNF4U'], ['Electromagnetic fields playlist, Engineering Funda', 'p:PLgwJf8NK-2e6YBJCILFQLEdo1we2kRRUT']], null,
  [[R`A medium has $\sigma=0.01$ S/m and $\varepsilon_r=4$. Find its loss tangent at 100 MHz.`, null, 0.449, R`$\frac{\sigma}{\omega\varepsilon}=\frac{0.01}{2\pi\cdot10^8\cdot4\cdot8.854\times10^{-12}}=0.449$.`, 0.006, '0.01/(2*Math.PI*1e8*4*8.854e-12)'],
   [R`Current "flows" through the gap of a charging capacitor as`, ['Conduction current', 'Convection current', 'Displacement current', 'Surface current'], 2, R`The changing $\vec D$ in the gap acts as displacement current, which keeps Ampère's law consistent.`]]);
T('planewave', 'Plane waves and skin depth', R`A plane wave is a sheet of $E$ and a sheet of $H$ marching together at right angles. In a good conductor it dies within a skin depth, which is why high-frequency current hugs the surface.`,
  R`In a good conductor $E$ leads $H$ by 45°. In a lossless medium they are in phase.`,
  [['Intrinsic impedance', R`\eta=\sqrt{\frac\mu\varepsilon}\approx\frac{377}{\sqrt{\varepsilon_r}}`], ['Velocity', R`v=\frac c{\sqrt{\mu_r\varepsilon_r}}`], ['Skin depth', R`\delta=\frac1{\sqrt{\pi f\mu\sigma}}`], ['Average power', R`\frac{E_0^2}{2\eta}`], ['Group velocity', R`v_g=\frac{d\omega}{d\beta}`]],
  [['Deriving the uniform plane wave, IIT Madras', 'v:QL-4-DxhmiU'], ['Uniform electromagnetic plane waves', 'v:QRhJNiWjfA0']], 'polar',
  [[R`Find the skin depth of copper, in µm, at 1 MHz, with $\sigma=5.8\times10^7$ S/m.`, null, 66.1, R`$\delta=\frac1{\sqrt{\pi\cdot10^6\cdot4\pi\times10^{-7}\cdot5.8\times10^7}}=66.1$ µm.`, 0.6, '1e6/Math.sqrt(Math.PI*1e6*4*Math.PI*1e-7*5.8e7)'],
   [R`$E_x=\cos(\omega t-\beta z)$ and $E_y=\sin(\omega t-\beta z)$ describe`, ['Linear polarisation', 'Circular polarisation', 'Elliptical but not circular polarisation', 'An unpolarised wave'], 1, R`Equal amplitudes with a 90° phase difference trace a circle.`]]);
T('reflection', 'Reflection and refraction', R`When a wave meets a new medium, part bounces and part passes, and the two impedances decide the split. At Brewster's angle one polarisation passes completely. Beyond the critical angle nothing passes.`,
  R`Total internal reflection needs a wave going from a denser to a rarer medium.`,
  [['Normal incidence', R`\Gamma=\frac{\eta_2-\eta_1}{\eta_2+\eta_1},\ \tau=1+\Gamma`], ['Snell', R`n_1\sin\theta_1=n_2\sin\theta_2`], ['Brewster (parallel)', R`\tan\theta_B=\sqrt{\frac{\varepsilon_2}{\varepsilon_1}}`], ['Critical angle', R`\sin\theta_c=\frac{n_2}{n_1}`], ['Power reflected', R`|\Gamma|^2`]],
  [['Electromagnetic fields playlist, Engineering Funda', 'p:PLgwJf8NK-2e6YBJCILFQLEdo1we2kRRUT'], ['Antennas and wave propagation lecture', 'v:0jgRBFwKGDM']], null,
  [[R`A wave in air hits a lossless dielectric with $\varepsilon_r=4$ head-on. What percentage of its power gets through?`, null, 88.9, R`$\Gamma=-\frac13$, so $1-\frac19=88.9\%$.`, 0.5, '800/9'],
   [R`Find Brewster's angle, in degrees, from air into a dielectric with $\varepsilon_r=3$.`, null, 60, R`$\tan^{-1}\sqrt3=60^\circ$.`, 0.3]]);
T('tline', 'Transmission lines', R`When a wire is long compared with the wavelength, voltage becomes a wave travelling along it. If the load does not match the line, part of the wave comes back, and the two make standing waves that sit still and waste power.`,
  R`A quarter-wave section inverts impedance; a half-wave section repeats it. Check the electrical length first.`,
  [['Reflection', R`\Gamma_L=\frac{Z_L-Z_0}{Z_L+Z_0}`], ['VSWR', R`\frac{1+|\Gamma|}{1-|\Gamma|}`], ['Input impedance', R`Z_0\frac{Z_L+jZ_0\tan\beta l}{Z_0+jZ_L\tan\beta l}`], ['Quarter-wave match', R`Z_T=\sqrt{Z_0Z_L}`], ['Lossless line', R`Z_0=\sqrt{L/C},\ v=\frac1{\sqrt{LC}}`]],
  [['Voltage and current equations of a line', 'v:AwU9poFnYec'], ['Transmission Line in Microwave, Engineering Funda', 'p:PLgwJf8NK-2e6HWPlWMhNzRoit6cr_UZqB']], 'smith',
  [[R`A 50 Ω line ends in 100 Ω. Find its VSWR.`, null, 2, R`$\Gamma=\frac13$, so VSWR is 2.`, 0.01],
   [R`Which characteristic impedance, in Ω, should a quarter-wave section have to match 200 Ω to 50 Ω?`, null, 100, R`$\sqrt{200\cdot50}=100$ Ω.`, 0.5]]);
T('smith', 'Smith chart and S-parameters', R`The Smith chart is the reflection coefficient's map with impedance labels printed on it. Moving along the line is simply walking around a circle. One full lap is half a wavelength.`,
  R`Clockwise means towards the generator. Half a turn is a quarter wavelength and turns impedance into admittance.`,
  [['Normalise', R`z=\frac{Z_L}{Z_0},\ \Gamma=\frac{z-1}{z+1}`], ['S-parameters', R`b_1=S_{11}a_1+S_{12}a_2`], ['Return loss', R`-20\log|S_{11}|`], ['Lossless', R`|S_{11}|^2+|S_{21}|^2=1`], ['Shorted stub', R`Z_{in}=jZ_0\tan\beta l`]],
  [['Smith Chart, IIT Bombay (Prof. Shevgaonkar)', 'v:VzGnb2K4RGQ'], ['Introduction to Smith Charts', 'v:P7ln_kTZ71g'], ['Smith chart problem step by step', 'v:g_vIm-EbwJE']], 'smith',
  [[R`Find the reactance, in Ω, at the input of a shorted $\lambda/8$ line with $Z_0=50$ Ω.`, null, 50, R`$\beta l=45^\circ$, so $Z_{in}=j50$ Ω.`, 0.3],
   [R`$|S_{11}|=0.1$. Find the return loss in dB.`, null, 20, R`$-20\log_{10}0.1=20$ dB.`, 0.1]]);
T('waveguide', 'Waveguides', R`A hollow metal pipe can carry waves, but only if they are short enough to bounce between its walls. Below cut-off, nothing travels. The widest wall sets the lowest cut-off, so TE₁₀ goes first.`,
  R`TM modes need both $m$ and $n$ nonzero. There is no TM₁₀. In a circular guide the dominant mode is TE₁₁.`,
  [['Cut-off', R`f_c=\frac c2\sqrt{\left(\frac ma\right)^2+\left(\frac nb\right)^2}`], ['Guide wavelength', R`\lambda_g=\frac\lambda{\sqrt{1-(f_c/f)^2}}`], ['Velocities', R`v_pv_g=c^2`], ['TE impedance', R`\frac\eta{\sqrt{1-(f_c/f)^2}}`], ['Circular TE₁₁', R`f_c=\frac{1.841c}{2\pi a}`]],
  [['Rectangular waveguide: modes, cut-off, velocities', 'v:Y3szgmhuXeg'], ['Waveguide worked example, Engineering Funda', 'v:wj02Sb2oj6Q'], ['TE and TM mode analysis', 'v:y4ReaugNtsk']], 'waveguide',
  [[R`An air-filled guide has $a=3$ cm and $b=1.5$ cm. Find the TE₁₀ cut-off in GHz, with $c=3\times10^8$ m/s.`, null, 5, R`$\frac{c}{2a}=5$ GHz.`, 0.03],
   [R`Find its guide wavelength in cm at 10 GHz.`, null, 3.464, R`$\lambda=3$ cm and $\sqrt{1-0.25}=0.866$, so $\lambda_g=3.46$ cm.`, 0.03, '3/Math.sqrt(0.75)']]);
T('antenna', 'Antennas and arrays', R`An antenna is a wire that lets go of its waves. One dipole shines in a doughnut shape. Several fed together add up in some directions and cancel in others, so you can steer a beam without moving anything.`,
  R`Spacing of a full wavelength or more creates grating lobes: extra beams as strong as the main one.`,
  [['Friis', R`P_r=P_tG_tG_r\left(\frac\lambda{4\pi R}\right)^2`], ['Effective area', R`A_e=\frac{\lambda^2}{4\pi}G`], ['Short dipole', R`R_r=80\pi^2\left(\frac l\lambda\right)^2,\ D=1.5`], ['Half-wave dipole', R`R_r=73\,\Omega,\ D=1.64`], ['Array factor', R`\left|\frac{\sin(N\psi/2)}{\sin(\psi/2)}\right|,\ \psi=\beta d\cos\theta+\alpha`]],
  [['Antennas and propagation of EM waves', 'v:0jgRBFwKGDM'], ['Microwave Engineering, Engineering Funda', 'p:PLgwJf8NK-2e6A4Mtxud6xPHE1UecxWsHW']], 'array',
  [[R`Find the radiation resistance, in Ω, of a short dipole of length $\lambda/20$, using $80\pi^2(l/\lambda)^2$.`, null, 1.974, R`$80\pi^2/400=1.97$ Ω.`, 0.03, '80*Math.PI**2/400'],
   [R`A quarter-wave monopole over a perfect ground has a radiation resistance of about`, ['73 Ω', '36.5 Ω', '146 Ω', '50 Ω'], 1, R`It radiates into half the space for the same current, so half of 73 Ω.`]]);
T('fiber', 'Optical fibres', R`Light stays in the core because it hits the wall at a shallow angle and reflects totally, thousands of times per metre. A thin enough core allows only one path, so pulses stay sharp over long distances.`,
  R`Single-mode needs $V<2.405$. A longer wavelength or a smaller core helps.`,
  [['Numerical aperture', R`NA=\sqrt{n_1^2-n_2^2}`], ['Acceptance angle', R`\theta_a=\sin^{-1}NA`], ['V number', R`V=\frac{2\pi a}\lambda NA`], ['Modes (step index)', R`\approx\frac{V^2}2`], ['Loss', R`\alpha=\frac{10}L\log_{10}\frac{P_{in}}{P_{out}}`]],
  [['Electromagnetic fields playlist, Engineering Funda', 'p:PLgwJf8NK-2e6YBJCILFQLEdo1we2kRRUT']], null,
  [[R`A fibre has $n_1=1.5$ and $n_2=1.47$. Find its numerical aperture.`, null, 0.2985, R`$\sqrt{2.25-2.1609}=0.2985$.`, 0.003, 'Math.sqrt(1.5**2-1.47**2)'],
   [R`1 mW enters a 10 km fibre with a loss of 0.3 dB/km. Find the output power in mW.`, null, 0.501, R`3 dB of loss halves the power.`, 0.005, '10**-0.3']]);

subject('aptitude', 'General aptitude', 'Aptitude', 'Fifteen marks that need practice, not theory.', [
  ['GATE General Aptitude, GP Sir', 'p:PLIU86IV5HmhT3F57speqW03YRJ087tyrx'],
  ['General Aptitude, Ankit Goyal', 'p:PLR7krO3VHssT4ZZ1AagIAkeONUGUv6Rjz'],
  ['Aptitude previous-year questions, Aman Raj', 'p:PLs5_Rtf2P2r56veXAx5eUjFL540xRQQgo']]);
T('verbal', 'Verbal aptitude', R`These questions test whether you read exactly what is written. The right option is usually the least dramatic one: supported by the passage, with nothing added.`,
  R`In inference questions, reject any option with "always", "only" or "all" unless the passage says so.`,
  [['Agreement', R`\text{“Each of the boys \textbf{is}”}`], ['Inference', R`\text{must be true, not could be true}`], ['Conditional', R`P\Rightarrow Q\ \equiv\ \neg Q\Rightarrow\neg P`]],
  [['GATE General Aptitude, GP Sir', 'p:PLIU86IV5HmhT3F57speqW03YRJ087tyrx'], ['General Aptitude, Avinash Sir', 'p:PLEBuowGoCtr2Guxf8EN7cY8NqLtW8lSJm']], null,
  [[R`Neither the manager nor the engineers ___ aware of the change.`, ['was', 'were', 'is', 'has been'], 1, R`With "neither…nor", the verb agrees with the nearer subject: engineers were.`],
   [R`"If it rains, the match is cancelled." The match was not cancelled. What must be true?`, ['It rained', 'It did not rain', 'It may have rained', 'Nothing can be concluded'], 1, R`This is the contrapositive: not cancelled means no rain.`]]);
T('quantapt', 'Quantitative aptitude', R`Percentages, ratios, time and work, and data from charts. The maths is school level; the marks go to those who set it up quickly. Pick an easy number such as 100 and calculate with it.`,
  R`A rise and an equal percentage fall do not cancel. You always lose $x^2/100$ percent.`,
  [['Successive change', R`a+b+\frac{ab}{100}`], ['Work', R`\frac1T=\frac1{T_1}+\frac1{T_2}`], ['Compound interest', R`A=P\left(1+\frac r{100}\right)^n`], ['Average speed (equal distances)', R`\frac{2v_1v_2}{v_1+v_2}`]],
  [['General Aptitude, Ankit Goyal', 'p:PLR7krO3VHssT4ZZ1AagIAkeONUGUv6Rjz'], ['GATE Maths and Aptitude, GP Sir', 'p:PLIU86IV5HmhRirtKYmbmfRxZEbH9iog9K']], null,
  [[R`A price rises 20% and then falls 20%. Find the net percentage change (negative for a fall).`, null, -4, R`$20-20-\frac{400}{100}=-4\%$.`, 0.05],
   [R`A does a job in 12 days and B in 6 days. How many days do they take together?`, null, 4, R`$\frac1{12}+\frac16=\frac14$.`, 0.02]]);
T('logic', 'Analytical and spatial aptitude', R`Draw it. Venn diagrams for "all" and "some", a line for seating, a real sketch for folding and cutting. Trying to hold it in your head is what makes these questions feel hard.`,
  R`"Some A are B" does not mean "some A are not B".`,
  [['Painted cube, two faces', R`12(n-2)`], ['Painted cube, one face', R`6(n-2)^2`], ['Painted cube, none', R`(n-2)^3`], ['Clock angle', R`|30H-5.5M|`]],
  [['Spatial aptitude for GATE', 'v:oQY5zg4s75c'], ['Important modules for GATE aptitude', 'v:K9iQo0BHVmo'], ['GATE General Aptitude, GP Sir', 'p:PLIU86IV5HmhT3F57speqW03YRJ087tyrx']], null,
  [[R`A painted cube is cut into $3\times3\times3$ equal cubes. How many small cubes have exactly two painted faces?`, null, 12, R`One in the middle of each of the 12 edges.`, 0.1],
   [R`Find the smaller angle, in degrees, between clock hands at 3:20.`, null, 20, R`$|30\cdot3-5.5\cdot20|=|90-110|=20^\circ$.`, 0.1]]);

const TOPICS = SUBJECTS.flatMap(s => s.topics);
const TOPIC = Object.fromEntries(TOPICS.map(t => [t.id, t]));
const SUBJECT = Object.fromEntries(SUBJECTS.map(s => [s.id, s]));

// Endless drill: each entry makes a fresh numerical question. [topic, () => [question, answer, solution]]
const pick = a => a[Math.floor(Math.random() * a.length)];
const fmt = x => { const a = Math.abs(x); return a === 0 ? '0' : a >= 1e5 || a < 1e-3 ? x.toExponential(3) : String(+x.toPrecision(4)); };
const GEN = [
  ['circuits', () => { const v = pick([10, 12, 20, 24]), a = pick([2, 4, 6]), b = pick([3, 6, 12]), vt = v * b / (a + b), rt = a * b / (a + b); return [`A ${v} V source has ${a} Ω in series and ${b} Ω across the output. Find the maximum load power in watts.`, vt * vt / 4 / rt, `$V_{th}=${fmt(vt)}$ V, $R_{th}=${fmt(rt)}$ Ω, and $P=V_{th}^2/4R_{th}=${fmt(vt * vt / 4 / rt)}$ W.`]; }],
  ['ac', () => { const r = pick([5, 10, 20, 50]), l = pick([1, 4, 10]), c = pick([1, 4, 10]), q = Math.sqrt(l * 1e-3 / (c * 1e-6)) / r; return [`Series RLC: $R=${r}$ Ω, $L=${l}$ mH, $C=${c}$ µF. Find Q.`, q, `$Q=\\frac1R\\sqrt{L/C}=${fmt(q)}$.`]; }],
  ['transient', () => { const v = pick([5, 10, 12, 20]), k = pick([0.5, 1, 1.5, 2, 3]); return [`An uncharged RC circuit is connected to ${v} V. Find the capacitor voltage after ${k} time constants.`, v * (1 - Math.exp(-k)), `$${v}(1-e^{-${k}})=${fmt(v * (1 - Math.exp(-k)))}$ V.`]; }],
  ['sampling', () => { const fs = pick([8, 10, 12]), f = pick([5, 7, 9, 11, 13]), m = f % fs, a = Math.min(m, fs - m); return [`A ${f} kHz cosine is sampled at ${fs} kHz. Which baseband frequency, in kHz, appears?`, a, `Fold $${f}$ into $0$ to $${fs / 2}$ kHz: ${a} kHz.`]; }],
  ['linalg', () => { const a = pick([1, 2, 3, 4]), d = pick([5, 6, 7]), b = pick([1, 2]), c = pick([2, 3, 4]), t = a + d, D = a * d - b * c, x = (t + Math.sqrt(t * t - 4 * D)) / 2; return [`Find the larger eigenvalue of $\\begin{bmatrix}${a}&${b}\\\\${c}&${d}\\end{bmatrix}$.`, x, `$\\lambda^2-${t}\\lambda${D < 0 ? D : '+' + D}=0$, so the larger root is ${fmt(x)}.`]; }],
  ['probability', () => { const l = pick([1, 2, 3, 4]), k = pick([0, 1, 2]), p = Math.exp(-l) * l ** k / [1, 1, 2][k]; return [`$X$ is Poisson with mean ${l}. Find $P(X=${k})$.`, p, `$\\frac{${l}^{${k}}e^{-${l}}}{${k}!}=${fmt(p)}$.`]; }],
  ['pn', () => { const a = pick([15, 16, 17, 18]), d = pick([15, 16, 17]), v = 0.026 * Math.log(10 ** (a + d) / 2.25e20); return [`Find $V_{bi}$ in volts: $N_A=10^{${a}}$, $N_D=10^{${d}}$, $n_i=1.5\\times10^{10}$ cm⁻³, $V_T=26$ mV.`, v, `$0.026\\ln\\frac{10^{${a + d}}}{2.25\\times10^{20}}=${fmt(v)}$ V.`]; }],
  ['mosfet', () => { const k = pick([0.5, 1, 2]), vg = pick([2, 2.5, 3, 4]), vd = pick([0.5, 1, 2, 5]), o = vg - 1, sat = vd >= o, i = sat ? k * o * o / 2 : k * (o * vd - vd * vd / 2); return [`NMOS: $\\mu C_{ox}\\frac WL=${k}$ mA/V², $V_{TH}=1$ V, $V_{GS}=${vg}$ V, $V_{DS}=${vd}$ V. Find $I_D$ in mA.`, i, `$V_{OV}=${o}$ V and $V_{DS}${sat ? '\\ge ' : '<'}V_{OV}$, so ${sat ? 'saturation' : 'triode'}: ${fmt(i)} mA.`]; }],
  ['amp', () => { const i = pick([0.5, 1, 2]), r = pick([2, 3, 4, 5]), a = i / 26 * r * 1000; return [`A common-emitter stage has $I_C=${i}$ mA, $R_C=${r}$ kΩ and $V_T=26$ mV. Find $|A_v|$ with $r_o$ ignored.`, a, `$g_mR_C=\\frac{${i}}{26}\\cdot${r * 1000}=${fmt(a)}$.`]; }],
  ['osc', () => { const r = pick([1, 2, 5, 10]), c = pick([10, 22, 47, 100]), f = 1 / (2 * Math.PI * r * 1e3 * c * 1e-9) / 1e3; return [`A Wien bridge has $R=${r}$ kΩ and $C=${c}$ nF. Find its frequency in kHz.`, f, `$\\frac1{2\\pi RC}=${fmt(f)}$ kHz.`]; }],
  ['timing', () => { const a = pick([1, 2, 3]), b = pick([4, 6, 7, 9]), s = pick([1, 2]), f = 1000 / (a + b + s); return [`$t_{cq}=${a}$ ns, $t_{comb}=${b}$ ns, $t_{su}=${s}$ ns. Find $f_{max}$ in MHz.`, f, `$T=${a + b + s}$ ns, so ${fmt(f)} MHz.`]; }],
  ['converters', () => { const n = pick([6, 8, 10, 12, 14]); return [`Find the ideal SQNR in dB of a ${n}-bit ADC with a full-scale sine.`, 6.02 * n + 1.76, `$6.02\\cdot${n}+1.76=${fmt(6.02 * n + 1.76)}$ dB.`]; }],
  ['coa', () => { const k = pick([4, 5, 6]), n = pick([50, 100, 200]), s = pick([0, 10, 20]); return [`A ${k}-stage pipeline runs ${n} instructions with ${s} stall cycles. How many cycles?`, k + n - 1 + s, `$${k}+${n}-1+${s}=${k + n - 1 + s}$.`]; }],
  ['time', () => { const w = pick([2, 4, 5, 10]), z = pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7]), m = 100 * Math.exp(-Math.PI * z / Math.sqrt(1 - z * z)); return [`Find the percentage overshoot of $\\frac{${w * w}}{s^2+${fmt(2 * z * w)}s+${w * w}}$.`, m, `$\\zeta=${z}$, so $M_p=${fmt(m)}\\%$.`]; }],
  ['routh', () => { const a = pick([3, 4, 5, 6]), b = pick([2, 5, 7, 8]); return [`$s^3+${a}s^2+${b}s+K=0$ is stable for $0<K<K_m$. Find $K_m$.`, a * b, `$K<${a}\\times${b}=${a * b}$.`]; }],
  ['pid', () => { const z = pick([1, 2]), r = pick([3, 4, 5, 10]), p = Math.asin((r - 1) / (r + 1)) * 180 / Math.PI; return [`Find the maximum phase lead in degrees of $\\frac{s+${z}}{s+${z * r}}$.`, p, `$\\sin\\phi_m=\\frac{${r}-1}{${r}+1}$, so ${fmt(p)}°.`]; }],
  ['am', () => { const m = pick([0.3, 0.4, 0.6, 0.8, 1]), e = 100 * m * m / (2 + m * m); return [`Find the efficiency in percent of tone AM with $\\mu=${m}$.`, e, `$\\frac{\\mu^2}{2+\\mu^2}=${fmt(e)}\\%$.`]; }],
  ['fm', () => { const d = pick([25, 50, 75]), f = pick([3, 5, 10, 15]); return [`FM with deviation ${d} kHz and message ${f} kHz. Find Carson's bandwidth in kHz.`, 2 * (d + f), `$2(${d}+${f})=${2 * (d + f)}$ kHz.`]; }],
  ['info', () => { const b = pick([1, 2, 4, 5]), s = pick([3, 7, 15, 31, 63]), c = b * Math.log2(1 + s); return [`Find the capacity in Mbps: $B=${b}$ MHz, SNR ratio ${s}.`, c, `$${b}\\log_2${s + 1}=${fmt(c)}$ Mbps.`]; }],
  ['tline', () => { const z = pick([25, 75, 100, 150, 200]), g = Math.abs((z - 50) / (z + 50)), v = (1 + g) / (1 - g); return [`A 50 Ω line ends in ${z} Ω. Find the VSWR.`, v, `$|\\Gamma|=${fmt(g)}$, so VSWR is ${fmt(v)}.`]; }],
  ['waveguide', () => { const a = pick([2, 2.5, 3, 4, 5]); return [`Find the TE₁₀ cut-off in GHz of an air-filled guide with $a=${a}$ cm, using $c=3\\times10^8$ m/s.`, 15 / a, `$\\frac c{2a}=${fmt(15 / a)}$ GHz.`]; }],
  ['fiber', () => { const a = pick([1.48, 1.5, 1.52]), b = pick([1.44, 1.45, 1.46]), n = Math.sqrt(a * a - b * b); return [`A fibre has $n_1=${a}$ and $n_2=${b}$. Find its numerical aperture.`, n, `$\\sqrt{${a}^2-${b}^2}=${fmt(n)}$.`]; }],
  ['quantapt', () => { const a = pick([10, 12, 15, 20]), b = pick([30, 40, 60]); return [`Two people finish a job alone in ${a} and ${b} days. How many days together?`, a * b / (a + b), `$\\frac{${a}\\cdot${b}}{${a + b}}=${fmt(a * b / (a + b))}$ days.`]; }],
];
if (typeof module !== 'undefined') module.exports = { SUBJECTS, TOPICS, GEN };
