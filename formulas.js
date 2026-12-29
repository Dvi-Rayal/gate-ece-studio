// The full formula bank. One per line: name :: LaTeX. New ones go at the END of a topic, because saved stars use the position.
const MORE = {
linalg: R`Determinant, 2 × 2 :: \begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc
Inverse, 2 × 2 :: \begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac1{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}
Inverse by adjoint :: A^{-1}=\frac{\mathrm{adj}\,A}{|A|}
Determinant of a product :: |AB|=|A||B|
Determinant of a multiple :: |kA|=k^n|A|
Determinant of transpose and inverse :: |A^T|=|A|,\ |A^{-1}|=\frac1{|A|}
Determinant of adjoint :: |\mathrm{adj}\,A|=|A|^{n-1}
Transpose of a product :: (AB)^T=B^TA^T
Inverse of a product :: (AB)^{-1}=B^{-1}A^{-1}
Trace swap :: \mathrm{tr}(AB)=\mathrm{tr}(BA)
Rank of a product :: \rho(AB)\le\min(\rho(A),\rho(B))
Rank of a sum :: \rho(A+B)\le\rho(A)+\rho(B)
Unique solution :: \rho(A)=\rho(A|b)=n
Infinitely many solutions :: \rho(A)=\rho(A|b)<n
No solution :: \rho(A)\ne\rho(A|b)
Non-zero solution of Ax = 0 (square A) :: |A|=0
Independent solutions of Ax = 0 :: n-\rho(A)
Cramer's rule :: x_i=\frac{|A_i|}{|A|}
Eigenvalue equation :: Ax=\lambda x
Eigenvalues, 2 × 2 :: \lambda^2-\mathrm{tr}(A)\lambda+|A|=0
Eigenvalues, 3 × 3 :: \lambda^3-\mathrm{tr}(A)\lambda^2+(M_{11}+M_{22}+M_{33})\lambda-|A|=0
Eigenvalues of a power :: A^k\to\lambda^k
Eigenvalues of the inverse :: A^{-1}\to\frac1\lambda
Eigenvalues after a shift :: A+kI\to\lambda+k
Eigenvalues of the adjoint :: \mathrm{adj}\,A\to\frac{|A|}\lambda
Triangular matrix :: \lambda_i=a_{ii}
Symmetric (real) :: A^T=A\Rightarrow\lambda\ \text{real, eigenvectors orthogonal}
Skew-symmetric (real) :: A^T=-A\Rightarrow\lambda=0\ \text{or imaginary}
Skew-symmetric, odd order :: |A|=0
Orthogonal :: A^TA=I\Rightarrow|A|=\pm1,\ |\lambda|=1
Hermitian and unitary :: A^{H}=A,\quad U^{H}U=I
Idempotent :: A^2=A\Rightarrow\lambda\in\{0,1\}
Nilpotent :: A^k=0\Rightarrow\lambda=0
Diagonalisation :: A=PDP^{-1},\quad A^k=PD^kP^{-1}
Positive definite :: x^TAx>0\iff\text{all }\lambda>0
Independent vectors (square) :: |v_1\ v_2\dots v_n|\ne0
Symmetric plus skew parts :: A=\frac{A+A^T}2+\frac{A-A^T}2
Multiplications for A (m × n) times B (n × p) :: mnp`,
calculus: R`Standard limit, sine :: \lim_{x\to0}\frac{\sin x}x=1
Standard limit, cosine :: \lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12
Standard limit, exponential :: \lim_{x\to0}\frac{e^x-1}x=1,\quad\lim_{x\to0}\frac{a^x-1}x=\ln a
Standard limit, e :: \lim_{x\to\infty}\left(1+\frac ax\right)^x=e^a
One to the infinity form :: \lim f^g=e^{\lim g(f-1)}
L'Hôpital's rule :: \lim\frac fg=\lim\frac{f'}{g'}\quad\left(\tfrac00,\tfrac\infty\infty\right)
Product rule :: (uv)'=u'v+uv'
Quotient rule :: \left(\frac uv\right)'=\frac{u'v-uv'}{v^2}
Chain rule :: \frac{dy}{dx}=\frac{dy}{du}\frac{du}{dx}
Derivatives, trigonometric :: (\sin x)'=\cos x,\ (\cos x)'=-\sin x,\ (\tan x)'=\sec^2x
Derivatives, inverse trigonometric :: (\sin^{-1}x)'=\frac1{\sqrt{1-x^2}},\ (\tan^{-1}x)'=\frac1{1+x^2}
Derivatives, exponential and log :: (a^x)'=a^x\ln a,\ (\ln x)'=\frac1x
Rolle's theorem :: f(a)=f(b)\Rightarrow f'(c)=0
Cauchy's mean value theorem :: \frac{f'(c)}{g'(c)}=\frac{f(b)-f(a)}{g(b)-g(a)}
Maximum and minimum :: f'=0,\ f''<0:\text{max},\ f''>0:\text{min}
Two-variable result :: D>0,f_{xx}>0:\text{min};\ D>0,f_{xx}<0:\text{max};\ D<0:\text{saddle}
Lagrange multiplier :: \nabla f=\lambda\nabla g
Series, exponential :: e^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots
Series, sine :: \sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots
Series, cosine :: \cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots
Series, log :: \ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\cdots
Series, geometric :: \frac1{1-x}=1+x+x^2+\cdots,\ |x|<1
Integration by parts :: \int u\,dv=uv-\int v\,du
Integral of 1/(x² + a²) :: \int\frac{dx}{x^2+a^2}=\frac1a\tan^{-1}\frac xa
Integral of 1/√(a² − x²) :: \int\frac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\frac xa
Integral of 1/(x² − a²) :: \int\frac{dx}{x^2-a^2}=\frac1{2a}\ln\left|\frac{x-a}{x+a}\right|
Integral of eᵃˣ sin bx :: \int e^{ax}\sin bx\,dx=\frac{e^{ax}(a\sin bx-b\cos bx)}{a^2+b^2}
Integral of eᵃˣ cos bx :: \int e^{ax}\cos bx\,dx=\frac{e^{ax}(a\cos bx+b\sin bx)}{a^2+b^2}
Reflection property :: \int_0^af(x)dx=\int_0^af(a-x)dx
Even and odd :: \int_{-a}^af=2\int_0^af\ (\text{even}),\quad0\ (\text{odd})
Gaussian integral :: \int_{-\infty}^\infty e^{-ax^2}dx=\sqrt{\frac\pi a}
Gamma function :: \Gamma(n)=\int_0^\infty x^{n-1}e^{-x}dx,\ \Gamma(n+1)=n!,\ \Gamma(\tfrac12)=\sqrt\pi
Beta function :: B(m,n)=\frac{\Gamma(m)\Gamma(n)}{\Gamma(m+n)}
Wallis formula :: \int_0^{\pi/2}\sin^nx\,dx=\frac{n-1}n\cdot\frac{n-3}{n-2}\cdots\times\begin{cases}\pi/2&n\text{ even}\\1&n\text{ odd}\end{cases}
Improper integral test :: \int_1^\infty\frac{dx}{x^p}\ \text{converges if }p>1
Total derivative :: \frac{dz}{dt}=\frac{\partial z}{\partial x}\frac{dx}{dt}+\frac{\partial z}{\partial y}\frac{dy}{dt}
Euler's theorem, degree n :: xf_x+yf_y=nf
Implicit derivative :: \frac{dy}{dx}=-\frac{f_x}{f_y}
Polar area element :: dA=r\,dr\,d\theta
Change of variables :: dx\,dy=|J|\,du\,dv
Arc length :: L=\int_a^b\sqrt{1+y'^2}\,dx
Volume of revolution (x-axis) :: V=\pi\int_a^by^2dx
Leibniz rule :: \frac d{dx}\int_{a(x)}^{b(x)}f(t)dt=f(b)b'-f(a)a'`,
diffeq: R`Order and degree :: \text{order: highest derivative; degree: its power}
Separable :: \frac{dy}{dx}=f(x)g(y)\Rightarrow\int\frac{dy}g=\int f\,dx
Linear, first order :: y'+Py=Q\Rightarrow y\,e^{\int P}=\int Q\,e^{\int P}dx+C
Integrating factor :: IF=e^{\int P\,dx}
Exact equation :: M\,dx+N\,dy=0,\quad M_y=N_x
Bernoulli :: y'+Py=Qy^n,\ v=y^{1-n}
Homogeneous :: y=vx,\ \frac{dy}{dx}=v+x\frac{dv}{dx}
Repeated roots :: y=(c_1+c_2x)e^{mx}
Complex roots :: y=e^{\alpha x}(c_1\cos\beta x+c_2\sin\beta x)
Full solution :: y=y_{CF}+y_{PI}
Particular integral, eᵃˣ :: \frac1{f(D)}e^{ax}=\frac{e^{ax}}{f(a)},\ f(a)\ne0
Particular integral, resonance :: f(a)=0:\ \frac{x\,e^{ax}}{f'(a)}
Particular integral, sin or cos :: \frac1{f(D^2)}\sin ax=\frac{\sin ax}{f(-a^2)}
Particular integral, polynomial :: \frac1{f(D)}x^n=[1+\phi(D)]^{-1}x^n
Particular integral, shift :: \frac1{f(D)}e^{ax}V=e^{ax}\frac1{f(D+a)}V
Wronskian :: W=\begin{vmatrix}y_1&y_2\\y_1'&y_2'\end{vmatrix}
Euler–Cauchy, distinct roots :: y=c_1x^{m_1}+c_2x^{m_2}
Euler–Cauchy, repeated root :: y=(c_1+c_2\ln x)x^m
Euler–Cauchy, complex roots :: y=x^\alpha[c_1\cos(\beta\ln x)+c_2\sin(\beta\ln x)]
Euler–Cauchy substitution :: x=e^z,\ x^2y''=D(D-1)y,\ xy'=Dy
Growth and decay :: \frac{dy}{dt}=ky\Rightarrow y=y_0e^{kt}
Newton's cooling :: T=T_s+(T_0-T_s)e^{-kt}
Orthogonal trajectories :: \frac{dy}{dx}\to-\frac{dx}{dy}
Wave equation :: u_{tt}=c^2u_{xx}
Laplace's equation :: u_{xx}+u_{yy}=0
Separation of variables :: u(x,t)=X(x)T(t)
Heat equation solution (ends at 0) :: u=\sum b_n\sin\frac{n\pi x}L\,e^{-\alpha^2n^2\pi^2t/L^2}
Wave equation solution (ends fixed) :: u=\sum\sin\frac{n\pi x}L\left(a_n\cos\frac{n\pi ct}L+b_n\sin\frac{n\pi ct}L\right)
d'Alembert solution :: u=f(x-ct)+g(x+ct)
Classify a second-order PDE :: B^2-4AC<0\text{ elliptic},\ =0\text{ parabolic},\ >0\text{ hyperbolic}`,
vector: R`Dot product :: \vec a\cdot\vec b=|a||b|\cos\theta
Cross product :: |\vec a\times\vec b|=|a||b|\sin\theta
Cross product, determinant :: \vec a\times\vec b=\begin{vmatrix}\hat i&\hat j&\hat k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}
Projection of a on b :: \frac{\vec a\cdot\vec b}{|b|}
Scalar triple product (volume) :: \vec a\cdot(\vec b\times\vec c)
Vector triple product :: \vec a\times(\vec b\times\vec c)=\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b)
Area of a triangle :: \tfrac12|\vec a\times\vec b|
Gradient :: \nabla f=f_x\hat i+f_y\hat j+f_z\hat k
Directional derivative :: D_uf=\nabla f\cdot\hat u
Largest rate of change :: |\nabla f|
Unit normal to a surface :: \hat n=\frac{\nabla\phi}{|\nabla\phi|}
Divergence :: \nabla\cdot\vec F=\frac{\partial F_x}{\partial x}+\frac{\partial F_y}{\partial y}+\frac{\partial F_z}{\partial z}
Curl :: \nabla\times\vec F=\begin{vmatrix}\hat i&\hat j&\hat k\\\partial_x&\partial_y&\partial_z\\F_x&F_y&F_z\end{vmatrix}
Laplacian :: \nabla^2f=f_{xx}+f_{yy}+f_{zz}
Solenoidal :: \nabla\cdot\vec F=0
Irrotational (conservative) :: \nabla\times\vec F=0,\ \vec F=\nabla\phi
Curl of curl :: \nabla\times\nabla\times\vec F=\nabla(\nabla\cdot\vec F)-\nabla^2\vec F
Position vector :: \nabla\cdot\vec r=3,\ \nabla\times\vec r=0,\ \nabla r=\hat r
Gradient of a power :: \nabla r^n=nr^{n-2}\vec r
Laplacian of 1/r :: \nabla^2\frac1r=0\ (r\ne0)
Line integral :: \int_C\vec F\cdot d\vec r=\int(F_xdx+F_ydy+F_zdz)
Work in a conservative field :: \int_A^B\nabla\phi\cdot d\vec r=\phi(B)-\phi(A)
Area by Green's theorem :: A=\tfrac12\oint(x\,dy-y\,dx)
Volume by Gauss's theorem :: V=\tfrac13\oint\vec r\cdot d\vec S
Divergence, cylindrical :: \frac1\rho\frac{\partial(\rho F_\rho)}{\partial\rho}+\frac1\rho\frac{\partial F_\phi}{\partial\phi}+\frac{\partial F_z}{\partial z}
Divergence, spherical (radial part) :: \frac1{r^2}\frac{\partial(r^2F_r)}{\partial r}
Volume elements :: \rho\,d\rho\,d\phi\,dz,\quad r^2\sin\theta\,dr\,d\theta\,d\phi`,
complex: R`Forms :: z=x+jy=re^{j\theta},\ r=\sqrt{x^2+y^2}
Euler's formula :: e^{j\theta}=\cos\theta+j\sin\theta
De Moivre :: (\cos\theta+j\sin\theta)^n=\cos n\theta+j\sin n\theta
nth roots :: z^{1/n}=r^{1/n}e^{j(\theta+2\pi k)/n},\ k=0,\dots,n-1
Complex logarithm :: \ln z=\ln r+j(\theta+2\pi k)
j to the power j :: j^{\,j}=e^{-\pi/2}
Cauchy–Riemann, polar :: u_r=\frac1rv_\theta,\quad v_r=-\frac1ru_\theta
Derivative :: f'(z)=u_x+jv_x=v_y-ju_y
Harmonic :: u_{xx}+u_{yy}=0
Harmonic conjugate :: dv=-u_y\,dx+u_x\,dy
Milne–Thomson :: f(z)=\int[u_x(z,0)-ju_y(z,0)]dz
Cauchy's integral theorem :: \oint_Cf(z)\,dz=0\ \text{(analytic inside)}
Cauchy's formula, derivatives :: \oint\frac{f(z)}{(z-a)^{n+1}}dz=\frac{2\pi j}{n!}f^{(n)}(a)
Basic loop integral :: \oint\frac{dz}{z-a}=2\pi j,\quad\oint(z-a)^ndz=0\ (n\ne-1)
Taylor series :: f(z)=\sum_{n=0}^\infty\frac{f^{(n)}(a)}{n!}(z-a)^n
Laurent series :: f(z)=\sum_{n=-\infty}^\infty c_n(z-a)^n,\quad\mathrm{Res}=c_{-1}
Residue, simple pole :: \lim_{z\to a}(z-a)f(z)
Residue, ratio form :: f=\frac{P}{Q}:\ \mathrm{Res}=\frac{P(a)}{Q'(a)}
Residue at infinity :: \mathrm{Res}_\infty=-\sum\mathrm{Res}_{\text{finite}}
Bound (ML) :: \left|\int_Cf\,dz\right|\le ML
Real integral, trig :: \int_0^{2\pi}\frac{d\theta}{a+b\cos\theta}=\frac{2\pi}{\sqrt{a^2-b^2}},\ a>|b|
Radius of convergence :: R=\lim\left|\frac{a_n}{a_{n+1}}\right|
Ratio test :: \lim\left|\frac{a_{n+1}}{a_n}\right|<1\Rightarrow\text{converges}
Root test :: \lim\sqrt[n]{|a_n|}<1\Rightarrow\text{converges}
p-series :: \sum\frac1{n^p}\ \text{converges if }p>1`,
probability: R`Addition :: P(A\cup B)=P(A)+P(B)-P(A\cap B)
Conditional :: P(A|B)=\frac{P(A\cap B)}{P(B)}
Independent :: P(A\cap B)=P(A)P(B)
Mutually exclusive :: P(A\cap B)=0
Total probability :: P(B)=\sum P(B|A_i)P(A_i)
At least one :: 1-P(\text{none})
Permutations :: {}^nP_r=\frac{n!}{(n-r)!}
Combinations :: {}^nC_r=\frac{n!}{r!(n-r)!}
Arrangements with repeats :: \frac{n!}{p!\,q!\,r!}
Around a circle :: (n-1)!
Mean, discrete and continuous :: E[X]=\sum xp(x),\quad\int xf(x)dx
Linearity :: E[aX+b]=aE[X]+b
Variance of a scaled variable :: \mathrm{Var}(aX+b)=a^2\mathrm{Var}(X)
Variance of a sum :: \mathrm{Var}(X+Y)=\sigma_X^2+\sigma_Y^2+2\,\mathrm{cov}(X,Y)
Covariance :: \mathrm{cov}(X,Y)=E[XY]-E[X]E[Y]
PDF from CDF :: f(x)=\frac{dF}{dx},\ \int_{-\infty}^\infty f\,dx=1
Binomial :: P(k)={}^nC_kp^kq^{n-k},\ \mu=np,\ \sigma^2=npq
Geometric :: P(k)=q^{k-1}p,\ \mu=\frac1p,\ \sigma^2=\frac q{p^2}
Uniform :: \mu=\frac{a+b}2,\ \sigma^2=\frac{(b-a)^2}{12}
Exponential, tail and variance :: P(X>t)=e^{-\lambda t},\ \sigma^2=\frac1{\lambda^2}
Memoryless property :: P(X>s+t|X>s)=P(X>t)
Normal :: f(x)=\frac1{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/2\sigma^2}
Standardise :: Z=\frac{X-\mu}\sigma
68–95–99.7 rule :: \mu\pm\sigma:68.3\%,\ \pm2\sigma:95.4\%,\ \pm3\sigma:99.7\%
Joint and marginal :: f_X(x)=\int f(x,y)dy
Independent variables :: f(x,y)=f_X(x)f_Y(y)
Sum of independent variables :: f_{X+Y}=f_X*f_Y
Function of a variable :: f_Y(y)=\sum\frac{f_X(x_i)}{|g'(x_i)|}
Regression, y on x :: y-\bar y=\rho\frac{\sigma_y}{\sigma_x}(x-\bar x)
Correlation from slopes :: \rho^2=b_{yx}b_{xy}
Empirical relation :: \text{Mode}=3\,\text{Median}-2\,\text{Mean}
Sample mean :: E[\bar X]=\mu,\ \mathrm{Var}(\bar X)=\frac{\sigma^2}n
Maximum of n independent variables :: F_{max}(x)=[F(x)]^n`,
circuits: R`Ohm's law :: V=IR
Power :: P=VI=I^2R=\frac{V^2}R
Charge and current :: i=\frac{dq}{dt}
KCL :: \sum i=0\ \text{at a node}
KVL :: \sum v=0\ \text{around a loop}
Series resistors :: R=\sum R_k
Parallel resistors :: \frac1R=\sum\frac1{R_k},\quad R=\frac{R_1R_2}{R_1+R_2}
Voltage divider :: V_1=V\frac{R_1}{R_1+R_2}
Current divider :: I_1=I\frac{R_2}{R_1+R_2}
Capacitors :: C_{par}=\sum C,\quad\frac1{C_{ser}}=\sum\frac1C
Inductors :: L_{ser}=\sum L,\quad\frac1{L_{par}}=\sum\frac1L
Norton current :: I_N=\frac{V_{th}}{R_{th}}
Thevenin with a test source :: R_{th}=\frac{V_{test}}{I_{test}}
Source transformation :: V=IR\ \text{(same R, series} \leftrightarrow\text{parallel)}
Wye to delta :: R_{ab}=R_a+R_b+\frac{R_aR_b}{R_c}
Balanced delta and wye :: R_\Delta=3R_Y
Millman's theorem :: V=\frac{\sum V_kG_k}{\sum G_k}
Reciprocity :: \frac{V_1}{I_2}=\frac{V_2}{I_1}
Tellegen's theorem :: \sum v_ki_k=0
Efficiency at maximum power :: 50\%
Mesh equations needed :: b-n+1
Node equations needed :: n-1
Wheatstone balance :: \frac{R_1}{R_2}=\frac{R_3}{R_4}
Cube of equal R :: \text{body diagonal }\tfrac56R,\ \text{face diagonal }\tfrac34R,\ \text{edge }\tfrac7{12}R
Infinite ladder (series R, shunt R) :: R_{eq}=\frac{1+\sqrt5}2R`,
ac: R`RMS value :: X_{rms}=\sqrt{\frac1T\int_0^Tx^2dt}
Sine wave :: V_{rms}=\frac{V_m}{\sqrt2},\ V_{avg}=\frac{2V_m}\pi\ \text{(rectified)}
RMS with DC and harmonics :: \sqrt{V_0^2+\frac{V_1^2}2+\frac{V_2^2}2+\cdots}
RMS of a triangle wave :: \frac{V_m}{\sqrt3}
Impedances :: Z_R=R,\ Z_L=j\omega L,\ Z_C=\frac1{j\omega C}
Admittance :: Y=\frac1Z=G+jB
Series RLC impedance :: |Z|=\sqrt{R^2+(X_L-X_C)^2}
Phase angle :: \tan\phi=\frac{X_L-X_C}R
Real power :: P=V_{rms}I_{rms}\cos\phi
Reactive power :: Q=V_{rms}I_{rms}\sin\phi
Power factor :: \cos\phi=\frac PS=\frac R{|Z|}
Energy stored :: W_L=\tfrac12LI^2,\ W_C=\tfrac12CV^2
Resonance frequency, hertz :: f_0=\frac1{2\pi\sqrt{LC}}
Half-power frequencies :: \omega_{1,2}=\mp\frac R{2L}+\sqrt{\left(\frac R{2L}\right)^2+\frac1{LC}}
Centre frequency :: \omega_0=\sqrt{\omega_1\omega_2}
Series bandwidth :: BW=\frac RL
Voltage magnification :: V_L=V_C=QV\ \text{(series resonance)}
Parallel RLC :: Q=R\sqrt{\frac CL},\ BW=\frac1{RC}
Practical tank (coil with r) :: \omega_0=\sqrt{\frac1{LC}-\frac{r^2}{L^2}},\ Z=\frac L{Cr}
Q by energy :: Q=2\pi\frac{\text{energy stored}}{\text{energy lost per cycle}}
Maximum average power :: P_{max}=\frac{|V_{th}|^2}{4R_{th}}\ \text{(rms)}
Purely resistive load :: R_L=|Z_{th}|
Mutual inductance :: M=k\sqrt{L_1L_2}
Coupled coils in series :: L=L_1+L_2\pm2M
Coupled coils in parallel :: L=\frac{L_1L_2-M^2}{L_1+L_2\mp2M}
Ideal transformer :: \frac{V_1}{V_2}=\frac{I_2}{I_1}=\frac{N_1}{N_2}=n,\ Z_{in}=n^2Z_L`,
transient: R`Capacitor :: i=C\frac{dv}{dt},\ v=\frac1C\int i\,dt
Inductor :: v=L\frac{di}{dt},\ i=\frac1L\int v\,dt
No sudden change :: v_C(0^+)=v_C(0^-),\ i_L(0^+)=i_L(0^-)
At t = 0⁺ (uncharged) :: C\to\text{short},\ L\to\text{open}
At t = ∞ (DC) :: C\to\text{open},\ L\to\text{short}
RC charging :: v_C=V(1-e^{-t/RC})
RC discharging :: v_C=V_0e^{-t/RC}
RL rise :: i=\frac VR(1-e^{-Rt/L})
RL decay :: i=I_0e^{-Rt/L}
Milestones :: t=\tau:63.2\%,\ 2\tau:86.5\%,\ 3\tau:95\%,\ 5\tau:99.3\%
Rise time :: t_r=2.2\tau
Time from the response :: t=\tau\ln\frac{x(0)-x(\infty)}{x(t)-x(\infty)}
Equivalent resistance rule :: \tau=R_{th}C\ \text{or}\ \frac L{R_{th}}
Characteristic roots :: s=-\alpha\pm\sqrt{\alpha^2-\omega_0^2}
Damped frequency :: \omega_d=\sqrt{\omega_0^2-\alpha^2}
Damping factor, parallel RLC :: \alpha=\frac1{2RC}
Critical R, series and parallel :: R=2\sqrt{\frac LC},\quad R=\frac12\sqrt{\frac LC}
Damping ratio, series :: \zeta=\frac R2\sqrt{\frac CL}
Overdamped :: x=A_1e^{s_1t}+A_2e^{s_2t}
Critically damped :: x=(A_1+A_2t)e^{-\alpha t}
Underdamped :: x=e^{-\alpha t}(A_1\cos\omega_dt+A_2\sin\omega_dt)
Capacitor in the s-domain :: \frac1{sC}\ \text{in series with}\ \frac{v(0^-)}s
Inductor in the s-domain :: sL\ \text{in series with}\ L\,i(0^-)
Energy lost charging C from V :: \tfrac12CV^2
Charge sharing :: V_f=\frac{C_1V_1+C_2V_2}{C_1+C_2}
Energy lost in charge sharing :: \tfrac12\frac{C_1C_2}{C_1+C_2}(V_1-V_2)^2`,
twoport: R`z-parameters, port 2 :: V_2=z_{21}I_1+z_{22}I_2
Finding z :: z_{11}=\left.\frac{V_1}{I_1}\right|_{I_2=0},\ z_{12}=\left.\frac{V_1}{I_2}\right|_{I_1=0}
y-parameters :: I_1=y_{11}V_1+y_{12}V_2,\ I_2=y_{21}V_1+y_{22}V_2
Finding y :: y_{11}=\left.\frac{I_1}{V_1}\right|_{V_2=0},\ y_{21}=\left.\frac{I_2}{V_1}\right|_{V_2=0}
h-parameters :: V_1=h_{11}I_1+h_{12}V_2,\ I_2=h_{21}I_1+h_{22}V_2
g-parameters :: I_1=g_{11}V_1+g_{12}I_2,\ V_2=g_{21}V_1+g_{22}I_2
Matrix links :: [y]=[z]^{-1},\quad[g]=[h]^{-1}
y from z :: y_{11}=\frac{z_{22}}{\Delta z},\ y_{12}=-\frac{z_{12}}{\Delta z}
ABCD from z :: A=\frac{z_{11}}{z_{21}},\ B=\frac{\Delta z}{z_{21}},\ C=\frac1{z_{21}},\ D=\frac{z_{22}}{z_{21}}
h from z :: h_{11}=\frac{\Delta z}{z_{22}},\ h_{12}=\frac{z_{12}}{z_{22}},\ h_{21}=-\frac{z_{21}}{z_{22}},\ h_{22}=\frac1{z_{22}}
Reciprocal, h and g :: h_{12}=-h_{21},\quad g_{12}=-g_{21}
Symmetric, h and g :: \Delta h=1,\quad\Delta g=1
T-network :: z_{11}=Z_a+Z_c,\ z_{22}=Z_b+Z_c,\ z_{12}=Z_c
Pi-network :: y_{11}=Y_a+Y_c,\ y_{22}=Y_b+Y_c,\ y_{12}=-Y_c
Series connection :: [z]=[z_1]+[z_2]
Parallel connection :: [y]=[y_1]+[y_2]
Cascade :: [T]=[T_1][T_2]
Series–parallel connection :: [h]=[h_1]+[h_2]
Series element Z :: \begin{bmatrix}1&Z\\0&1\end{bmatrix}
Shunt element Y :: \begin{bmatrix}1&0\\Y&1\end{bmatrix}
Ideal transformer n:1 :: \begin{bmatrix}n&0\\0&1/n\end{bmatrix}
Input impedance with a load :: Z_{in}=\frac{AZ_L+B}{CZ_L+D}=z_{11}-\frac{z_{12}z_{21}}{z_{22}+Z_L}
Output impedance :: Z_{out}=z_{22}-\frac{z_{12}z_{21}}{z_{11}+Z_s}
Image impedances :: Z_{i1}=\sqrt{\frac{AB}{CD}},\ Z_{i2}=\sqrt{\frac{BD}{AC}}`,
lti: R`Linear :: T\{ax_1+bx_2\}=aT\{x_1\}+bT\{x_2\}
Time-invariant :: x(t-t_0)\to y(t-t_0)
Discrete convolution :: y[n]=\sum_kx[k]h[n-k]
Convolution is commutative :: x*h=h*x
Cascade and parallel :: h=h_1*h_2,\quad h=h_1+h_2
Convolution with an impulse :: x(t)*\delta(t-t_0)=x(t-t_0)
Convolution with a step :: x(t)*u(t)=\int_{-\infty}^tx\,d\tau
Shift :: x(t-a)*h(t-b)=y(t-a-b)
Length, discrete :: L_y=L_x+L_h-1
Duration, continuous :: T_y=T_x+T_h
Area :: \int y=\int x\cdot\int h
Derivative :: y'=x'*h=x*h'
Step and impulse responses :: h(t)=\frac{ds}{dt},\quad h[n]=s[n]-s[n-1]
u * u :: u(t)*u(t)=t\,u(t)=r(t)
Two exponentials :: e^{-at}u*e^{-bt}u=\frac{e^{-at}-e^{-bt}}{b-a}u(t)
Equal exponentials :: e^{-at}u*e^{-at}u=te^{-at}u(t)
Two equal rectangles :: \text{triangle, base }2T,\ \text{height }T
Memoryless :: h(t)=K\delta(t)
Stable, discrete :: \sum|h[n]|<\infty
Invertible :: h*h_{inv}=\delta
Eigenfunction :: e^{st}\to H(s)e^{st}
Sine in, sine out :: A\cos\omega_0t\to A|H(\omega_0)|\cos(\omega_0t+\angle H)
Distortionless system :: H(\omega)=Ke^{-j\omega t_0}
Impulse, sifting :: \int x(t)\delta(t-t_0)dt=x(t_0)
Impulse, scaling :: \delta(at)=\frac1{|a|}\delta(t)
Impulse, product :: x(t)\delta(t-t_0)=x(t_0)\delta(t-t_0)
Doublet :: \int x(t)\delta'(t-t_0)dt=-x'(t_0)
Energy :: E=\int|x(t)|^2dt
Power :: P=\lim_{T\to\infty}\frac1T\int_{T}|x|^2dt
Even and odd parts :: x_e=\frac{x(t)+x(-t)}2,\ x_o=\frac{x(t)-x(-t)}2
Period of a sum :: T=\mathrm{LCM}(T_1,T_2)\ \text{if }\tfrac{T_1}{T_2}\text{ is rational}
Discrete sinusoid is periodic if :: \frac{\omega_0}{2\pi}=\frac mN\ \text{(rational)}`,
fourier: R`Trigonometric series :: x(t)=a_0+\sum(a_n\cos n\omega_0t+b_n\sin n\omega_0t)
DC term :: a_0=\frac1T\int_Tx\,dt
Coefficients :: a_n=\frac2T\int_Tx\cos n\omega_0t\,dt,\ b_n=\frac2T\int_Tx\sin n\omega_0t\,dt
Link between forms :: c_n=\frac{a_n-jb_n}2,\ c_0=a_0
Even, odd and half-wave :: \text{even: }b_n=0;\ \text{odd: }a_n=0;\ \text{half-wave: odd }n
Square wave ±A :: \frac{4A}\pi\left(\sin\omega_0t+\tfrac13\sin3\omega_0t+\tfrac15\sin5\omega_0t+\cdots\right)
Pulse train :: c_n=\frac{A\tau}T\mathrm{sinc}\left(\frac{n\tau}T\right)
Impulse train :: c_n=\frac1T
Parseval for a series :: P=\sum|c_n|^2=a_0^2+\tfrac12\sum(a_n^2+b_n^2)
Fall-off of coefficients :: \text{jump: }\tfrac1n,\quad\text{corner: }\tfrac1{n^2}
Inverse transform :: x(t)=\frac1{2\pi}\int X(\omega)e^{j\omega t}d\omega
Values at zero :: X(0)=\int x\,dt,\quad x(0)=\frac1{2\pi}\int X\,d\omega
Impulse and constant :: \delta(t)\leftrightarrow1,\quad1\leftrightarrow2\pi\delta(\omega)
Unit step :: u(t)\leftrightarrow\pi\delta(\omega)+\frac1{j\omega}
Signum :: \mathrm{sgn}(t)\leftrightarrow\frac2{j\omega}
Rectangle, width τ :: A\,\mathrm{rect}(t/\tau)\leftrightarrow A\tau\,\mathrm{sinc}(f\tau)
Triangle, half-width τ :: A\,\mathrm{tri}(t/\tau)\leftrightarrow A\tau\,\mathrm{sinc}^2(f\tau)
Sinc :: \mathrm{sinc}(2Bt)\leftrightarrow\frac1{2B}\mathrm{rect}\left(\frac f{2B}\right)
Two-sided exponential :: e^{-a|t|}\leftrightarrow\frac{2a}{a^2+\omega^2}
Ramped exponential :: te^{-at}u(t)\leftrightarrow\frac1{(a+j\omega)^2}
Gaussian :: e^{-\pi t^2}\leftrightarrow e^{-\pi f^2}
Cosine :: \cos\omega_0t\leftrightarrow\pi[\delta(\omega-\omega_0)+\delta(\omega+\omega_0)]
Sine :: \sin\omega_0t\leftrightarrow\frac\pi j[\delta(\omega-\omega_0)-\delta(\omega+\omega_0)]
Time shift :: x(t-t_0)\leftrightarrow e^{-j\omega t_0}X(\omega)
Frequency shift :: e^{j\omega_0t}x(t)\leftrightarrow X(\omega-\omega_0)
Modulation :: x(t)\cos\omega_0t\leftrightarrow\tfrac12[X(\omega-\omega_0)+X(\omega+\omega_0)]
Differentiation :: x'(t)\leftrightarrow j\omega X(\omega)
Multiply by t :: t\,x(t)\leftrightarrow j\frac{dX}{d\omega}
Integration :: \int_{-\infty}^tx\leftrightarrow\frac{X(\omega)}{j\omega}+\pi X(0)\delta(\omega)
Convolution :: x*h\leftrightarrow X(\omega)H(\omega)
Multiplication :: x\,y\leftrightarrow\frac1{2\pi}X*Y
Duality :: X(t)\leftrightarrow2\pi x(-\omega)
Time reversal and conjugate :: x(-t)\leftrightarrow X(-\omega),\ x^*(t)\leftrightarrow X^*(-\omega)
Real signal :: X(-\omega)=X^*(\omega)
Definition of sinc :: \mathrm{sinc}(x)=\frac{\sin\pi x}{\pi x}`,
sampling: R`Sampling period and rate :: f_s=\frac1{T_s},\ \omega_s=2\pi f_s
Nyquist interval :: T_s\le\frac1{2f_m}
Impulse sampling :: x_s(t)=\sum x(nT_s)\delta(t-nT_s)
Discrete frequency :: \Omega=\omega T_s=\frac{2\pi f}{f_s}
Digital frequency range :: -\pi<\Omega\le\pi
Guard band :: f_s-2f_m
Reconstruction filter cut-off :: f_m<f_c<f_s-f_m,\ \text{gain }T_s
Bandpass sampling :: \frac{2f_H}k\le f_s\le\frac{2f_L}{k-1}
Lowest bandpass rate :: f_s=\frac{2f_H}{\lfloor f_H/B\rfloor},\ B=f_H-f_L
Zero-order hold :: H_0(f)=T_s\,\mathrm{sinc}(fT_s)e^{-j\pi fT_s}
Flat-top sampling (aperture effect) :: H(f)=\tau\,\mathrm{sinc}(f\tau)e^{-j\pi f\tau}
Nyquist rate of a product :: x_1x_2:\ 2(f_1+f_2)
Nyquist rate of a sum :: x_1+x_2:\ 2\max(f_1,f_2)
Nyquist rate of a convolution :: x_1*x_2:\ 2\min(f_1,f_2)
Nyquist rate after scaling :: x(at):\ |a|\times\text{rate}
Shift or derivative :: \text{rate unchanged}
Down-sampling by M :: y[n]=x[Mn],\ f_s\to\frac{f_s}M
Up-sampling by L :: X(e^{j\omega L}),\ f_s\to Lf_s`,
laplace: R`Bilateral transform :: X(s)=\int_{-\infty}^\infty x(t)e^{-st}dt
Impulse and step :: \delta(t)\leftrightarrow1,\quad u(t)\leftrightarrow\frac1s
Powers of t :: t^nu(t)\leftrightarrow\frac{n!}{s^{n+1}}
Exponential :: e^{-at}u(t)\leftrightarrow\frac1{s+a},\ \mathrm{Re}(s)>-a
Left-sided exponential :: -e^{-at}u(-t)\leftrightarrow\frac1{s+a},\ \mathrm{Re}(s)<-a
Sine and cosine :: \sin\omega t\leftrightarrow\frac\omega{s^2+\omega^2},\ \cos\omega t\leftrightarrow\frac s{s^2+\omega^2}
Damped sine and cosine :: e^{-at}\sin\omega t\leftrightarrow\frac\omega{(s+a)^2+\omega^2},\ e^{-at}\cos\omega t\leftrightarrow\frac{s+a}{(s+a)^2+\omega^2}
Hyperbolic :: \sinh at\leftrightarrow\frac a{s^2-a^2},\ \cosh at\leftrightarrow\frac s{s^2-a^2}
Time shift :: x(t-t_0)u(t-t_0)\leftrightarrow e^{-st_0}X(s)
s-shift :: e^{-at}x(t)\leftrightarrow X(s+a)
Second derivative :: \ddot x\leftrightarrow s^2X-sx(0^-)-\dot x(0^-)
Integration :: \int_0^tx\,d\tau\leftrightarrow\frac{X(s)}s
Multiply by t :: t\,x(t)\leftrightarrow-\frac{dX}{ds}
Divide by t :: \frac{x(t)}t\leftrightarrow\int_s^\infty X(u)du
Scaling :: x(at)\leftrightarrow\frac1{|a|}X\left(\frac sa\right)
Periodic signal :: X(s)=\frac{X_1(s)}{1-e^{-sT}}
Initial value :: x(0^+)=\lim_{s\to\infty}sX(s)
Causal and stable :: \text{all poles in the left half plane}
ROC contains the jω axis :: \text{stable}
z-transform :: X(z)=\sum_nx[n]z^{-n}
Impulse and step, z :: \delta[n]\leftrightarrow1,\quad u[n]\leftrightarrow\frac z{z-1}
Ramped, z :: na^nu[n]\leftrightarrow\frac{az^{-1}}{(1-az^{-1})^2}
Cosine, z :: \cos\omega_0n\,u[n]\leftrightarrow\frac{1-z^{-1}\cos\omega_0}{1-2z^{-1}\cos\omega_0+z^{-2}}
Sine, z :: \sin\omega_0n\,u[n]\leftrightarrow\frac{z^{-1}\sin\omega_0}{1-2z^{-1}\cos\omega_0+z^{-2}}
Time shift, z :: x[n-k]\leftrightarrow z^{-k}X(z)
Scaling, z :: a^nx[n]\leftrightarrow X(z/a)
Time reversal, z :: x[-n]\leftrightarrow X(1/z)
Multiply by n :: n\,x[n]\leftrightarrow-z\frac{dX}{dz}
Accumulation :: \sum_{k\le n}x[k]\leftrightarrow\frac{X(z)}{1-z^{-1}}
Initial value, z :: x[0]=\lim_{z\to\infty}X(z)
Final value, z :: x[\infty]=\lim_{z\to1}(1-z^{-1})X(z)
Causal and stable, z :: \text{all poles inside }|z|=1
s-plane to z-plane :: z=e^{sT}`,
dsp: R`DTFT :: X(e^{j\omega})=\sum_nx[n]e^{-j\omega n}
Inverse DTFT :: x[n]=\frac1{2\pi}\int_{-\pi}^\pi X(e^{j\omega})e^{j\omega n}d\omega
DTFT is periodic :: X(e^{j(\omega+2\pi)})=X(e^{j\omega})
DTFT of an exponential :: a^nu[n]\leftrightarrow\frac1{1-ae^{-j\omega}},\ |a|<1
DTFT of a rectangle (N samples) :: \frac{\sin(\omega N/2)}{\sin(\omega/2)}e^{-j\omega(N-1)/2}
Ideal low-pass :: h[n]=\frac{\sin\omega_cn}{\pi n}
DTFT values :: X(e^{j0})=\sum x[n],\ X(e^{j\pi})=\sum(-1)^nx[n]
Parseval, DTFT :: \sum|x[n]|^2=\frac1{2\pi}\int_{-\pi}^\pi|X|^2d\omega
Inverse DFT :: x[n]=\frac1N\sum_{k=0}^{N-1}X[k]e^{j2\pi kn/N}
Twiddle factor :: W_N=e^{-j2\pi/N},\ W_N^{k+N}=W_N^k,\ W_N^{N/2}=-1
DFT from DTFT :: X[k]=X(e^{j\omega})|_{\omega=2\pi k/N}
Bin spacing :: \Delta f=\frac{f_s}N
Parseval, DFT :: \sum|x[n]|^2=\frac1N\sum|X[k]|^2
First terms :: X[0]=\sum x[n],\quad x[0]=\frac1N\sum X[k]
Circular shift :: x[(n-m)_N]\leftrightarrow W_N^{km}X[k]
Circular convolution :: x_1\circledast x_2\leftrightarrow X_1[k]X_2[k]
Real sequence :: X[N-k]=X^*[k]
DFT applied twice :: N\,x[(-n)_N]
Direct DFT cost :: N^2\ \text{multiplications},\ N(N-1)\ \text{additions}
FFT additions and stages :: N\log_2N,\quad\log_2N\ \text{stages of }\tfrac N2\text{ butterflies}
FIR filter :: H(z)=\sum_{k=0}^{M}b_kz^{-k}
IIR filter :: H(z)=\frac{\sum b_kz^{-k}}{1+\sum a_kz^{-k}}
FIR filter type I to IV :: \text{sym odd N, sym even N, antisym odd N, antisym even N}
Forced zeros, linear phase FIR :: \text{II: }z=-1;\ \text{III: }z=\pm1;\ \text{IV: }z=1
Linear phase zeros :: z_0\Rightarrow\frac1{z_0},z_0^*,\frac1{z_0^*}
Impulse invariance :: \frac1{s-p}\to\frac{T}{1-e^{pT}z^{-1}}
Pre-warping :: \Omega=\frac2T\tan\frac\omega2
Butterworth magnitude :: |H|^2=\frac1{1+(\Omega/\Omega_c)^{2N}}
Butterworth order :: N\ge\frac{\log\left[\frac{10^{A_s/10}-1}{10^{A_p/10}-1}\right]}{2\log(\Omega_s/\Omega_p)}
Main lobe width, windows :: \text{rect }\tfrac{4\pi}N,\ \text{Hamming/Hanning }\tfrac{8\pi}N,\ \text{Blackman }\tfrac{12\pi}N
All-pass :: H(z)=\frac{z^{-1}-a^*}{1-az^{-1}},\ |H|=1
Minimum phase :: \text{poles and zeros inside }|z|=1`,
bands: R`Fermi function :: f(E)=\frac1{1+e^{(E-E_F)/kT}}
At the Fermi level :: f(E_F)=\tfrac12
Boltzmann approximation :: f(E)\approx e^{-(E-E_F)/kT},\ E-E_F>3kT
Electron density :: n=N_Ce^{-(E_C-E_F)/kT}
Hole density :: p=N_Ve^{-(E_F-E_V)/kT}
From the intrinsic level :: n=n_ie^{(E_F-E_i)/kT},\ p=n_ie^{(E_i-E_F)/kT}
Effective density of states :: N_C=2\left(\frac{2\pi m_n^*kT}{h^2}\right)^{3/2}
Intrinsic density, exact :: n_i=\sqrt{N_CN_V}\,e^{-E_g/2kT}
Intrinsic level :: E_i=\frac{E_C+E_V}2+\frac{kT}2\ln\frac{N_V}{N_C}
Charge neutrality :: n+N_A^-=p+N_D^+
n-type with both dopants :: n=\frac{N_D-N_A}2+\sqrt{\left(\frac{N_D-N_A}2\right)^2+n_i^2}
n-type, usual case :: n\approx N_D,\ p\approx\frac{n_i^2}{N_D}
p-type, usual case :: p\approx N_A,\ n\approx\frac{n_i^2}{N_A}
Fermi level, p-type :: E_i-E_F=kT\ln\frac{N_A}{n_i}
From the conduction band :: E_C-E_F=kT\ln\frac{N_C}{N_D}
Change of doping :: \Delta E_F=kT\ln\frac{N_{2}}{N_{1}}
Band gap with temperature :: E_g(T)=E_g(0)-\frac{\alpha T^2}{T+\beta}
Values at 300 K :: E_g:\ \text{Si }1.12,\ \text{Ge }0.66,\ \text{GaAs }1.42\ \text{eV}
Intrinsic density at 300 K :: \text{Si }1.5\times10^{10},\ \text{Ge }2.4\times10^{13}\ \text{cm}^{-3}
Effective mass :: m^*=\frac{\hbar^2}{d^2E/dk^2}
Thermal energy :: kT=0.0259\ \text{eV at 300 K},\ k=8.62\times10^{-5}\ \text{eV/K}
Atoms per cubic cell :: \text{SC }1,\ \text{BCC }2,\ \text{FCC }4,\ \text{diamond }8`,
transport: R`Drift velocity :: v_d=\mu E
Mobility :: \mu=\frac{q\tau_c}{m^*}
Resistivity :: \rho=\frac1\sigma
Drift current :: J=\sigma E=q(n\mu_n+p\mu_p)E
Hole current :: J_p=qp\mu_pE-qD_p\frac{dp}{dx}
Intrinsic conductivity :: \sigma_i=qn_i(\mu_n+\mu_p)
Minimum conductivity :: \sigma_{min}=2qn_i\sqrt{\mu_n\mu_p}\ \text{at}\ n=n_i\sqrt{\mu_p/\mu_n}
Resistance of a bar :: R=\frac{\rho L}{A}
Sheet resistance :: R_s=\frac\rho t,\ R=R_s\frac LW
Mobility with temperature :: \mu_L\propto T^{-3/2},\ \mu_I\propto T^{3/2}
Matthiessen's rule :: \frac1\mu=\frac1{\mu_L}+\frac1{\mu_I}
Built-in field from a gradient :: E=-\frac{kT}q\frac1n\frac{dn}{dx}
Hall voltage :: V_H=\frac{BI}{qnt}
Hall coefficient :: R_H=\frac1{qp}\ \text{or}\ -\frac1{qn}
Mobility from Hall effect :: \mu=\sigma|R_H|
Excess carriers under light :: \Delta n=\Delta p=G\tau
Recombination rate :: U=\frac{\Delta p}{\tau_p}
Decay after light off :: \Delta p(t)=\Delta p(0)e^{-t/\tau_p}
Steady diffusion :: \Delta p(x)=\Delta p(0)e^{-x/L_p}
Diffusion equation :: \frac{\partial\Delta p}{\partial t}=D_p\frac{\partial^2\Delta p}{\partial x^2}-\frac{\Delta p}{\tau_p}
Quasi-Fermi levels :: np=n_i^2e^{(F_n-F_p)/kT}
Poisson's equation :: \frac{dE}{dx}=\frac q\varepsilon(p-n+N_D-N_A)
Dielectric relaxation time :: \tau_d=\frac\varepsilon\sigma
Photoconductivity :: \Delta\sigma=q(\mu_n+\mu_p)\Delta n`,
pn: R`Charge balance :: N_Ax_p=N_Dx_n
Depletion on each side :: x_n=\frac{WN_A}{N_A+N_D},\ x_p=\frac{WN_D}{N_A+N_D}
Peak field :: E_{max}=\frac{qN_Dx_n}\varepsilon=\frac{2(V_{bi}-V)}W
One-sided junction :: W\approx\sqrt{\frac{2\varepsilon(V_{bi}-V)}{qN_B}}
Law of the junction :: p_n(0)=p_{n0}e^{V/V_T}
Saturation current :: I_s=qA\left(\frac{D_p}{L_pN_D}+\frac{D_n}{L_nN_A}\right)n_i^2
Current ratio :: \frac{I_p}{I_n}=\frac{\sigma_pL_n}{\sigma_nL_p}
Saturation current with temperature :: I_s(T_2)=I_s(T_1)\,2^{(T_2-T_1)/10}
Forward voltage with temperature :: \frac{dV}{dT}\approx-2\ \text{to}-2.5\ \text{mV/}^\circ\text{C}
Voltage for a current ratio :: V_2-V_1=\eta V_T\ln\frac{I_2}{I_1}
Decade rule :: 60\ \text{mV per decade at 300 K}\ (\eta=1)
Capacitance with bias :: C_j=\frac{C_{j0}}{(1-V/V_{bi})^m},\ m=\tfrac12\ \text{abrupt},\ \tfrac13\ \text{graded}
C–V plot :: \frac1{C_j^2}=\frac{2(V_{bi}-V)}{q\varepsilon N_BA^2}
Diffusion capacitance :: C_d=\frac{\tau I}{\eta V_T}
Avalanche breakdown :: V_{BR}=\frac{\varepsilon E_{crit}^2}{2qN_B}
Avalanche multiplication :: M=\frac1{1-(V_R/V_{BR})^n}
Zener and avalanche :: \text{Zener}<5\ \text{V, negative tempco;}\ \text{avalanche}>6\ \text{V, positive}
Zener regulator :: I_s=\frac{V_i-V_Z}{R_s}=I_Z+I_L
Series resistor range :: R_{max}=\frac{V_{i,min}-V_Z}{I_{Z,min}+I_{L,max}},\ R_{min}=\frac{V_{i,max}-V_Z}{I_{Z,max}+I_{L,min}}
Zener power :: P_Z=V_ZI_Z
Storage time :: t_s=\tau\ln\left(1+\frac{I_F}{I_R}\right)
Schottky barrier :: \phi_{Bn}=\phi_m-\chi`,
bjt: R`Current sum :: I_E=I_B+I_C
Common-base gain :: \alpha=\frac{I_C}{I_E}=\frac\beta{1+\beta}
With leakage :: I_C=\beta I_B+(1+\beta)I_{CBO}
Emitter injection efficiency :: \gamma=\frac{I_{En}}{I_{En}+I_{Ep}}\approx\frac1{1+\frac{N_BW_BD_E}{N_EL_ED_B}}
Base transport factor :: \alpha_T=\frac1{\cosh(W/L_n)}\approx1-\frac{W^2}{2L_n^2}
Overall :: \alpha=\gamma\alpha_TM
Base transit time :: \tau_B=\frac{W^2}{2D_n}
Gain from lifetimes :: \beta=\frac{\tau_n}{\tau_B}
Collector current, geometry :: I_C=\frac{qAD_nn_i^2}{N_BW}e^{V_{BE}/V_T}
Early effect in full :: I_C=I_Se^{V_{BE}/V_T}\left(1+\frac{V_{CE}}{V_A}\right)
Active region :: \text{BE forward, BC reverse}
Saturation test :: I_B>\frac{I_{C,sat}}\beta,\ V_{CE}\approx0.2\ \text{V}
Saturation current of the circuit :: I_{C,sat}=\frac{V_{CC}-V_{CE,sat}}{R_C}
Forced beta :: \beta_{forced}=\frac{I_{C,sat}}{I_B}
Transconductance :: g_m=\frac{I_C}{V_T}
Input resistances :: r_\pi=\frac\beta{g_m},\ r_e=\frac{V_T}{I_E}
Breakdown :: BV_{CEO}=\frac{BV_{CBO}}{\sqrt[n]\beta}
Beta cut-off :: f_\beta=\frac{f_T}\beta
Ebers–Moll reciprocity :: \alpha_FI_{ES}=\alpha_RI_{CS}
Power dissipated :: P_D\approx V_{CE}I_C
Doping order :: N_E\gg N_B>N_C`,
moscap: R`Flat-band voltage :: V_{FB}=\phi_{ms}-\frac{Q_{ox}}{C_{ox}}
Gate voltage split :: V_G=V_{FB}+\psi_s+V_{ox}
Oxide voltage :: V_{ox}=-\frac{Q_s}{C_{ox}}
Depletion width :: W=\sqrt{\frac{2\varepsilon_s\psi_s}{qN_A}}
Maximum depletion width :: W_m=\sqrt{\frac{4\varepsilon_s\phi_F}{qN_A}}
Depletion charge :: Q_B=-qN_AW=-\sqrt{2\varepsilon_sqN_A\psi_s}
Inversion charge :: Q_n=-C_{ox}(V_G-V_T)
Surface conditions (p-type) :: \psi_s<0\ \text{accumulation},\ 0<\psi_s<2\phi_F\ \text{depletion},\ \ge2\phi_F\ \text{inversion}
Mid-gap at the surface :: \psi_s=\phi_F
Series capacitance :: \frac1C=\frac1{C_{ox}}+\frac1{C_s}
Depletion capacitance :: C_s=\frac{\varepsilon_s}W
Minimum capacitance :: C_{min}=\frac{C_{ox}C_{s,min}}{C_{ox}+C_{s,min}},\ C_{s,min}=\frac{\varepsilon_s}{W_m}
Low and high frequency in inversion :: C_{LF}\to C_{ox},\quad C_{HF}\to C_{min}
Oxide thickness from C–V :: t_{ox}=\frac{\varepsilon_{ox}A}{C_{max}}
Permittivities :: \varepsilon_{ox}=3.9\varepsilon_0,\ \varepsilon_{Si}=11.7\varepsilon_0,\ \varepsilon_0=8.854\times10^{-14}\ \text{F/cm}
Field ratio at the interface :: \varepsilon_{ox}E_{ox}=\varepsilon_sE_s\Rightarrow E_{ox}\approx3E_s
Equivalent oxide thickness :: EOT=t_{hk}\frac{3.9}{\varepsilon_{hk}}
Shift from oxide charge :: \Delta V_{FB}=-\frac{Q_{ox}}{C_{ox}}`,
mosfet: R`Overdrive :: V_{OV}=V_{GS}-V_{TH}
Region test (NMOS) :: V_{DS}<V_{OV}:\text{triode},\ V_{DS}\ge V_{OV}:\text{saturation}
Region test (PMOS) :: V_{SD}\ge V_{SG}-|V_{TP}|:\text{saturation}
Process and device parameter :: k'=\mu C_{ox},\quad k=\mu C_{ox}\frac WL
On-resistance :: r_{on}=\frac1{\mu C_{ox}\frac WL(V_{GS}-V_{TH})}
Transconductance, other form :: g_m=\mu C_{ox}\frac WLV_{OV}
Transconductance in triode :: g_m=\mu C_{ox}\frac WLV_{DS}
Output resistance :: r_o=\frac1{\lambda I_D}=\frac{V_A}{I_D}
Intrinsic gain :: g_mr_o=\frac2{\lambda V_{OV}}
Body effect :: V_{TH}=V_{T0}+\gamma\left(\sqrt{2\phi_F+V_{SB}}-\sqrt{2\phi_F}\right)
Body coefficient :: \gamma=\frac{\sqrt{2q\varepsilon_sN_A}}{C_{ox}}
Body transconductance :: g_{mb}=\frac{\gamma\,g_m}{2\sqrt{2\phi_F+V_{SB}}}
Subthreshold current :: I_D=I_0e^{(V_{GS}-V_{TH})/nV_T}
Subthreshold swing :: S=2.3\,nV_T,\ n=1+\frac{C_{dep}}{C_{ox}},\ \text{minimum }60\ \text{mV/dec}
Diode-connected device :: V_{GS}=V_{DS}:\text{always saturation},\ R=\frac1{g_m}
Gate capacitance, triode :: C_{gs}=C_{gd}=\tfrac12WLC_{ox}
Gate capacitance, saturation :: C_{gs}=\tfrac23WLC_{ox},\ C_{gd}\approx0
Unity-gain frequency :: f_T=\frac{g_m}{2\pi C_{gs}}\approx\frac{3\mu V_{OV}}{4\pi L^2}
Transit time (saturation) :: \tau=\frac{4L^2}{3\mu V_{OV}}
Velocity saturation :: I_D=WC_{ox}V_{OV}v_{sat}
Series and parallel devices :: \text{series: }L_1+L_2,\quad\text{parallel: }W_1+W_2
Scaling: capacitance and current :: C\to\frac1S,\ I\to\frac1S
Scaling: delay and density :: t_d\to\frac1S,\ \text{density}\to S^2,\ \text{power density constant}
Constant-voltage scaling :: I\to S,\ P\to S,\ t_d\to\frac1{S^2},\ \text{power density}\to S^3
Square-law plot :: \sqrt{I_D}=\sqrt{\tfrac k2}\,(V_{GS}-V_{TH})`,
opto: R`Photon energy :: E=h\nu=\frac{hc}\lambda
Absorption :: I(x)=I_0e^{-\alpha x}
Cut-off wavelength :: \lambda_c=\frac{1.24}{E_g(\text{eV})}\ \mu\text{m}
Photocurrent :: I_{ph}=\mathcal RP_{in}
Quantum efficiency :: \eta=\frac{I_{ph}/q}{P_{in}/h\nu}
Photogenerated current :: I_L=qAG(L_n+W+L_p)
Photodiode current :: I=I_s(e^{V/V_T}-1)-I_{ph}
Avalanche photodiode :: I=M\mathcal RP_{in}
Transit-time bandwidth :: f_{3dB}\approx\frac{0.45\,v_s}W
RC bandwidth :: f=\frac1{2\pi R_LC_j}
Solar cell short circuit :: I_{sc}=I_L
Solar cell power :: P=VI,\quad P_m=V_mI_m
Solar efficiency :: \eta=\frac{V_{oc}I_{sc}FF}{P_{in}}
Best load :: R_L=\frac{V_m}{I_m}
Open-circuit voltage with light :: \Delta V_{oc}=V_T\ln\frac{I_{L2}}{I_{L1}}
LED internal efficiency :: \eta_i=\frac{\tau_{nr}}{\tau_r+\tau_{nr}}=\frac{1/\tau_r}{1/\tau_r+1/\tau_{nr}}
LED power :: P=\eta\frac{I}{q}h\nu
LED line width :: \Delta E\approx1.8\,kT,\ \Delta\lambda\approx\frac{1.8\,kT\lambda^2}{hc}
Critical angle, LED surface :: \theta_c=\sin^{-1}\frac{n_2}{n_1}
Laser threshold gain :: g_{th}=\alpha+\frac1{2L}\ln\frac1{R_1R_2}
Laser mode spacing :: \Delta\lambda=\frac{\lambda^2}{2nL}
Population inversion (Bernard–Duraffourg) :: F_n-F_p>E_g`,
diodeckt: R`Diode models :: \text{ideal }0,\quad\text{Si }0.7\ \text{V},\quad0.7+I r_d
Half-wave rms :: V_{rms}=\frac{V_m}2
Full-wave rms :: V_{rms}=\frac{V_m}{\sqrt2}
Ripple factor :: r=\sqrt{\left(\frac{V_{rms}}{V_{dc}}\right)^2-1}
Ripple values :: \text{half-wave }1.21,\quad\text{full-wave }0.482
Rectifier efficiency :: \text{half-wave }40.6\%,\quad\text{full-wave }81.2\%
Form factor :: \frac{V_{rms}}{V_{dc}}:\ 1.57\ \text{(half)},\ 1.11\ \text{(full)}
Ripple frequency :: \text{half }f,\quad\text{full }2f
Ripple, half-wave with C :: V_r=\frac{I_{dc}}{fC}=\frac{V_m}{fRC}
Ripple, full-wave with C :: V_r=\frac{I_{dc}}{2fC}
DC output with C :: V_{dc}=V_m-\frac{V_r}2
Conduction angle :: \theta_c\approx\sqrt{\frac{2V_r}{V_m}}
Regulation :: \%=\frac{V_{NL}-V_{FL}}{V_{FL}}\times100
Transformer utilisation :: \text{half }0.287,\ \text{centre-tap }0.693,\ \text{bridge }0.812
PIV, half-wave :: V_m\ \text{(resistive)},\ 2V_m\ \text{(with C)}
Positive clamper (ideal) :: v_o=v_i+V_m
Negative clamper (ideal) :: v_o=v_i-V_m
Voltage doubler :: V_o=2V_m
Zener regulator output :: V_o=V_Z\ \text{if}\ \frac{V_iR_L}{R_s+R_L}>V_Z
Load line :: V_{DD}=V_D+I_DR
Small-signal diode :: r_d=\frac{\eta V_T}{I_D}
Peak detector :: \frac1{f_c}\ll RC\ll\frac1{f_m}`,
amp: R`Fixed bias :: I_B=\frac{V_{CC}-V_{BE}}{R_B}
Voltage-divider bias :: V_{th}=\frac{V_{CC}R_2}{R_1+R_2},\ R_{th}=R_1\parallel R_2
Emitter-bias base current :: I_B=\frac{V_{th}-V_{BE}}{R_{th}+(\beta+1)R_E}
Collector-feedback bias :: I_B=\frac{V_{CC}-V_{BE}}{R_B+(\beta+1)R_C}
Stability factor :: S=\frac{\partial I_C}{\partial I_{CO}}=\frac{1+\beta}{1-\beta\frac{\partial I_B}{\partial I_C}}
Stability, emitter bias :: S=\frac{(1+\beta)(R_{th}+R_E)}{R_{th}+(1+\beta)R_E}
Load line :: V_{CE}=V_{CC}-I_C(R_C+R_E)
Largest swing :: V_{CEQ}\approx\frac{V_{CC}}2\ \text{(DC load line)}
T-model resistance :: r_e=\frac\alpha{g_m}\approx\frac1{g_m}
CE input and output resistance :: R_{in}=R_B\parallel r_\pi,\ R_{out}=R_C\parallel r_o
CE with emitter resistor :: A_v=\frac{-\beta R_C}{r_\pi+(\beta+1)R_E}\approx-\frac{R_C}{r_e+R_E}
Input resistance with emitter resistor :: R_{in}=r_\pi+(\beta+1)R_E
Output resistance with degeneration :: R_{out}\approx r_o[1+g_m(R_E\parallel r_\pi)]
MOS output resistance with source R :: R_{out}=r_o+R_S+g_mr_oR_S
Common base :: A_v=g_mR_C,\ R_{in}=r_e,\ A_i\approx\alpha
Common gate :: A_v=g_mR_D,\ R_{in}=\frac1{g_m}
Emitter follower :: A_v=\frac{(\beta+1)R_E}{r_\pi+(\beta+1)R_E},\ R_{out}=R_E\parallel\frac{r_\pi+R_s}{\beta+1}
Source follower :: A_v=\frac{g_mR_S}{1+g_mR_S}
Gain with source resistance :: A_{vs}=A_v\frac{R_{in}}{R_{in}+R_s}
Cascade gain :: A=A_1A_2A_3,\quad A_{dB}=\sum A_{k,dB}
Darlington pair :: \beta\approx\beta_1\beta_2,\ V_{BE}=1.4\ \text{V}
Cascode output resistance :: R_{out}\approx g_{m2}r_{o2}r_{o1}
MOS bias :: V_{GS}=V_G-I_DR_S,\ I_D=\tfrac12k(V_{GS}-V_{TH})^2
CMOS amplifier :: A_v=-(g_{mn}+g_{mp})(r_{on}\parallel r_{op})
Active load :: A_v=-g_{m1}(r_{o1}\parallel r_{o2})
Diode-connected load :: A_v=-\sqrt{\frac{(W/L)_1}{(W/L)_2}}
Small-signal limit :: v_{be}\ll V_T,\quad v_{gs}\ll2V_{OV}
Class A, B, AB, C efficiency :: 25\%\,(50\%\text{ transformer}),\ 78.5\%,\ \text{between},\ >78.5\%`,
freqresp: R`Decibels :: A_{dB}=20\log_{10}|A_v|=10\log_{10}A_p
Half-power point :: |A|=\frac{A_m}{\sqrt2}\ (-3\ \text{dB})
Bandwidth :: BW=f_H-f_L
Low-frequency cut-off, input C :: f_L=\frac1{2\pi(R_s+R_{in})C_1}
Low-frequency cut-off, output C :: f_L=\frac1{2\pi(R_C+R_L)C_2}
Low-frequency cut-off, bypass C :: f_L=\frac1{2\pi R_eC_E},\ R_e=R_E\parallel\left(r_e+\frac{R_B'}{\beta+1}\right)
Miller output capacitance :: C_{out}=C\left(1-\frac1{A_v}\right)
Miller resistance :: R_{in}=\frac R{1-A_v}
Input pole, common emitter :: f_{Hi}=\frac1{2\pi(R_s'\parallel r_\pi)[C_\pi+C_\mu(1+g_mR_L')]}
Output pole :: f_{Ho}=\frac1{2\pi R_L'(C_\mu+C_L)}
Open-circuit time constants :: \omega_H\approx\frac1{\sum R_{io}C_i}
Short-circuit time constants :: \omega_L\approx\sum\frac1{R_{is}C_i}
n equal stages, upper :: f_{H,n}=f_H\sqrt{2^{1/n}-1}
n equal stages, lower :: f_{L,n}=\frac{f_L}{\sqrt{2^{1/n}-1}}
Unequal poles :: \frac1{f_H^2}\approx\frac1{f_1^2}+\frac1{f_2^2}+\cdots
BJT transition frequency :: f_T=\frac{g_m}{2\pi(C_\pi+C_\mu)}
Beta cut-off :: f_\beta=\frac{f_T}\beta=\frac1{2\pi r_\pi(C_\pi+C_\mu)}
Rise time and bandwidth :: t_r=\frac{0.35}{BW}
Tilt and lower cut-off :: \%P=\frac{\pi f_L}f\times100
Single-pole response :: A(f)=\frac{A_0}{1+jf/f_H}
Zero from the gate–drain capacitor :: \omega_z=\frac{g_m}{C_{gd}}\ \text{(right half plane)}
Gain in negative feedback :: BW_f=BW(1+A\beta)`,
diffpair: R`Differential and common inputs :: v_d=v_1-v_2,\ v_{cm}=\frac{v_1+v_2}2
Output :: v_o=A_dv_d+A_{cm}v_{cm}
CMRR error form :: v_o=A_dv_d\left(1+\frac1{CMRR}\frac{v_{cm}}{v_d}\right)
BJT pair, large signal :: I_{C1,2}=\frac{\alpha I_{EE}}{1+e^{\mp v_d/V_T}}
BJT pair, gain :: A_d=g_mR_C,\ g_m=\frac{I_{EE}}{2V_T}
BJT pair, linear range :: |v_d|<2V_T,\ \text{full switching}\approx4V_T
BJT pair, input resistance :: R_{id}=2r_\pi
With emitter resistors :: R_{id}=2(\beta+1)(r_e+R_E)
Single-ended gain :: A_d=\tfrac12g_mR_D
MOS pair, difference current :: \Delta I_D=\tfrac12kv_d\sqrt{\frac{4I_{SS}}k-v_d^2}
MOS pair, full switching :: v_d=\sqrt2\,V_{OV}
MOS pair with mirror load :: A_d=g_m(r_{on}\parallel r_{op})
CMRR, single-ended :: CMRR=g_mR_{SS}
Common-mode gain, BJT :: A_{cm}=-\frac{R_C}{2R_{EE}}
BJT mirror :: I_o=\frac{I_{ref}}{1+2/\beta}
BJT mirror with helper :: I_o=\frac{I_{ref}}{1+\frac2{\beta(\beta+1)}}
Wilson mirror :: I_o\approx\frac{I_{ref}}{1+2/\beta^2},\ R_o\approx\frac{\beta r_o}2
Widlar mirror :: V_T\ln\frac{I_{ref}}{I_o}=I_oR_E
Reference current :: I_{ref}=\frac{V_{CC}-V_{BE}}R
Mirror error from λ :: \frac{I_o}{I_{ref}}=\frac{(W/L)_2}{(W/L)_1}\cdot\frac{1+\lambda V_{DS2}}{1+\lambda V_{DS1}}
Mirror output resistance :: R_o=r_o
Smallest mirror output voltage :: V_{o,min}=V_{OV},\ \text{cascode }2V_{OV}+V_{TH}
Input common-mode, highest :: V_{cm,max}=V_{DD}-\tfrac{I_{SS}}2R_D+V_{TH}
Input common-mode, lowest :: V_{cm,min}=V_{SS}+V_{OV,tail}+V_{GS}
Input offset voltage (R mismatch) :: V_{os}=V_T\frac{\Delta R_C}{R_C}\ \text{(BJT)},\ \frac{V_{OV}}2\frac{\Delta R_D}{R_D}\ \text{(MOS)}`,
opamp: R`Golden rules :: v_+=v_-,\quad i_+=i_-=0
Open loop :: v_o=A_{OL}(v_+-v_-)
Voltage follower :: A=1
Summing amplifier :: v_o=-R_f\left(\frac{v_1}{R_1}+\frac{v_2}{R_2}+\cdots\right)
Difference amplifier :: v_o=\frac{R_2}{R_1}(v_2-v_1)
Instrumentation amplifier :: A=\left(1+\frac{2R}{R_G}\right)\frac{R_3}{R_2}
Differentiator :: v_o=-RC\frac{dv_i}{dt}
Finite gain, non-inverting :: A_f=\frac{A}{1+A\beta},\ \beta=\frac{R_1}{R_1+R_f}
Finite gain, inverting :: A_f=\frac{-R_f/R_1}{1+\frac{1+R_f/R_1}A}
Log amplifier :: v_o=-V_T\ln\frac{v_i}{I_sR}
Antilog amplifier :: v_o=-I_sRe^{v_i/V_T}
Current to voltage :: v_o=-i_{in}R_f
Voltage to current :: i_L=\frac{v_i}R
Negative resistance converter :: R_{in}=-R\frac{R_1}{R_2}
Gyrator (simulated inductor) :: L=R_1R_2C
Slew rate :: SR=\left.\frac{dv_o}{dt}\right|_{max}
Full-power bandwidth :: f_{max}=\frac{SR}{2\pi V_m}
Offset at the output :: V_o=V_{os}\left(1+\frac{R_f}{R_1}\right)
Bias current effect and cure :: V_o=I_BR_f,\quad R_{comp}=R_1\parallel R_f
Offset current :: I_{os}=|I_{B1}-I_{B2}|,\ I_B=\frac{I_{B1}+I_{B2}}2
First-order low-pass :: H=\frac{K}{1+s/\omega_c},\ \omega_c=\frac1{RC}
First-order high-pass :: H=\frac{Ks}{s+\omega_c}
Second-order high-pass :: H=\frac{Ks^2}{s^2+\frac{\omega_0}Qs+\omega_0^2}
Second-order band-pass :: H=\frac{K\frac{\omega_0}Qs}{s^2+\frac{\omega_0}Qs+\omega_0^2}
Notch filter :: H=\frac{K(s^2+\omega_0^2)}{s^2+\frac{\omega_0}Qs+\omega_0^2}
All-pass filter :: H=\frac{1-sRC}{1+sRC},\ \phi=-2\tan^{-1}\omega RC
Sallen–Key, equal R and C :: \omega_0=\frac1{RC},\ Q=\frac1{3-K}
Sallen–Key, general :: \omega_0=\frac1{\sqrt{R_1R_2C_1C_2}}
Butterworth, second order :: Q=0.707,\ K=1.586
Filter roll-off :: -20n\ \text{dB/decade}
Feedback effects :: A_f=\frac A{1+A\beta},\ R_{if}=R_i(1+A\beta),\ R_{of}=\frac{R_o}{1+A\beta}\ \text{(series–shunt)}
Gain sensitivity :: \frac{dA_f}{A_f}=\frac1{1+A\beta}\frac{dA}A`,
osc: R`Colpitts :: f=\frac1{2\pi\sqrt{LC_{eq}}},\ C_{eq}=\frac{C_1C_2}{C_1+C_2}
Colpitts, start condition :: A\ge\frac{C_2}{C_1}
Hartley :: f=\frac1{2\pi\sqrt{(L_1+L_2+2M)C}}
Hartley, start condition :: A\ge\frac{L_1}{L_2}
Clapp :: \frac1{C_{eq}}=\frac1{C_1}+\frac1{C_2}+\frac1{C_3}
Wien bridge, unequal parts :: f=\frac1{2\pi\sqrt{R_1R_2C_1C_2}},\ A=1+\frac{R_1}{R_2}+\frac{C_2}{C_1}
Wien bridge gain resistors :: R_f=2R_1
Crystal, series and parallel :: f_s=\frac1{2\pi\sqrt{LC}},\ f_p=f_s\sqrt{1+\frac C{C_M}}
Ring oscillator, n odd stages :: f=\frac1{2nt_p}
Quadrature oscillator :: f=\frac1{2\pi RC}
Schmitt, inverting thresholds :: V_{UT}=\beta V_{sat},\ V_{LT}=-\beta V_{sat},\ \beta=\frac{R_1}{R_1+R_2}
Schmitt, non-inverting thresholds :: V_T=\pm\frac{R_1}{R_2}V_{sat}
Schmitt with a reference (inverting) :: V_{UT,LT}=\frac{R_2V_{ref}\pm R_1V_{sat}}{R_1+R_2}
Astable op-amp :: T=2RC\ln\frac{1+\beta}{1-\beta}
Astable op-amp, equal divider :: \beta=\tfrac12:\ T=2.2RC
Triangle generator :: f=\frac{R_2}{4R_1RC}
555 monostable :: T=1.1RC
555 astable, times :: t_H=0.693(R_A+R_B)C,\ t_L=0.693R_BC
555 astable, frequency :: f=\frac{1.44}{(R_A+2R_B)C}
555 duty cycle :: D=\frac{R_A+R_B}{R_A+2R_B}
555 thresholds :: \tfrac13V_{CC},\ \tfrac23V_{CC}
BJT astable :: T=0.69(R_1C_1+R_2C_2)
Comparator output :: v_o=+V_{sat}\ (v_+>v_-),\ -V_{sat}\ (v_+<v_-)`,
compensation: R`Loop gain :: L(s)=A(s)\beta(s)
Gain margin :: GM=-20\log_{10}|L(j\omega_{pc})|
Two-pole phase margin :: PM=180^\circ-\tan^{-1}\frac{\omega_u}{\omega_{p1}}-\tan^{-1}\frac{\omega_u}{\omega_{p2}}
Dominant first pole :: PM\approx90^\circ-\tan^{-1}\frac{\omega_u}{\omega_{p2}}
PM for a second pole position :: \omega_{p2}=\omega_u:45^\circ,\ 1.73\omega_u:60^\circ,\ 2.2\omega_u:65^\circ
Unity-gain product :: \omega_u=A_0\omega_{p1}
Two-stage DC gain :: A_0=g_{m1}(r_{o2}\parallel r_{o4})\,g_{m2}(r_{o6}\parallel r_{o7})
Second pole after compensation :: \omega_{p2}\approx\frac{g_{m2}}{C_L}
Pole splitting :: \omega_{p1}\downarrow,\ \omega_{p2}\uparrow\ \text{as }C_c\uparrow
Zero with a nulling resistor :: \omega_z=\frac1{C_c\left(\frac1{g_{m2}}-R_z\right)}
Remove the zero :: R_z=\frac1{g_{m2}}
Phase margin with the RHP zero :: PM=90^\circ-\tan^{-1}\frac{\omega_u}{\omega_{p2}}-\tan^{-1}\frac{\omega_u}{\omega_z}
Miller capacitance seen at stage 1 :: C_{eq}=C_c(1+A_2)
Slew rate and unity gain :: SR=\omega_uV_{OV1}
Load-compensated (single stage) :: \omega_u=\frac{g_m}{C_L}
Closed-loop bandwidth :: \omega_{3dB}\approx\beta\omega_u
Settling, single pole :: t_s=\frac{\ln(1/\epsilon)}{\beta\omega_u}
Phase margin and peaking :: |A_{cl}|_{\omega_u}=\frac{1/\beta}{2\sin(PM/2)}
Worst case for stability :: \beta=1`,
numbers: R`Unsigned range :: 0\ \text{to}\ 2^n-1
Sign–magnitude range :: \pm(2^{n-1}-1)
One's complement range :: \pm(2^{n-1}-1),\ \text{two zeros}
Two's complement by bits :: N=-b_{n-1}2^{n-1}+\sum_{i=0}^{n-2}b_i2^i
Take two's complement :: \bar N+1=2^n-N
Radix complements :: r\text{'s: }r^n-N,\quad(r-1)\text{'s: }r^n-1-N
Value in base r :: \sum d_ir^i
Bits for a decimal number :: n=\lceil\log_2(N+1)\rceil
Digits in another base :: m\log_{10}r_1=k\log_{10}r_2
Overflow by signs :: (+)+(+)=(-)\ \text{or}\ (-)+(-)=(+)
Sign extension :: \text{copy the sign bit to the left}
Shift left and right :: \times2^k,\quad\div2^k
Fixed-point resolution :: 2^{-f}\ \text{for }f\text{ fraction bits}
IEEE 754 fields, single :: 1+8+23,\ \text{bias }127
IEEE 754 fields, double :: 1+11+52,\ \text{bias }1023
Bias in general :: 2^{k-1}-1
Zero and denormal :: E=0:\ (-1)^S\,0.F\times2^{-126}
Infinity and NaN :: E=255,\ F=0:\pm\infty;\ F\ne0:\text{NaN}
Largest single :: (2-2^{-23})\times2^{127}\approx3.4\times10^{38}
Smallest normal single :: 2^{-126}\approx1.18\times10^{-38}
Machine epsilon, single :: 2^{-23}
BCD addition correction :: \text{sum}>9\ \text{or carry}:\ +0110
Excess-3 :: \text{BCD}+0011\ \text{(self-complementing)}
Binary to Gray :: g_{n-1}=b_{n-1},\ g_i=b_{i+1}\oplus b_i
Gray to binary :: b_i=b_{i+1}\oplus g_i`,
kmap: R`Identity and null :: A+0=A,\ A\cdot1=A,\ A+1=1,\ A\cdot0=0
Idempotent and complement :: A+A=A,\ A+\bar A=1,\ A\bar A=0
Involution :: \overline{\overline A}=A
De Morgan, OR :: \overline{A+B}=\bar A\,\bar B
Distributive :: A+BC=(A+B)(A+C)
Absorption, simple :: A+AB=A,\quad A(A+B)=A
Combining :: AB+A\bar B=A
Consensus, dual :: (A+B)(\bar A+C)(B+C)=(A+B)(\bar A+C)
Transposition :: (A+B)(\bar A+C)=AC+\bar AB
XOR :: A\oplus B=A\bar B+\bar AB
XNOR :: A\odot B=AB+\bar A\bar B
XOR facts :: A\oplus0=A,\ A\oplus1=\bar A,\ A\oplus A=0
XOR of many inputs :: 1\ \text{if the number of 1s is odd}
Shannon expansion :: F=AF|_{A=1}+\bar AF|_{A=0}
Minterm and maxterm :: M_i=\overline{m_i}
SOP and POS :: F=\sum m=\prod M\ \text{(remaining numbers)}
Complement :: \bar F=\sum m\ \text{(remaining numbers)}
Dual :: F^D(A,B)=\overline{F(\bar A,\bar B)}
Self-dual functions :: 2^{2^{n-1}}
Neutral functions :: {}^{2^n}C_{2^{n-1}}
Group of 2ᵏ cells removes :: k\ \text{variables}
Adjacent cells per cell :: n
Essential prime implicant :: \text{covers a 1 that no other prime implicant covers}
Literals in a group :: n-k
Gates from NAND only :: \text{NOT }1,\ \text{AND }2,\ \text{OR }3,\ \text{XOR }4,\ \text{XNOR }5
Gates from NOR only :: \text{NOT }1,\ \text{OR }2,\ \text{AND }3,\ \text{XNOR }4,\ \text{XOR }5`,
cmos: R`Inverter threshold :: V_M=\frac{V_{DD}-|V_{TP}|+rV_{TN}}{1+r},\ r=\sqrt{\frac{k_n}{k_p}}
Symmetric inverter :: \frac{(W/L)_p}{(W/L)_n}=\frac{\mu_n}{\mu_p},\ V_M=\frac{V_{DD}}2
Noise margins, symmetric :: NM=\tfrac18(3V_{DD}+2V_T)
Inverter input levels, symmetric :: V_{IL}=\tfrac18(3V_{DD}+2V_T),\ V_{IH}=\tfrac18(5V_{DD}-2V_T)
Regions at the threshold :: \text{both devices saturated}
Static output levels :: V_{OH}=V_{DD},\ V_{OL}=0
Propagation delay :: t_p=\frac{t_{pHL}+t_{pLH}}2
RC delay :: t_p=0.69R_{eq}C_L
Delay, simple estimate :: t_{pHL}\approx\frac{C_LV_{DD}}{k_n(V_{DD}-V_{TN})^2}
Elmore delay :: \tau=\sum_iC_iR_{\text{shared},i}
Energy per switch :: E=C_LV_{DD}^2\ \text{per cycle}
Power–delay product :: PDP=P_{avg}t_p
Leakage power :: P_{leak}=I_{leak}V_{DD}
Short-circuit power :: P_{sc}=\frac k{12}(V_{DD}-2V_T)^3\frac{\tau}T
Total power :: P=P_{dyn}+P_{sc}+P_{leak}
Activity factor :: \alpha_{0\to1}=P_0P_1
NAND sizing (n inputs) :: \text{NMOS width}\times n,\ \text{PMOS width same}
NOR sizing (n inputs) :: \text{PMOS width}\times n,\ \text{NMOS width same}
Logical effort :: g_{inv}=1,\ g_{NAND}=\frac{n+2}3,\ g_{NOR}=\frac{2n+1}3
Stage delay :: d=gh+p
Best stage effort :: \hat f=(GBH)^{1/N}\approx4
Pass transistor, NMOS :: V_{out,max}=V_{DD}-V_{TN}
Pass transistor, PMOS :: V_{out,min}=|V_{TP}|
Transmission gate MUX :: 4\ \text{transistors}+\text{inverter}
Pseudo-NMOS transistors :: n+1
Dynamic logic transistors :: n+2
Fan-out :: \min\left(\frac{I_{OH}}{I_{IH}},\frac{I_{OL}}{I_{IL}}\right)
AOI example :: Y=\overline{AB+C}`,
comb: R`Half adder :: S=A\oplus B,\ C=AB
Half subtractor :: D=A\oplus B,\ B_o=\bar AB
Full subtractor :: D=A\oplus B\oplus B_i,\ B_o=\bar AB+B_i\overline{(A\oplus B)}
Full adder from half adders :: 2\,HA+1\,OR
Full adder, NAND gates :: 9
Adder–subtractor :: B_i\oplus M,\ C_0=M
Ripple adder delay :: t=(n-1)t_{carry}+\max(t_{sum},t_{carry})
Look-ahead carry, expanded :: C_2=G_1+P_1G_0+P_1P_0C_0
Look-ahead AND gates :: \frac{n(n+1)}2
Array multiplier, m × n :: mn\ \text{ANDs},\ (n-1)\ m\text{-bit adders}
Product width :: m+n\ \text{bits}
Comparator, equal :: \prod(A_i\odot B_i)
Comparator, A > B (2-bit) :: A_1\bar B_1+(A_1\odot B_1)A_0\bar B_0
Comparator counts (n-bit) :: \text{equal }2^n,\ \text{greater }2^{n-1}(2^n-1)
MUX select lines :: \log_2(\text{inputs})
2:1 multiplexer :: Y=\bar SI_0+SI_1
MUXes to build a bigger one :: \frac{N-1}{k-1}\ \text{of size }k{:}1
Decoder :: n\to2^n
Decoder as function :: F=\sum m\Rightarrow\text{OR the outputs}
Decoder tree :: 4{:}16=5\times(2{:}4)
Demultiplexer :: \text{decoder with enable as data}
Encoder :: 2^n\to n
Priority encoder (4:2) :: Y_1=D_3+D_2,\ Y_0=D_3+\bar D_2D_1
Even parity bit :: P=A\oplus B\oplus C
Static hazard cure :: \text{add the consensus term}
PLA, PAL and ROM :: \text{both programmable; AND only; OR only}`,
seq: R`SR flip-flop :: Q^+=S+\bar RQ,\ SR=0
D flip-flop :: Q^+=D
Excitation, D :: D=Q^+
Excitation, T :: T=Q\oplus Q^+
Excitation, JK :: 0\to0:0X,\ 0\to1:1X,\ 1\to0:X1,\ 1\to1:X0
Excitation, SR :: 0\to0:0X,\ 0\to1:10,\ 1\to0:01,\ 1\to1:X0
JK to D :: J=D,\ K=\bar D
JK to T :: J=K=T
D to T :: D=T\oplus Q
D to JK :: D=J\bar Q+\bar KQ
SR to JK :: S=J\bar Q,\ R=KQ
Race-around avoided if :: t_{pw}<t_{pd}<T
Toggle divides the clock :: f_{out}=\frac f2
n flip-flops divide by :: 2^n
Ripple counter clock limit :: f_{max}=\frac1{n\,t_{pd}}
Synchronous counter limit :: f_{max}=\frac1{t_{pd}+t_{comb}+t_{su}}
Cascaded counters :: \text{mod}=M\times N
Ring counter unused states :: 2^n-n
Johnson counter unused states :: 2^n-2n
LFSR, longest sequence :: 2^n-1
Serial shift register timing :: \text{load }n,\ \text{read }n-1\ \text{clocks (SISO)}
Shift register delay :: t=nT_{clk}
Counter output frequency :: f_{MSB}=\frac{f_{clk}}{M}
State bits for S states :: \lceil\log_2S\rceil,\ \text{one-hot: }S
Mealy and Moore :: Z=f(Q,X),\quad Z=f(Q)
Sequence detector, length n :: \text{Mealy }n\ \text{states, Moore }n+1
Possible state tables :: (2^m\cdot p)^{pq}\ \text{for }p\text{ states},q\text{ input codes},m\text{ outputs}`,
timing: R`Setup slack :: T+t_{skew}-(t_{cq}+t_{comb}+t_{su})
Hold slack :: t_{cq,min}+t_{comb,min}-t_h-t_{skew}
Positive skew :: \text{capture clock late: helps setup, hurts hold}
With clock jitter :: T\ge t_{cq}+t_{comb}+t_{su}+2t_{jitter}
Shortest path needed :: t_{comb,min}\ge t_h-t_{cq,min}+t_{skew}
Pipelined clock :: T=\max_i(t_{comb,i})+t_{cq}+t_{su}
Path within a clock gate :: \text{hold does not depend on }T
Latch time borrowing :: t_{borrow}\le T_{high}-t_{su}
Metastability :: MTBF=\frac{e^{t_r/\tau}}{T_0f_cf_d}
Resolution time :: t_r=T-t_{su}-t_{comb}
Ripple chain settle :: t=n\,t_{pd}
Critical path :: \max_{\text{paths}}\sum t_{gate}
Duty cycle limit :: T_{high}\ge t_{w,high}
Negative-edge capture :: t_{cq}+t_{comb}+t_{su}\le\frac T2
Multicycle path of N :: t_{cq}+t_{comb}+t_{su}\le NT`,
converters: R`LSB, endpoint form :: \text{LSB}=\frac{V_{FS}}{2^n-1}\ \text{(full scale at all 1s)}
DAC output :: V_o=\text{LSB}\times\text{decimal input}
Weighted-resistor DAC :: V_o=-R_f\sum\frac{b_iV_{ref}}{R_i},\ R_{LSB}=2^{n-1}R_{MSB}
R–2R ladder :: V_o=\frac{V_{ref}}{2^n}\sum b_i2^i
R–2R resistor count :: 2n\ \text{(}n+1\text{ of }2R,\ n-1\text{ of }R)
Resolution, percent :: \frac1{2^n-1}\times100
Largest quantisation error :: \pm\tfrac12\text{LSB}
Effective number of bits :: ENOB=\frac{SINAD-1.76}{6.02}
Oversampling gain :: +3\ \text{dB per octave},\ +10\log_{10}\frac{f_s}{2B}
Sigma–delta, first order :: +9\ \text{dB per octave}
Counter ADC, worst time :: (2^n-1)T_{clk}
Counter ADC, average time :: 2^{n-1}T_{clk}
SAR time :: nT_{clk}
Dual-slope time :: (2^n+N)T_{clk},\ \text{worst }2^{n+1}T_{clk}
Dual-slope result :: N=2^n\frac{V_{in}}{V_{ref}}
Flash time and encoder :: 1\ \text{clock},\ 2^n{:}n\ \text{priority encoder}
Flash resistors :: 2^n
Two-step flash, n bits :: 2(2^{n/2}-1)\ \text{comparators}
Speed order :: \text{flash}>\text{pipeline}>\text{SAR}>\text{counter}>\text{dual slope}
Sample and hold droop :: \frac{dV}{dt}=\frac{I_{leak}}{C_H}
Aperture jitter limit :: SNR=-20\log_{10}(2\pi f_{in}t_j)
Highest input without S/H :: f_{max}=\frac1{2\pi2^nT_{conv}}\ \text{(error within }\tfrac12\text{ LSB)}
Acquisition time :: t=RC\ln\left(2^{n+1}\right)\ \text{to }\tfrac12\text{LSB}
DNL and INL :: DNL=\frac{\text{step}}{\text{LSB}}-1,\ INL=\sum DNL
No missing codes :: |DNL|<1\ \text{LSB}`,
memory: R`Words :: 2^n\ \text{for }n\text{ address lines}
Address lines from size :: n=\log_2(\text{words})
Handy powers :: 1K=2^{10},\ 1M=2^{20},\ 1G=2^{30}
Square array :: \text{rows}\times\text{columns}=2^{n/2}\times2^{n/2}
Decoder outputs, 1-D and 2-D :: 2^n\ \text{against}\ 2\cdot2^{n/2}
Chips in a row (width) :: \frac{\text{bits needed}}{\text{bits per chip}}
Chips in a column (depth) :: \frac{\text{words needed}}{\text{words per chip}}
Chip-select decoder :: \log_2(\text{rows of chips})
Address range of a block :: \text{end}=\text{start}+\text{size}-1
ROM for a function :: 2^{\text{inputs}}\times\text{outputs}
ROM for an n × n multiplier :: 2^{2n}\times2n
DRAM multiplexed address :: \text{pins}=\frac n2\ \text{(RAS, CAS)}
DRAM refresh overhead :: \frac{\text{rows}\times t_{refresh}}{\text{refresh period}}
DRAM read voltage :: \Delta V=\left(V_{cell}-\frac{V_{DD}}2\right)\frac{C_S}{C_S+C_{BL}}
DRAM stored charge :: Q=C_S(V_{DD}-V_T)\ \text{(no boost)}
DRAM hold time :: t=\frac{C_S\Delta V}{I_{leak}}
SRAM read stability :: \text{cell ratio}=\frac{(W/L)_{driver}}{(W/L)_{access}}\approx1.5\text{–}2
SRAM write ability :: \text{pull-up ratio}=\frac{(W/L)_{pull-up}}{(W/L)_{access}}\lesssim1.5
Volatile and not :: \text{SRAM, DRAM volatile;}\ \text{ROM, flash not}
Data rate :: \frac{\text{bus width}}{\text{cycle time}}`,
coa: R`Clock from stages :: T=\max(t_i)+t_{latch}
Without a pipeline :: T_1=n\sum t_i
Ideal speed-up :: S\to k\ (n\to\infty)
Efficiency :: E=\frac Sk
Throughput :: \frac n{(k+n-1)T}
CPI with stalls :: CPI=1+\text{stalls per instruction}
Speed-up with stalls :: S=\frac{k}{1+\text{stalls per instruction}}
Branch penalty :: CPI=1+f_{branch}\times p_{taken}\times\text{penalty}
MIPS :: \frac{f_{clk}}{CPI\times10^6}
Average CPI :: \sum CPI_i\times f_i
Amdahl's law :: S=\frac1{(1-f)+\frac fs}
Hazards :: \text{RAW, WAR, WAW}
Immediate :: \text{operand}=A
Direct :: EA=A
Indirect :: EA=M[A]
Register :: \text{operand}=R
Register indirect :: EA=R
Indexed or base :: EA=A+R
PC-relative :: EA=PC+\text{offset}
Auto-increment :: EA=R,\ R\leftarrow R+1
Memory reads for the operand :: \text{immediate }0,\ \text{direct }1,\ \text{indirect }2
Opcode bits :: \lceil\log_2(\text{instructions})\rceil
Instruction length :: \text{opcode}+\text{registers}+\text{address}
Expanding opcode :: 2^{\text{total}}\ge\sum(\text{count}\times2^{\text{address bits}})
Hardwired and microprogrammed :: \text{faster; easier to change}
Horizontal control word :: 1\ \text{bit per signal}
Vertical control word :: \lceil\log_2(\text{signals}+1)\rceil\ \text{per group}
Control memory size :: \text{microinstructions}\times\text{word length}
Average memory access time :: AMAT=t_{hit}+m\times\text{penalty}
Address split in a cache :: \text{tag}+\text{index}+\text{offset}
Number of sets :: \frac{\text{cache size}}{\text{block}\times\text{ways}}`,
blocks: R`Transfer function :: G(s)=\frac{C(s)}{R(s)}\bigg|_{\text{zero initial}}
Positive feedback :: \frac G{1-GH}
Characteristic equation :: 1+G(s)H(s)=0
Cascade and parallel blocks :: G_1G_2,\quad G_1+G_2
Error signal :: E=\frac R{1+GH}
Move a summing point after a block :: \text{multiply the moved branch by }G
Move a summing point before a block :: \text{divide the moved branch by }G
Move a take-off point after a block :: \text{divide the branch by }G
Move a take-off point before a block :: \text{multiply the branch by }G
Disturbance response :: \frac CD=\frac{G_2}{1+G_1G_2H}
Closed-loop sensitivity to H :: S_H^T=\frac{-GH}{1+GH}
Open-loop sensitivity :: S_G^T=1
Sensitivity, definition :: S_\alpha^T=\frac{\partial T}{\partial\alpha}\frac\alpha T
Time constant with feedback :: \frac K{\tau s+1}\to\tau_{cl}=\frac\tau{1+K}
Gain drop with feedback :: \frac1{1+GH}
Mason, loops that touch :: \text{share at least one node}
Mass, damper, spring :: M\ddot x+B\dot x+Kx=f
Force–voltage analogy :: M\to L,\ B\to R,\ K\to\frac1C,\ x\to q
Force–current analogy :: M\to C,\ B\to\frac1R,\ K\to\frac1L,\ x\to\phi
RC low-pass :: \frac1{1+sRC}
Lead and lag networks :: \frac{\alpha(1+sT)}{1+\alpha sT}\ (\alpha<1),\quad\frac{1+sT}{1+\beta sT}\ (\beta>1)
DC gain :: T(0)
DC motor, armature control :: \frac{\theta}{V_a}=\frac{K_m}{s(1+s\tau_m)}
Gear train :: \frac{\theta_2}{\theta_1}=\frac{N_1}{N_2}=\frac{T_1}{T_2},\ J_{eq}=J_1+\left(\frac{N_1}{N_2}\right)^2J_2`,
time: R`First-order step :: c(t)=1-e^{-t/\tau}
First-order times :: t_r=2.2\tau,\ t_s=4\tau\,(2\%),\ 3\tau\,(5\%)
First-order ramp error :: e_{ss}=\tau
Poles :: s=-\zeta\omega_n\pm j\omega_n\sqrt{1-\zeta^2}
Damped frequency :: \omega_d=\omega_n\sqrt{1-\zeta^2}
Damping angle :: \cos\theta=\zeta
Underdamped step :: c(t)=1-\frac{e^{-\zeta\omega_nt}}{\sqrt{1-\zeta^2}}\sin(\omega_dt+\theta)
Critically damped step :: c(t)=1-e^{-\omega_nt}(1+\omega_nt)
Rise time :: t_r=\frac{\pi-\theta}{\omega_d},\ \theta=\cos^{-1}\zeta
Delay time :: t_d\approx\frac{1+0.7\zeta}{\omega_n}
Settling (5%) :: t_s\approx\frac3{\zeta\omega_n}
nth peak time :: t=\frac{n\pi}{\omega_d}
Damping from overshoot :: \zeta=\frac{-\ln M_p}{\sqrt{\pi^2+\ln^2M_p}}
Decay ratio of peaks :: e^{-2\pi\zeta/\sqrt{1-\zeta^2}}
Overshoot values :: \zeta=0.4:25\%,\ 0.5:16\%,\ 0.6:9.5\%,\ 0.707:4.3\%
Oscillations before settling :: N=\frac{t_s\omega_d}{2\pi}
Kp, Kv and Ka :: K_p=\lim G,\ K_v=\lim sG,\ K_a=\lim s^2G
Parabolic error :: e_{ss}=\frac1{K_a}
Type 0 errors :: \frac1{1+K_p},\ \infty,\ \infty
Type 1 errors :: 0,\ \frac1{K_v},\ \infty
Type 2 errors :: 0,\ 0,\ \frac1{K_a}
General error :: e_{ss}=\lim_{s\to0}\frac{sR(s)}{1+G(s)H(s)}
Non-unity feedback :: e_{ss}=\lim_{s\to0}s[R-C]
Impulse from step :: h(t)=\frac{dc_{step}}{dt}
Dominant pole rule :: \text{other poles}>5\times\text{farther left}
Derivative feedback :: \zeta'=\zeta+\frac{K_t\omega_n}2
Settling from pole position :: \sigma=\zeta\omega_n=\frac4{t_s}
Constant ζ, ωₙ and ω_d lines :: \text{ray, circle, horizontal line}`,
routh: R`Necessary condition :: \text{all coefficients present, same sign}
Second order :: a_2,a_1,a_0>0
Table element :: b_1=\frac{a_{n-1}a_{n-2}-a_na_{n-3}}{a_{n-1}}
Third order, marginal :: a_2a_1=a_3a_0,\ \omega=\sqrt{\frac{a_0}{a_2}}
Third-order frequency, other form :: \omega=\sqrt{\frac{a_1}{a_3}}
Fourth order :: a_3a_2a_1>a_4a_1^2+a_3^2a_0
First column zero :: \text{replace by }\epsilon\to0^+
Row of zeros, next row :: \frac{dA(s)}{ds}
Even polynomial roots :: \text{symmetric about the origin}
Poles on the jω axis :: \text{order of }A(s)-2(\text{sign changes below})
Relative stability at −σ :: s\to z-\sigma
Left half plane poles :: n-(\text{RHP})-(j\omega)
Delay approximation :: e^{-sT}\approx\frac{1-sT/2}{1+sT/2}
Range of K :: \text{every first-column entry}>0
BIBO stability :: \text{all poles in the open left half plane}
Marginal stability :: \text{simple poles on }j\omega,\ \text{none to the right}
Repeated jω poles :: \text{unstable}`,
rootlocus: R`Characteristic equation :: 1+KG(s)H(s)=0
Magnitude condition :: |KGH|=1,\ K=\frac{\prod|s-p_i|}{\prod|s-z_i|}
Start and end :: K=0:\text{poles},\ K=\infty:\text{zeros}
Number of branches :: \max(P,Z)
Branches to infinity :: P-Z
Real-axis rule :: \text{odd number of poles and zeros to the right}
Symmetry :: \text{about the real axis}
Asymptote index :: q=0,1,\dots,P-Z-1
Asymptote angles :: P-Z=2:90^\circ,270^\circ;\ 3:60^\circ,180^\circ,300^\circ
Breakaway, other form :: \sum\frac1{s-p_i}=\sum\frac1{s-z_i}
Breakaway angle :: \pm\frac{180^\circ}r\ \text{for }r\text{ branches}
Angle of departure :: \phi_d=180^\circ-\sum\theta_p+\sum\theta_z
Angle of arrival :: \phi_a=180^\circ+\sum\theta_p-\sum\theta_z
Crossing the jω axis :: \text{Routh, or }s=j\omega
Constant damping line :: \theta=\cos^{-1}\zeta
Gain margin from the locus :: GM=\frac{K_{marginal}}{K}
Sum of closed-loop poles :: \sum s_i=\sum p_i\ (P-Z\ge2)
Two poles and a zero :: \text{circle centred on the zero},\ r=\sqrt{(z-p_1)(z-p_2)}
Add a pole :: \text{locus moves right}
Add a zero :: \text{locus moves left}
Complementary locus (K < 0) :: \angle GH=2q\cdot180^\circ
Complementary real-axis rule :: \text{even number to the right}`,
bode: R`Magnitude in dB :: 20\log_{10}|G(j\omega)|
Constant K :: 20\log_{10}K,\ 0^\circ
Pole at the origin :: -20\log_{10}\omega,\ -90^\circ
Simple pole :: -10\log_{10}(1+\omega^2T^2),\ -\tan^{-1}\omega T
Simple zero :: +10\log_{10}(1+\omega^2T^2),\ +\tan^{-1}\omega T
Slope in octaves :: 20\ \text{dB/dec}=6\ \text{dB/oct}
Error at the corner :: 3\ \text{dB at }\omega_c,\ 1\ \text{dB at }\tfrac{\omega_c}2\text{ and }2\omega_c
Quadratic pole, at ωₙ :: -20\log_{10}2\zeta,\ -90^\circ
Resonant frequency :: \omega_r=\omega_n\sqrt{1-2\zeta^2}\ (\zeta<0.707)
Resonant peak :: M_r=\frac1{2\zeta\sqrt{1-\zeta^2}}
Bandwidth, second order :: \omega_b=\omega_n\sqrt{1-2\zeta^2+\sqrt{4\zeta^4-4\zeta^2+2}}
Phase margin and damping :: PM=\tan^{-1}\frac{2\zeta}{\sqrt{\sqrt{1+4\zeta^4}-2\zeta^2}}
Gain crossover, second order :: \omega_{gc}=\omega_n\sqrt{\sqrt{1+4\zeta^4}-2\zeta^2}
Slope between two points :: \frac{M_2-M_1}{\log_{10}(\omega_2/\omega_1)}
K from type 0 :: 20\log_{10}K_p
K from type 1 :: K_v=\omega\ \text{where the first line meets }0\ \text{dB}
K from type 2 :: K_a=\omega^2\ \text{where the first line meets }0\ \text{dB}
Final slope :: -20(P-Z)\ \text{dB/dec}
Final phase, minimum phase :: -90^\circ(P-Z)
Time delay :: |e^{-j\omega T}|=1,\ \phi=-57.3\,\omega T^\circ
Largest delay allowed :: T=\frac{PM\cdot\pi/180}{\omega_{gc}}
Minimum phase, stable if :: GM>0\ \text{and}\ PM>0
All-pass :: \frac{1-sT}{1+sT}:\ 0\ \text{dB},\ -2\tan^{-1}\omega T
New gain for a chosen margin :: K'=K\,10^{\Delta/20}`,
nyquist: R`Encirclements by phase :: N=P-Z\ \text{(counter-clockwise positive)}
Stable, open loop stable :: P=0\Rightarrow N=0
Principle of the argument :: N_{cw}=Z-P
Phase crossover :: \angle GH(j\omega_{pc})=-180^\circ
Gain crossover :: |GH(j\omega_{gc})|=1
Phase margin :: PM=180^\circ+\angle GH(j\omega_{gc})
Gain margin in dB :: 20\log_{10}\frac1a,\ a=|GH(j\omega_{pc})|
Start of the polar plot :: \text{type }0:K\angle0^\circ;\ \text{type }1:\infty\angle-90^\circ;\ \text{type }2:\infty\angle-180^\circ
End of the polar plot :: 0\angle-90^\circ(P-Z)
Poles at the origin, big arc :: \text{type}\times180^\circ\ \text{clockwise}
Crossing for K/((1+sT₁)(1+sT₂)(1+sT₃)) :: \text{solve }\mathrm{Im}[GH]=0
Crossing for K/(s(1+sT₁)(1+sT₂)) :: \omega_{pc}=\frac1{\sqrt{T_1T_2}},\ |GH|=\frac{KT_1T_2}{T_1+T_2}
Largest gain, same system :: K<\frac1{T_1}+\frac1{T_2}
First and second order :: GM=\infty
Distance to −1 :: \min|1+GH|=\frac1{M_S}
M circles :: \text{centre }\frac{-M^2}{M^2-1},\ \text{radius }\frac M{|M^2-1|}
N circles :: \text{centre}\left(-\tfrac12,\tfrac1{2N}\right),\ \text{radius }\tfrac12\sqrt{1+\tfrac1{N^2}}
With delay :: GH\,e^{-sT}\ \text{spirals clockwise into the origin}`,
pid: R`PI controller :: K_p+\frac{K_i}s=\frac{K_p(s+K_i/K_p)}s
PD controller :: K_p+K_ds
PID, time constants :: K_p\left(1+\frac1{T_is}+T_ds\right)
Integral and derivative gains :: K_i=\frac{K_p}{T_i},\ K_d=K_pT_d
Effect of P :: e_{ss}\downarrow,\ \omega_n\uparrow,\ \text{overshoot}\uparrow
Effect of I :: \text{type}+1,\ e_{ss}\to0,\ \text{stability}\downarrow
Effect of D :: \text{damping}\uparrow,\ \text{type unchanged},\ \text{noise}\uparrow
Lead compensator :: \frac{1+sT}{1+s\alpha T},\ \alpha<1
Lead, largest phase :: \phi_m=\sin^{-1}\frac{1-\alpha}{1+\alpha}=\tan^{-1}\frac{1-\alpha}{2\sqrt\alpha}
Lead, α from phase :: \alpha=\frac{1-\sin\phi_m}{1+\sin\phi_m}
Lead, frequency of largest phase :: \omega_m=\frac1{T\sqrt\alpha}
Lead, gain at that frequency :: \frac1{\sqrt\alpha}\ (10\log_{10}\tfrac1\alpha\ \text{dB})
Lag compensator :: \frac{1+sT}{1+s\beta T},\ \beta>1
Lag, high-frequency drop :: 20\log_{10}\beta\ \text{dB}
Lag, largest lag phase :: \sin\phi_m=\frac{\beta-1}{\beta+1},\ \omega_m=\frac1{T\sqrt\beta}
Lag, error constant :: K_v'=\beta K_v\ \text{(same crossover)}
Lead effect :: BW\uparrow,\ \text{speed}\uparrow,\ PM\uparrow
Lag effect :: BW\downarrow,\ e_{ss}\downarrow
Lead RC network :: T=R_1C,\ \alpha=\frac{R_2}{R_1+R_2}
Lag RC network :: T=R_2C,\ \beta=\frac{R_1+R_2}{R_2}
Lag–lead :: \frac{(1+sT_1)(1+sT_2)}{(1+s\beta T_1)(1+s\alpha T_2)}
Phase needed from lead :: \phi_m=PM_{want}-PM_{now}+5^\circ\text{ to }10^\circ
Ziegler–Nichols PID :: K_p=0.6K_u,\ T_i=\tfrac{T_u}2,\ T_d=\tfrac{T_u}8
Ziegler–Nichols P and PI :: 0.5K_u;\quad0.45K_u,\ T_i=\tfrac{T_u}{1.2}
PD on K/(s(s+a)) :: s^2+(a+KK_d)s+KK_p=0`,
state: R`Characteristic equation :: |sI-A|=0
Resolvent :: \Phi(s)=(sI-A)^{-1}=\frac{\mathrm{adj}(sI-A)}{|sI-A|}
State transition matrix :: \phi(t)=e^{At}=\mathcal L^{-1}[(sI-A)^{-1}]
Series :: e^{At}=I+At+\frac{A^2t^2}{2!}+\cdots
Properties :: \phi(0)=I,\ \phi^{-1}(t)=\phi(-t),\ \phi(t_1+t_2)=\phi(t_1)\phi(t_2)
A from φ :: A=\dot\phi(0)
Zero-input response :: x(t)=\phi(t)x(0)
Zero-state response :: X(s)=\Phi(s)BU(s)
Full Laplace solution :: X(s)=\Phi(s)[x(0)+BU(s)]
Diagonal A :: e^{At}=\mathrm{diag}(e^{\lambda_it})
Jordan block, 2 × 2 :: e^{At}=e^{\lambda t}\begin{bmatrix}1&t\\0&1\end{bmatrix}
Cayley–Hamilton method :: e^{At}=\alpha_0I+\alpha_1A,\ e^{\lambda_it}=\alpha_0+\alpha_1\lambda_i
Controllable canonical form :: A=\begin{bmatrix}0&1\\-a_0&-a_1\end{bmatrix},\ B=\begin{bmatrix}0\\1\end{bmatrix},\ C=[b_0\ b_1]
Observable canonical form :: A_o=A_c^T,\ B_o=C_c^T,\ C_o=B_c^T
Controllability matrix, 2 states :: |B\ \ AB|\ne0
Observability matrix, 2 states :: \begin{vmatrix}C\\CA\end{vmatrix}\ne0
Diagonal form test :: \text{controllable: no zero row in }B;\ \text{observable: no zero column in }C
Change of state :: \bar A=P^{-1}AP,\ \bar B=P^{-1}B,\ \bar C=CP
What stays the same :: \text{eigenvalues, transfer function}
State feedback :: u=-Kx+r,\ |sI-A+BK|=0
Ackermann's formula :: K=[0\cdots1]\,Q_c^{-1}\alpha(A)
Observer :: \dot{\hat x}=A\hat x+Bu+L(y-C\hat x),\ |sI-A+LC|=0
Steady state for a step :: x_{ss}=-A^{-1}Bu
Number of states :: \text{independent energy stores}
Controllable and observable :: \text{no pole–zero cancellation}
Duality :: (A,B)\ \text{controllable}\iff(A^T,B^T)\ \text{observable}
Discrete model :: x[k+1]=e^{AT}x[k]+\left(\int_0^Te^{A\tau}d\tau\right)Bu[k]`,
random: R`Autocorrelation :: R_X(t_1,t_2)=E[X(t_1)X(t_2)]
Wide-sense stationary :: E[X]=\text{constant},\ R_X=R_X(\tau)
Autocorrelation properties :: R(-\tau)=R(\tau),\ |R(\tau)|\le R(0)
DC part :: \lim_{\tau\to\infty}R_X(\tau)=\mu_X^2\ \text{(no periodic part)}
Autocovariance :: C_X(\tau)=R_X(\tau)-\mu_X^2
Variance :: \sigma_X^2=R_X(0)-\mu_X^2
PSD :: S_X(f)=\int R_X(\tau)e^{-j2\pi f\tau}d\tau
PSD properties :: S_X(f)\ge0,\ S_X(-f)=S_X(f)
PSD at zero :: S_X(0)=\int R_X(\tau)d\tau
Random-phase cosine :: X=A\cos(\omega_0t+\Theta):\ R=\frac{A^2}2\cos\omega_0\tau
Random binary wave :: R(\tau)=A^2\left(1-\frac{|\tau|}T\right),\ S=A^2T\,\mathrm{sinc}^2(fT)
Poisson telegraph signal :: R(\tau)=A^2e^{-2\lambda|\tau|}
Output autocorrelation :: R_Y=R_X*h(\tau)*h(-\tau)
Cross-correlation :: R_{XY}(\tau)=R_X(\tau)*h(\tau),\ S_{XY}=H(f)S_X
Cross-correlation symmetry :: R_{XY}(\tau)=R_{YX}(-\tau)
Differentiated process :: S_{\dot X}=(2\pi f)^2S_X,\ R_{\dot X}=-\frac{d^2R_X}{d\tau^2}
Sum of processes :: R_Z=R_X+R_Y+R_{XY}+R_{YX}
Uncorrelated, zero mean :: S_Z=S_X+S_Y
Product of independent processes :: R_Z=R_XR_Y,\ S_Z=S_X*S_Y
Modulated process :: Y=X\cos(\omega_ct+\Theta):\ S_Y=\tfrac14[S_X(f-f_c)+S_X(f+f_c)]
White noise in an ideal LPF :: N=N_0B,\ R=N_0B\,\mathrm{sinc}(2B\tau)
White noise in an RC filter :: N=\frac{N_0}{4RC},\ R=\frac{N_0}{4RC}e^{-|\tau|/RC}
White noise through any filter :: \sigma^2=\frac{N_0}2\int h^2(t)dt
Noise equivalent bandwidth :: B_N=\frac{\int_0^\infty|H|^2df}{|H|_{max}^2},\ \text{RC: }\frac1{4RC}
Thermal noise :: \overline{v^2}=4kTRB,\ P=kTB
Shot noise :: \overline{i^2}=2qIB
Noise figure :: F=\frac{SNR_i}{SNR_o}=1+\frac{T_e}{T_0}
Friis noise formula :: F=F_1+\frac{F_2-1}{G_1}+\frac{F_3-1}{G_1G_2}
Narrowband noise :: n=n_c\cos\omega_ct-n_s\sin\omega_ct,\ \sigma_c^2=\sigma_s^2=\sigma_n^2
Envelope and phase :: \text{Rayleigh, uniform;}\ \text{with a carrier: Rician}
Rayleigh :: f(r)=\frac r{\sigma^2}e^{-r^2/2\sigma^2},\ \mu=\sigma\sqrt{\tfrac\pi2}
Gaussian through an LTI system :: \text{stays Gaussian}
Ergodic :: \text{time average}=\text{ensemble average}`,
am: R`Modulation index :: \mu=\frac{A_m}{A_c}=\frac{V_{max}-V_{min}}{V_{max}+V_{min}}
Envelope peaks :: V_{max}=A_c(1+\mu),\ V_{min}=A_c(1-\mu)
Carrier power :: P_c=\frac{A_c^2}2
Sideband power :: P_{SB}=\frac{\mu^2}2P_c,\ \text{each }\frac{\mu^2}4P_c
Current form :: I_t=I_c\sqrt{1+\frac{\mu^2}2}
Many tones :: \mu_t=\sqrt{\mu_1^2+\mu_2^2+\cdots}
General message power :: P_t=P_c(1+k_a^2\overline{m^2})
Largest efficiency, tone :: 33.3\%\ (\mu=1)
Efficiency, square wave message :: \frac{\mu^2}{1+\mu^2},\ 50\%\ \text{at }\mu=1
AM spectrum :: \frac{A_c}2\delta(f\mp f_c)+\frac{A_ck_a}2M(f\mp f_c)
Tone sidebands :: f_c\pm f_m,\ \text{amplitude }\frac{\mu A_c}2
DSB-SC :: s=A_cm(t)\cos\omega_ct,\ P=\frac{A_c^2\overline{m^2}}2
SSB :: s=\frac{A_c}2[m\cos\omega_ct\mp\hat m\sin\omega_ct]
Hilbert transform :: \hat M(f)=-j\,\mathrm{sgn}(f)M(f)
VSB condition :: H(f-f_c)+H(f+f_c)=\text{constant},\ |f|<W
Power saved, 100% AM :: \text{DSB-SC }66.7\%,\ \text{SSB }83.3\%
Envelope detector :: \frac1{f_c}\ll RC\le\frac{\sqrt{1-\mu^2}}{2\pi f_m\mu}
Coherent detection, phase error :: \tfrac12A_cm(t)\cos\phi
Quadrature null :: \phi=90^\circ:\ \text{output }0
QAM (two messages) :: m_1\cos\omega_ct+m_2\sin\omega_ct
Intermediate frequency :: f_{IF}=|f_{LO}-f_s|
Local oscillator, high side :: f_{LO}=f_s+f_{IF}
Image rejection ratio :: \alpha=\sqrt{1+Q^2\rho^2},\ \rho=\frac{f_{im}}{f_s}-\frac{f_s}{f_{im}}
Avoid the image :: 2f_{IF}>f_{max}-f_{min}
Tuning capacitor ratio :: \frac{C_{max}}{C_{min}}=\left(\frac{f_{max}}{f_{min}}\right)^2
Figure of merit :: \text{DSB-SC, SSB: }1;\ \text{AM: }\frac{\mu^2}{2+\mu^2}
FDM bandwidth :: \sum B_i+(n-1)B_g`,
fm: R`Angle modulation :: s=A_c\cos[\omega_ct+\phi(t)]
Instantaneous frequency :: f_i=f_c+\frac1{2\pi}\frac{d\phi}{dt}
PM signal :: \phi=k_pm(t)
FM signal :: \phi=2\pi k_f\int m\,dt
Deviation, FM :: \Delta f=k_f|m|_{max}
Deviation, PM :: \Delta f=\frac{k_p}{2\pi}|\dot m|_{max}
Tone FM :: A_c\cos(\omega_ct+\beta\sin\omega_mt)
PM index :: \beta_p=k_pA_m\ \text{(independent of }f_m)
Carson, other form :: BW=2(\beta+1)f_m
Carson, general message :: BW=2(D+1)W,\ D=\frac{\Delta f}W
Narrowband FM :: \beta\ll1:\ BW\approx2f_m
Narrowband FM signal :: A_c[\cos\omega_ct-\beta\sin\omega_mt\sin\omega_ct]
Wideband FM :: BW\approx2\Delta f
Carrier swing :: 2\Delta f
Bessel facts :: J_{-n}=(-1)^nJ_n,\ \sum J_n^2=1
Bessel, small β :: J_0\approx1,\ J_1\approx\frac\beta2
Carrier null :: J_0(\beta)=0:\ \beta=2.405,\ 5.52,\ 8.65
Power in line n :: \frac{A_c^2}2J_n^2(\beta)
Frequency multiplier, ×n :: f_c\to nf_c,\ \beta\to n\beta,\ \Delta f\to n\Delta f,\ f_m\ \text{same}
Mixer :: f_c\ \text{shifts},\ \beta\ \text{and}\ \Delta f\ \text{unchanged}
FM from a phase modulator :: \text{integrate, then PM}
PM from a frequency modulator :: \text{differentiate, then FM}
VCO :: f_o=f_c+k_vv_c
Discriminator :: \text{differentiate}+\text{envelope detector}
Phase-locked loop, locked :: v_o=\frac{k_f}{k_v}m(t)
FM noise PSD at the output :: \propto f^2
FM figure of merit :: \tfrac32\beta^2\ \text{(tone)},\ 3D^2\frac{\overline{m^2}}{m_p^2}
Pre-emphasis and de-emphasis :: \tau=75\ \mu\text{s}:\ f=2.1\ \text{kHz}
FM threshold :: CNR\approx10\ \text{dB}`,
info: R`Information in a symbol :: I=-\log_2p\ \text{bits}
Information rate :: R=rH
Binary entropy :: H(p)=-p\log_2p-(1-p)\log_2(1-p)
Entropy bounds :: 0\le H\le\log_2M
Extended source :: H(X^n)=nH(X)
Joint entropy :: H(X,Y)=H(X)+H(Y|X)
Independent sources :: H(X,Y)=H(X)+H(Y)
Mutual information, other forms :: I=H(Y)-H(Y|X)=H(X)+H(Y)-H(X,Y)
Mutual information, facts :: I(X;Y)=I(Y;X)\ge0
Average code length :: \bar L=\sum p_il_i
Source coding theorem :: H\le\bar L<H+1
Block coding, n symbols :: H\le\frac{\bar L_n}n<H+\frac1n
Code efficiency :: \eta=\frac H{\bar L},\ \text{redundancy }1-\eta
Kraft inequality :: \sum2^{-l_i}\le1
Shannon code length :: l_i=\lceil-\log_2p_i\rceil
Huffman is exact if :: p_i=2^{-l_i}
Channel capacity :: C=\max_{p(x)}I(X;Y)\ \text{bits per use}
Noiseless channel :: C=\log_2M
Binary erasure channel :: C=1-\epsilon
Symmetric channel :: C=\log_2M-H(\text{row})
Useless binary channel :: p=\tfrac12\Rightarrow C=0
Cascade of two BSCs :: p=p_1(1-p_2)+p_2(1-p_1)
Gaussian channel :: C=\tfrac12\log_2\left(1+\frac P{\sigma^2}\right)\ \text{bits per sample}
Shannon–Hartley, noise density :: C=B\log_2\left(1+\frac S{N_0B}\right)
Shannon limit :: \frac{E_b}{N_0}\ge\ln2=-1.59\ \text{dB}
Bandwidth efficiency limit :: \frac{E_b}{N_0}\ge\frac{2^{\eta}-1}{\eta},\ \eta=\frac{R_b}B
Reliable link :: R\le C
Differential entropy, Gaussian :: h=\tfrac12\log_2(2\pi e\sigma^2)
Differential entropy, uniform :: h=\log_2(b-a)
Largest h for a fixed variance :: \text{Gaussian}
SNR conversion :: SNR=10^{dB/10}`,
pcm: R`Levels :: L=2^n
Step size :: \Delta=\frac{2m_p}L
Largest error :: \frac\Delta2
Quantisation noise power :: N_q=\frac{\Delta^2}{12}=\frac{m_p^2}{3L^2}
SQNR, general :: 3L^2\frac{\overline{m^2}}{m_p^2}
SQNR, full-scale sine :: \tfrac32L^2
SQNR, uniform message :: L^2=6.02n\ \text{dB}
One more bit :: +6\ \text{dB}
Bandwidth for SQNR :: SQNR\propto2^{2B/W}
TDM bit rate :: R_b=N\,n\,f_s
TDM with sync bits :: R_b=(Nn+a)f_s
TDM minimum bandwidth :: \frac{R_b}2\ \text{(PCM)},\ \tfrac12Nf_s=NW\ \text{(PAM)}
Bit duration :: T_b=\frac1{nf_s}
E1 and T1 :: 2.048,\ 1.544\ \text{Mbps}
Error allowed ±p% of the peak :: \frac\Delta2\le\frac p{100}m_p\Rightarrow L\ge\frac{100}p
µ-law :: y=\frac{\ln(1+\mu|x|)}{\ln(1+\mu)},\ \mu=255
A-law :: y=\frac{1+\ln A|x|}{1+\ln A},\ A=87.6
DPCM prediction error :: e=m-\hat m
DPCM prediction gain :: G_p=\frac{\sigma_m^2}{\sigma_e^2}
Best one-tap predictor :: a=\frac{R(1)}{R(0)},\ \sigma_e^2=\sigma_m^2(1-\rho^2)
Delta modulation bit rate :: R_b=f_s
DM, sine without overload :: \Delta f_s\ge2\pi f_mA_m
DM, largest amplitude :: A_{max}=\frac{\Delta f_s}{2\pi f_m}
DM granular noise :: \frac{\Delta^2}3\cdot\frac{f_m}{f_s}
DM SNR, sine :: \frac{3f_s^3}{8\pi^2f_m^2W}
Noise with channel errors :: \text{SNR}=\frac{L^2}{1+4P_e(L^2-1)}\ \text{(uniform message)}`,
digmod: R`Bits per symbol :: k=\log_2M
Energy per symbol and bit :: E_s=kE_b,\ E_b=\frac S{R_b}
Bit energy from amplitude :: E_b=\frac{A^2T_b}2
BASK, BPSK, QPSK null bandwidth :: 2R_b,\ 2R_b,\ R_b
M-ary PSK or QAM null bandwidth :: \frac{2R_b}{\log_2M}
BFSK bandwidth :: |f_1-f_2|+2R_b
M-ary FSK bandwidth :: \frac{MR_b}{2\log_2M}\ \text{(coherent)}
Bandwidth efficiency :: \eta=\frac{R_b}B
Orthogonal tones :: \Delta f=\frac n{2T_b}\ \text{(coherent)},\ \frac n{T_b}\ \text{(non-coherent)}
MSK :: \Delta f=\frac1{2T_b},\ h=\tfrac12,\ BW=1.5R_b
Nyquist minimum bandwidth :: B=\frac{R_s}2
Bit rate in a baseband bandwidth :: R_b=\frac{2B\log_2M}{1+\alpha}
Raised cosine in time :: p(t)=\mathrm{sinc}\left(\tfrac t{T}\right)\frac{\cos(\pi\alpha t/T)}{1-(2\alpha t/T)^2}
Zero ISI in time :: p(nT)=\begin{cases}1&n=0\\0&n\ne0\end{cases}
Root raised cosine :: |H_T|=|H_R|=\sqrt{P(f)}
QAM average energy (spacing d) :: E_s=\frac{(M-1)d^2}6
16-QAM energy, ±1 ±3 :: E_s=10
Distance, BPSK QPSK 16-QAM :: 2\sqrt{E_b},\ 2\sqrt{E_b},\ 2\sqrt{0.4E_b}
Distance, orthogonal FSK :: \sqrt{2E_s}
Line codes, DC part :: \text{unipolar yes;}\ \text{bipolar, Manchester none}
PSD, polar NRZ :: A^2T_b\,\mathrm{sinc}^2(fT_b)
First null, NRZ and Manchester :: R_b,\quad2R_b
DPSK encoding :: d_k=d_{k-1}\oplus b_k
QPSK phase jumps :: \pm90^\circ,\pm180^\circ;\ \text{OQPSK: }\pm90^\circ\ \text{only}
Eye diagram :: \text{opening height: noise margin;}\ \text{width: timing}
Duobinary :: H=1+D,\ B=\frac{R_b}2,\ 3\ \text{levels}
Spread-spectrum gain :: PG=\frac{R_c}{R_b}`,
detection: R`Q function :: Q(x)=\frac1{\sqrt{2\pi}}\int_x^\infty e^{-u^2/2}du
Q facts :: Q(0)=\tfrac12,\ Q(-x)=1-Q(x),\ Q(x)=\tfrac12\mathrm{erfc}\left(\tfrac x{\sqrt2}\right)
Q upper bound :: Q(x)\le\tfrac12e^{-x^2/2}
MAP rule :: \max_iP(s_i)f(r|s_i)
ML rule :: \max_if(r|s_i)\equiv\min_i\|r-s_i\|
Likelihood ratio :: \frac{f(r|s_1)}{f(r|s_0)}\underset{0}{\overset{1}{\gtrless}}\frac{P_0}{P_1}
MAP threshold, Gaussian :: \lambda=\frac{a_1+a_2}2+\frac{\sigma^2}{a_1-a_2}\ln\frac{P_0}{P_1}\ (a_1\text{ for }1)
Error probability :: P_e=P_0P(1|0)+P_1P(0|1)
General binary signalling :: P_e=Q\left(\frac d{2\sigma}\right)=Q\left(\sqrt{\frac{E_d}{2N_0}}\right)
Difference energy :: E_d=\int(s_1-s_2)^2dt=E_1+E_2-2\rho\sqrt{E_1E_2}
With correlation ρ :: P_e=Q\left(\sqrt{\frac{E_b(1-\rho)}{N_0}}\right)
Coherent ASK (on–off) :: P_e=Q\left(\sqrt{\frac{E_b}{N_0}}\right)\ (E_b\text{ average})
QPSK :: P_b=Q\left(\sqrt{\tfrac{2E_b}{N_0}}\right),\ P_s\approx2P_b
DPSK :: P_b=\tfrac12e^{-E_b/N_0}
Non-coherent FSK :: P_b=\tfrac12e^{-E_b/2N_0}
M-PSK :: P_s\approx2Q\left(\sqrt{\tfrac{2E_s}{N_0}}\sin\tfrac\pi M\right)
M-QAM (square) :: P_s\approx4\left(1-\tfrac1{\sqrt M}\right)Q\left(\sqrt{\tfrac{3E_s}{(M-1)N_0}}\right)
M-ary FSK bound :: P_s\le(M-1)Q\left(\sqrt{\tfrac{E_s}{N_0}}\right)
Gray coding :: P_b\approx\frac{P_s}{\log_2M}
Phase error, BPSK :: P_b=Q\left(\sqrt{\tfrac{2E_b}{N_0}}\cos\phi\right)
Matched filter in frequency :: H(f)=S^*(f)e^{-j2\pi fT}
Matched filter output peak :: y(T)=E
Matched filter output noise :: \sigma^2=\frac{N_0E}2
Correlator :: \int_0^Tr(t)s(t)dt
Matched filter output shape :: R_s(t-T)
Integrate and dump :: h=\mathrm{rect}\ \text{for a flat pulse}
Union bound :: P_e\le\sum_{j\ne i}Q\left(\frac{d_{ij}}{\sqrt{2N_0}}\right)
Noise per dimension :: \sigma^2=\frac{N_0}2
BPSK against others :: \text{BPSK}<\text{DPSK}<\text{FSK}=\text{ASK (coherent)}
SNR and Eb/N0 :: \frac SN=\frac{E_b}{N_0}\cdot\frac{R_b}B
Error in a block of n bits :: 1-(1-p)^n\approx np
Exactly k errors :: {}^nC_kp^k(1-p)^{n-k}`,
coding: R`Code rate :: r=\frac kn
Codeword :: c=mG
Generator matrix :: G=[I_k|P]
Parity-check matrix :: H=[P^T|I_{n-k}]
Orthogonality :: GH^T=0
Syndrome of an error :: s=eH^T\ \text{(a column of }H)
Hamming distance and weight :: d(x,y)=w(x\oplus y)
Smallest distance, linear code :: d_{min}=\min w(c),\ c\ne0
Smallest distance from H :: \text{fewest dependent columns of }H
Correct t and detect s :: d_{min}\ge t+s+1\ (s>t)
Hamming bound :: \sum_{i=0}^t{}^nC_i\le2^{n-k}
Parity bits, single correction :: 2^r\ge k+r+1
Perfect codes :: \text{Hamming},\ (23,12)\ \text{Golay, odd repetition}
Singleton bound :: d_{min}\le n-k+1
Parity positions :: 1,2,4,8,\dots
Extended Hamming :: d_{min}=4:\ \text{correct }1,\ \text{detect }2
Repetition code (n odd) :: t=\frac{n-1}2
Block error after correction :: P=\sum_{i=t+1}^n{}^nC_ip^i(1-p)^{n-i}
Coding gain (hard, soft) :: 10\log_{10}[r(t+1)],\quad10\log_{10}(r\,d_{min})
Cyclic code :: g(x)\ \text{divides}\ x^n+1,\ \deg g=n-k
Cyclic codeword :: c(x)=x^{n-k}m(x)+\left[x^{n-k}m(x)\bmod g(x)\right]
CRC check :: r(x)\bmod g(x)=0
CRC, burst detection :: \text{all bursts}\le r;\ \text{length }r+1:\ 1-2^{-(r-1)};\ \text{longer: }1-2^{-r}
CRC, odd errors :: (x+1)\ \text{is a factor of }g
CRC, single errors :: g\ \text{has at least two terms}
Bandwidth expansion :: \frac nk
Undetected errors :: e\ \text{is a non-zero codeword}`,
maxwell: R`Coulomb's law :: F=\frac{Q_1Q_2}{4\pi\varepsilon r^2}
Point charge :: E=\frac Q{4\pi\varepsilon r^2},\ V=\frac Q{4\pi\varepsilon r}
Line charge :: E=\frac{\rho_l}{2\pi\varepsilon\rho}
Sheet charge :: E=\frac{\rho_s}{2\varepsilon}
Field and potential :: \vec E=-\nabla V
Fields and materials :: \vec D=\varepsilon\vec E,\ \vec B=\mu\vec H,\ \vec J=\sigma\vec E
Poisson and Laplace :: \nabla^2V=-\frac\rho\varepsilon,\quad\nabla^2V=0
Energy density :: w_e=\tfrac12\varepsilon E^2,\ w_m=\tfrac12\mu H^2
Capacitors :: \text{plates }\frac{\varepsilon A}d,\ \text{coax }\frac{2\pi\varepsilon l}{\ln(b/a)},\ \text{sphere }4\pi\varepsilon a
Biot–Savart :: d\vec H=\frac{I\,d\vec l\times\hat r}{4\pi r^2}
Straight wire :: H=\frac I{2\pi\rho}
Centre of a loop :: H=\frac I{2a}
Solenoid and toroid :: H=nI,\quad H=\frac{NI}{2\pi\rho}
Current sheet :: \vec H=\tfrac12\vec K\times\hat n
Lorentz force :: \vec F=q(\vec E+\vec v\times\vec B)
Force between wires :: \frac Fl=\frac{\mu I_1I_2}{2\pi d}
Inductance :: L=\frac{N\Phi}I,\ \text{solenoid }\frac{\mu N^2A}l,\ \text{coax }\frac{\mu l}{2\pi}\ln\frac ba
Faraday, integral :: \oint\vec E\cdot d\vec l=-\frac{d\Phi}{dt}
Motional EMF :: \mathcal E=Blv
Ampère–Maxwell, integral :: \oint\vec H\cdot d\vec l=I+\int\frac{\partial\vec D}{\partial t}\cdot d\vec S
Gauss, integral :: \oint\vec D\cdot d\vec S=Q,\ \oint\vec B\cdot d\vec S=0
Continuity :: \nabla\cdot\vec J=-\frac{\partial\rho}{\partial t}
Relaxation time :: \rho=\rho_0e^{-t/T_r},\ T_r=\frac\varepsilon\sigma
Vector potential :: \vec B=\nabla\times\vec A,\ \vec E=-\nabla V-\frac{\partial\vec A}{\partial t}
Time-harmonic form :: \nabla\times\vec E=-j\omega\mu\vec H,\ \nabla\times\vec H=(\sigma+j\omega\varepsilon)\vec E
Boundary, magnetic :: B_{n1}=B_{n2},\ \hat n\times(\vec H_1-\vec H_2)=\vec K
At a perfect conductor :: E_t=0,\ D_n=\rho_s,\ B_n=0,\ H_t=K
Refraction of field lines :: \frac{\tan\theta_1}{\tan\theta_2}=\frac{\varepsilon_1}{\varepsilon_2}
Displacement current :: \vec J_d=\varepsilon\frac{\partial\vec E}{\partial t}
Loss tangent :: \tan\delta=\frac\sigma{\omega\varepsilon}
Poynting theorem :: -\oint\vec S\cdot d\vec A=\frac{dW}{dt}+\int\sigma E^2dv
Average power density :: \vec S_{av}=\tfrac12\mathrm{Re}(\vec E\times\vec H^*)
Constants :: \varepsilon_0=8.854\times10^{-12}\ \text{F/m},\ \mu_0=4\pi\times10^{-7}\ \text{H/m}`,
planewave: R`Wave equation :: \nabla^2\vec E=\mu\varepsilon\frac{\partial^2\vec E}{\partial t^2}
Travelling wave :: E=E_0e^{-\alpha z}\cos(\omega t-\beta z)
Speed of light :: c=\frac1{\sqrt{\mu_0\varepsilon_0}}=3\times10^8\ \text{m/s}
Free-space impedance :: \eta_0=120\pi=377\ \Omega
Phase velocity and wavelength :: v_p=\frac\omega\beta,\ \lambda=\frac{2\pi}\beta
Propagation constant :: \gamma=\alpha+j\beta=\sqrt{j\omega\mu(\sigma+j\omega\varepsilon)}
Attenuation constant :: \alpha=\omega\sqrt{\frac{\mu\varepsilon}2\left[\sqrt{1+\left(\frac\sigma{\omega\varepsilon}\right)^2}-1\right]}
Phase constant :: \beta=\omega\sqrt{\frac{\mu\varepsilon}2\left[\sqrt{1+\left(\frac\sigma{\omega\varepsilon}\right)^2}+1\right]}
Impedance, any medium :: \eta=\sqrt{\frac{j\omega\mu}{\sigma+j\omega\varepsilon}}
Lossless :: \alpha=0,\ \beta=\omega\sqrt{\mu\varepsilon}
Low loss :: \alpha\approx\frac\sigma2\sqrt{\frac\mu\varepsilon}
Good conductor :: \alpha=\beta=\sqrt{\pi f\mu\sigma}=\frac1\delta
Impedance of a conductor :: \eta=\frac{1+j}{\sigma\delta}
Surface resistance :: R_s=\frac1{\sigma\delta}=\sqrt{\frac{\pi f\mu}\sigma}
Wavelength in a conductor :: \lambda=2\pi\delta
Skin depth with frequency :: \delta\propto\frac1{\sqrt f}
Direction rule :: \hat a_E\times\hat a_H=\hat a_k,\quad\vec H=\frac{\hat k\times\vec E}\eta
General direction :: \vec E=\vec E_0e^{-j\vec k\cdot\vec r},\ \vec k\cdot\vec E_0=0
Attenuation in decibels :: 1\ \text{Np}=8.686\ \text{dB}
Power after a distance :: P=P_0e^{-2\alpha z}
Average power, rms field :: \frac{E_{rms}^2}\eta
Group and phase velocity :: v_g=\frac{v_p}{1-\frac\omega{v_p}\frac{dv_p}{d\omega}}
Refractive index :: n=\sqrt{\mu_r\varepsilon_r}
Linear polarisation :: \delta=0\ \text{or}\ \pi
Circular polarisation :: E_x=E_y,\ \delta=\pm\tfrac\pi2
Handedness (wave along +z) :: E_y\text{ lags }E_x:\text{right},\ \text{leads}:\text{left}
Linear from two circular :: \text{RHCP}+\text{LHCP, equal}
Polarisation loss :: PLF=|\hat\rho_w\cdot\hat\rho_a|^2
Axial ratio :: AR=\frac{E_{major}}{E_{minor}},\ \text{circular }1,\ \text{linear }\infty`,
reflection: R`Transmission coefficient :: \tau=\frac{2\eta_2}{\eta_2+\eta_1}
Γ from permittivity (μ equal) :: \Gamma=\frac{\sqrt{\varepsilon_1}-\sqrt{\varepsilon_2}}{\sqrt{\varepsilon_1}+\sqrt{\varepsilon_2}}
Γ for the magnetic field :: \Gamma_H=-\Gamma_E
Power transmitted :: 1-|\Gamma|^2=|\tau|^2\frac{\eta_1}{\eta_2}
Perfect conductor :: \Gamma=-1,\ \tau=0
Standing wave at a conductor :: E=2E_0\sin\beta z\sin\omega t
Nodes of E at a conductor :: z=\frac{n\lambda}2\ \text{from the surface}
Standing wave ratio :: S=\frac{1+|\Gamma|}{1-|\Gamma|}
Law of reflection :: \theta_i=\theta_r
Snell in permittivity :: \frac{\sin\theta_t}{\sin\theta_i}=\sqrt{\frac{\varepsilon_1}{\varepsilon_2}}
Perpendicular polarisation :: \Gamma_\perp=\frac{\eta_2\cos\theta_i-\eta_1\cos\theta_t}{\eta_2\cos\theta_i+\eta_1\cos\theta_t}
Parallel polarisation :: \Gamma_\parallel=\frac{\eta_2\cos\theta_t-\eta_1\cos\theta_i}{\eta_2\cos\theta_t+\eta_1\cos\theta_i}
Transmission, perpendicular :: \tau_\perp=1+\Gamma_\perp
Transmission, parallel :: \tau_\parallel=(1+\Gamma_\parallel)\frac{\cos\theta_i}{\cos\theta_t}
Brewster, sine form :: \sin\theta_B=\sqrt{\frac{\varepsilon_2}{\varepsilon_1+\varepsilon_2}}
At Brewster's angle :: \theta_B+\theta_t=90^\circ
Critical angle, permittivity :: \sin\theta_c=\sqrt{\frac{\varepsilon_2}{\varepsilon_1}}
Beyond the critical angle :: |\Gamma|=1,\ \text{evanescent wave}
Quarter-wave coating :: \eta_2=\sqrt{\eta_1\eta_3},\ d=\frac\lambda4
Half-wave window :: d=\frac{n\lambda}2:\ \text{no reflection if }\eta_1=\eta_3
Input impedance of a slab :: \eta_{in}=\eta_2\frac{\eta_3+j\eta_2\tan\beta_2d}{\eta_2+j\eta_3\tan\beta_2d}`,
tline: R`Primary constants :: Z_0=\sqrt{\frac{R+j\omega L}{G+j\omega C}}
Propagation constant :: \gamma=\sqrt{(R+j\omega L)(G+j\omega C)}
Phase constant, lossless :: \beta=\omega\sqrt{LC}
Distortionless line :: \frac RL=\frac GC,\ \alpha=\sqrt{RG},\ Z_0=\sqrt{\frac LC}
Low-loss line :: \alpha\approx\tfrac12\left(\frac R{Z_0}+GZ_0\right)
Z₀ from open and short :: Z_0=\sqrt{Z_{oc}Z_{sc}}
Short-circuit line :: Z_{sc}=jZ_0\tan\beta l
Open-circuit line :: Z_{oc}=-jZ_0\cot\beta l
Line impedance with loss :: Z_{in}=Z_0\frac{Z_L+Z_0\tanh\gamma l}{Z_0+Z_L\tanh\gamma l}
Quarter-wave line :: Z_{in}=\frac{Z_0^2}{Z_L}
Half-wave line :: Z_{in}=Z_L
Eighth-wave line :: |Z_{in}|=Z_0\ \text{for real }Z_L
Reflection along the line :: \Gamma(d)=\Gamma_Le^{-j2\beta d}
Current reflection :: \Gamma_I=-\Gamma_V
Special loads :: \text{short }-1,\ \text{open }+1,\ \text{matched }0
|Γ| from VSWR :: |\Gamma|=\frac{S-1}{S+1}
VSWR, real load :: S=\frac{Z_L}{Z_0}\ \text{or}\ \frac{Z_0}{Z_L}\ (\ge1)
Largest and smallest voltage :: V_{max}=|V^+|(1+|\Gamma|),\ V_{min}=|V^+|(1-|\Gamma|)
Impedance at max and min :: Z_{max}=SZ_0,\ Z_{min}=\frac{Z_0}S
Max to max, max to min :: \frac\lambda2,\quad\frac\lambda4
First voltage minimum :: d_{min}=\frac\lambda{4\pi}(\theta_\Gamma+\pi)
First voltage maximum :: d_{max}=\frac\lambda{4\pi}\theta_\Gamma
Load from the first minimum :: Z_L=Z_0\frac{1-jS\tan\beta d_{min}}{S-j\tan\beta d_{min}}
Power to the load :: P=\frac{|V^+|^2}{2Z_0}(1-|\Gamma|^2)
Mismatch loss :: -10\log_{10}(1-|\Gamma|^2)
Coaxial line :: Z_0=\frac{60}{\sqrt{\varepsilon_r}}\ln\frac ba
Two-wire line :: Z_0=\frac{120}{\sqrt{\varepsilon_r}}\ln\frac{2D}{d}
Step on a line, start :: V^+=V_g\frac{Z_0}{Z_0+Z_g}
Step on a line, final :: V_\infty=V_g\frac{Z_L}{Z_L+Z_g}
Source reflection :: \Gamma_g=\frac{Z_g-Z_0}{Z_g+Z_0}
Time delay :: T=\frac lv
Reactive load :: |\Gamma|=1
Microstrip effective permittivity :: \varepsilon_{eff}\approx\frac{\varepsilon_r+1}2+\frac{\varepsilon_r-1}2\frac1{\sqrt{1+12h/w}}`,
smith: R`Resistance circle :: \text{centre}\left(\frac r{1+r},0\right),\ \text{radius }\frac1{1+r}
Reactance circle :: \text{centre}\left(1,\frac1x\right),\ \text{radius }\frac1{|x|}
Special points :: \text{centre: match},\ \text{left: short},\ \text{right: open}
Upper and lower halves :: \text{inductive},\ \text{capacitive}
VSWR on the chart :: S=r\ \text{on the right real axis}
Full turn :: \frac\lambda2=360^\circ
Impedance to admittance :: \text{turn }180^\circ
z from Γ :: z=\frac{1+\Gamma}{1-\Gamma}
Constant VSWR circle :: \text{radius }|\Gamma|
Open stub :: Y=jY_0\tan\beta l
Shorted stub admittance :: Y=-jY_0\cot\beta l
Single-stub match :: y(d)=1+jb,\ y_{stub}=-jb
S-matrix, port 2 :: b_2=S_{21}a_1+S_{22}a_2
Finding S₁₁ and S₂₁ :: S_{11}=\left.\frac{b_1}{a_1}\right|_{a_2=0},\ S_{21}=\left.\frac{b_2}{a_1}\right|_{a_2=0}
Reciprocal network :: S_{12}=S_{21},\ [S]=[S]^T
Lossless network :: [S]^H[S]=I
Lossless, columns :: S_{11}S_{12}^*+S_{21}S_{22}^*=0
Insertion loss :: -20\log_{10}|S_{21}|
Input reflection with a load :: \Gamma_{in}=S_{11}+\frac{S_{12}S_{21}\Gamma_L}{1-S_{22}\Gamma_L}
Series impedance Z :: S_{11}=\frac Z{Z+2Z_0},\ S_{21}=\frac{2Z_0}{Z+2Z_0}
Shunt admittance Y :: S_{11}=\frac{-Y}{Y+2Y_0},\ S_{21}=\frac{2Y_0}{Y+2Y_0}
Matched line, length l :: S_{11}=0,\ S_{21}=e^{-j\beta l}
Moving the reference plane :: S_{11}'=S_{11}e^{-j2\beta l}
S from Z :: [S]=([Z]-Z_0I)([Z]+Z_0I)^{-1}
Return loss to VSWR :: |\Gamma|=10^{-RL/20}
Three-port fact :: \text{cannot be lossless, reciprocal and matched}`,
waveguide: R`Cut-off wavelength :: \lambda_c=\frac2{\sqrt{(m/a)^2+(n/b)^2}}
Dominant mode :: TE_{10}:\ \lambda_c=2a,\ f_c=\frac c{2a}
Cut-off with a dielectric :: f_c=\frac c{2\sqrt{\varepsilon_r}}\sqrt{\left(\tfrac ma\right)^2+\left(\tfrac nb\right)^2}
Cut-off wavenumber :: k_c^2=\left(\frac{m\pi}a\right)^2+\left(\frac{n\pi}b\right)^2
Phase constant :: \beta=\sqrt{k^2-k_c^2}=\frac\omega v\sqrt{1-\left(\frac{f_c}f\right)^2}
Below cut-off :: \alpha=k_c\sqrt{1-\left(\frac f{f_c}\right)^2}
Phase velocity :: v_p=\frac c{\sqrt{1-(f_c/f)^2}}>c
Group velocity :: v_g=c\sqrt{1-(f_c/f)^2}<c
Wavelength relation :: \frac1{\lambda^2}=\frac1{\lambda_g^2}+\frac1{\lambda_c^2}
TM impedance :: \eta_{TM}=\eta\sqrt{1-(f_c/f)^2}
Impedance product :: \eta_{TE}\eta_{TM}=\eta^2
Bounce angle :: \sin\theta=\sqrt{1-(f_c/f)^2}\ \text{(from the normal)}
TE₁₀ field :: E_y=E_0\sin\frac{\pi x}ae^{-j\beta z}
TE₁₀ power :: P=\frac{E_0^2ab}{4\eta_{TE}}
Lowest TM mode :: TM_{11}
Degenerate modes :: TE_{mn}\ \text{and}\ TM_{mn}\ (m,n\ge1)
Single-mode band (a = 2b) :: \frac c{2a}<f<\frac ca
No TEM mode :: \text{in any single hollow conductor}
Circular guide, TE modes :: f_c=\frac{\chi'_{nm}c}{2\pi a}:\ \chi'_{11}=1.841,\chi'_{21}=3.054,\chi'_{01}=3.832
Circular guide, TM modes :: f_c=\frac{\chi_{nm}c}{2\pi a}:\ \chi_{01}=2.405,\ \chi_{11}=3.832
Circular guide, order :: TE_{11},TM_{01},TE_{21},TE_{01}/TM_{11}
Low-loss circular mode :: TE_{01}
Parallel plates :: f_c=\frac{mc}{2d},\ TEM:\ f_c=0
Rectangular cavity :: f=\frac c2\sqrt{\left(\tfrac ma\right)^2+\left(\tfrac nb\right)^2+\left(\tfrac pd\right)^2}
Dominant cavity mode :: TE_{101}\ (b<a<d)
Cavity Q :: Q=\omega\frac{\text{energy stored}}{\text{power lost}}
Attenuation in decibels per metre :: 8.686\,\alpha`,
antenna: R`Radiation intensity :: U=r^2S
Directivity :: D=\frac{4\pi U_{max}}{P_{rad}}
Gain :: G=\eta_rD
Radiation efficiency :: \eta_r=\frac{R_r}{R_r+R_l}
EIRP :: P_tG_t
Power density :: S=\frac{P_tG_t}{4\pi r^2}
Field from power :: E_{rms}=\frac{\sqrt{30P_tG_t}}r
Directivity from beamwidths :: D\approx\frac{41253}{\theta_E^\circ\theta_H^\circ}
Isotropic, in decibels :: G_{dBi}=G_{dBd}+2.15
Free-space path loss :: 20\log_{10}\frac{4\pi R}\lambda
Path loss, practical :: 32.44+20\log_{10}f_{MHz}+20\log_{10}R_{km}
Far field :: r\ge\frac{2D^2}\lambda
Near field, small dipole :: r=\frac\lambda{2\pi}
Radiated power :: P_{rad}=\tfrac12I_0^2R_r
Short dipole pattern :: E\propto\sin\theta,\ HPBW=90^\circ
Half-wave dipole pattern :: \frac{\cos(\frac\pi2\cos\theta)}{\sin\theta},\ HPBW=78^\circ
Half-wave dipole impedance :: 73+j42.5\ \Omega
Quarter-wave monopole :: R_r=36.5\ \Omega,\ D=3.28
Short monopole, height h :: R_r=160\pi^2\left(\frac h\lambda\right)^2
Small loop :: R_r=320\pi^4\left(\frac{NA}{\lambda^2}\right)^2
Folded dipole :: R_r=4\times73=292\ \Omega
Current shape and radiation resistance :: \text{uniform: }80\pi^2\left(\tfrac l\lambda\right)^2;\ \text{triangular: }20\pi^2\left(\tfrac l\lambda\right)^2
Effective area, half-wave dipole :: A_e=0.13\lambda^2
Effective area, short dipole :: A_e=0.119\lambda^2
Aperture antenna :: G=\frac{4\pi}{\lambda^2}\eta_{ap}A
Parabolic dish :: G=\eta\left(\frac{\pi D}\lambda\right)^2,\ HPBW\approx70^\circ\frac\lambda D
Two elements, in phase, λ/2 apart :: \left|\cos\left(\tfrac\pi2\cos\theta\right)\right|
Two elements, general :: 2\left|\cos\tfrac\psi2\right|
Broadside array :: \alpha=0,\ \theta=90^\circ
End-fire array :: \alpha=\pm\beta d
Steer to θ₀ :: \alpha=-\beta d\cos\theta_0
Nulls of an array :: \psi=\pm\frac{2\pi k}N,\ k\ne mN
No grating lobes :: d<\frac\lambda{1+|\cos\theta_0|}
First side lobe, uniform array :: -13.5\ \text{dB}
Broadside first-null width :: \approx\frac{2\lambda}{Nd}\ \text{rad}
End-fire first-null width :: 2\sqrt{\frac{2\lambda}{Nd}}\ \text{rad}
Directivity, uniform array :: \text{broadside }\frac{2Nd}\lambda,\ \text{end-fire }\frac{4Nd}\lambda
Pattern multiplication :: \text{element pattern}\times\text{array factor}
Radar range :: R_{max}=\left[\frac{P_tG^2\lambda^2\sigma}{(4\pi)^3P_{min}}\right]^{1/4}
Radio horizon :: d_{km}=4.12(\sqrt{h_t}+\sqrt{h_r})
Friis in decibels :: P_r=P_t+G_t+G_r-L_{fs}`,
fiber: R`Critical angle :: \theta_c=\sin^{-1}\frac{n_2}{n_1}
Relative index difference :: \Delta=\frac{n_1^2-n_2^2}{2n_1^2}\approx\frac{n_1-n_2}{n_1}
NA from Δ :: NA\approx n_1\sqrt{2\Delta}
Acceptance from another medium :: n_0\sin\theta_a=NA
Solid acceptance angle :: \Omega=\pi NA^2
Single-mode cut-off wavelength :: \lambda_c=\frac{2\pi aNA}{2.405}
Largest single-mode core radius :: a=\frac{2.405\lambda}{2\pi NA}
Modes, graded index :: \approx\frac{V^2}4
Graded-index profile :: n(r)=n_1\sqrt{1-2\Delta(r/a)^2}
Intermodal delay, step index :: \Delta T=\frac{Ln_1\Delta}c=\frac{L\,NA^2}{2n_1c}
Intermodal delay, graded index :: \Delta T=\frac{Ln_1\Delta^2}{8c}
Chromatic dispersion :: \Delta t=D\,L\,\Delta\lambda
Total pulse spread :: \sigma=\sqrt{\sigma_{modal}^2+\sigma_{chrom}^2}
Bit-rate limit :: B_T\le\frac1{2\Delta T}\ \text{(NRZ: }\frac{0.7}{\Delta T})
Bandwidth and distance :: BL=\text{constant}
Power after a length :: P(z)=P_0\,10^{-\alpha z/10}
Rayleigh scattering :: \propto\frac1{\lambda^4}
Low-loss windows :: 0.85,\ 1.31,\ 1.55\ \mu\text{m}
Values to know :: 0.2\ \text{dB/km at }1.55,\ \text{zero dispersion at }1.31\ \mu\text{m}
Link budget :: P_s=P_r+\alpha L+\text{connectors}+\text{splices}+\text{margin}
Core–cladding condition :: n_2<\frac\beta{k_0}<n_1
Power in dBm :: 10\log_{10}\frac P{1\ \text{mW}}`,
verbal: R`Each, every, either, neither :: \text{singular verb}
Either … or, neither … nor :: \text{verb agrees with the nearer subject}
Along with, as well as :: \text{verb agrees with the first subject}
A number of, the number of :: \text{plural},\quad\text{singular}
Conditionals :: \text{If I had known, I would have gone}
Unreal wish :: \text{I wish I were}
Than and as :: \text{compare like with like}
Fewer and less :: \text{countable},\ \text{uncountable}
Since and for :: \text{point in time},\ \text{length of time}
Who and whom :: \text{he},\ \text{him}
Affect and effect :: \text{verb},\ \text{noun}
Its and it's :: \text{possession},\ \text{it is}
Contrapositive is valid :: P\Rightarrow Q\equiv\neg Q\Rightarrow\neg P
Converse and inverse are not :: Q\Rightarrow P,\ \neg P\Rightarrow\neg Q
Not (all A are B) :: \text{some A are not B}
Not (some A are B) :: \text{no A is B}
Only if :: P\text{ only if }Q:\ P\Rightarrow Q
Unless :: P\text{ unless }Q:\ \neg Q\Rightarrow P
Paragraph order :: \text{opening}\to\text{pronoun links}\to\text{conclusion}`,
quantapt: R`Percentage change :: \frac{\text{new}-\text{old}}{\text{old}}\times100
Undo a rise of x% :: \frac{x}{100+x}\times100\%
Profit and loss :: \%=\frac{SP-CP}{CP}\times100
Discount :: SP=MP\left(1-\frac d{100}\right)
Two discounts :: d_1+d_2-\frac{d_1d_2}{100}
Simple interest :: SI=\frac{PRT}{100}
CI minus SI, two years :: P\left(\frac R{100}\right)^2
Rule of 72 :: \text{years to double}\approx\frac{72}R
Average :: \frac{\text{sum}}{\text{count}}
Weighted average :: \frac{\sum w_ix_i}{\sum w_i}
Mixture (alligation) :: \frac{q_1}{q_2}=\frac{c_2-m}{m-c_1}
Repeated dilution :: V\left(1-\frac xV\right)^n
Speed :: s=\frac dt,\ 1\ \text{km/h}=\tfrac5{18}\ \text{m/s}
Relative speed :: \text{same way }v_1-v_2,\ \text{opposite }v_1+v_2
Train passes a platform :: t=\frac{L_t+L_p}v
Boats :: \text{down }b+s,\ \text{up }b-s
Work, two people :: \frac{ab}{a+b}
Men, days and hours :: \frac{M_1D_1H_1}{W_1}=\frac{M_2D_2H_2}{W_2}
Pipes :: \frac1T=\frac1{fill}-\frac1{empty}
Ratio, componendo :: \frac ab=\frac cd\Rightarrow\frac{a+b}{a-b}=\frac{c+d}{c-d}
HCF and LCM :: HCF\times LCM=a\times b
Number of divisors :: N=p^aq^b:\ (a+1)(b+1)
Unit digit :: \text{powers repeat every }4
Trailing zeros in n! :: \left\lfloor\tfrac n5\right\rfloor+\left\lfloor\tfrac n{25}\right\rfloor+\cdots
Arithmetic progression :: a_n=a+(n-1)d,\ S=\tfrac n2(a+l)
Geometric progression :: a_n=ar^{n-1},\ S=\frac{a(r^n-1)}{r-1},\ S_\infty=\frac a{1-r}
Sums :: \sum n=\frac{n(n+1)}2,\ \sum n^2=\frac{n(n+1)(2n+1)}6,\ \sum n^3=\left[\frac{n(n+1)}2\right]^2
AM, GM and HM :: AM\ge GM\ge HM
Quadratic roots :: x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}
Sum and product of roots :: -\frac ba,\ \frac ca
Logs :: \log ab=\log a+\log b,\ \log_ab=\frac{\log b}{\log a}
Indices :: a^ma^n=a^{m+n},\ (a^m)^n=a^{mn}
Circle :: A=\pi r^2,\ C=2\pi r,\ \text{sector }\tfrac12r^2\theta
Triangle :: \tfrac12bh=\sqrt{s(s-a)(s-b)(s-c)},\ \text{equilateral }\tfrac{\sqrt3}4a^2
Cylinder and cone :: V=\pi r^2h,\ \tfrac13\pi r^2h
Sphere :: V=\tfrac43\pi r^3,\ S=4\pi r^2
Regular polygon :: \text{interior angle }\frac{(n-2)180^\circ}n,\ \text{diagonals }\frac{n(n-3)}2
Distance and slope :: \sqrt{\Delta x^2+\Delta y^2},\ m=\frac{\Delta y}{\Delta x}`,
logic: R`Painted cube, three faces :: 8
Cuts for most pieces of a cube :: \text{pieces}=(a+1)(b+1)(c+1)
Pizza with n straight cuts :: \frac{n(n+1)}2+1
Cubes in an n × n × n cube :: \sum k^3=\left[\frac{n(n+1)}2\right]^2
Squares on an n × n board :: \frac{n(n+1)(2n+1)}6
Rectangles on an m × n board :: {}^{m+1}C_2\cdot{}^{n+1}C_2
Triangles, side n (pointing up) :: \frac{n(n+1)(n+2)}6
Handshakes :: \frac{n(n-1)}2
Hands coincide :: \text{every }65\tfrac5{11}\ \text{min},\ 11\ \text{times in }12\ \text{h}
Hands at 90° :: 22\ \text{times in }12\ \text{h}
Speed of the hands :: \text{minute }6^\circ,\ \text{hour }0.5^\circ\ \text{per minute}
Mirror time :: 11{:}60-\text{time}
Odd days :: \text{year }1,\ \text{leap year }2,\ 100\ \text{years }5,\ 400\ \text{years }0
Leap year :: \div4\ \text{but not}\div100,\ \text{or}\div400
Two sets :: n(A\cup B)=n(A)+n(B)-n(A\cap B)
Three sets :: \sum n(A)-\sum n(A\cap B)+n(A\cap B\cap C)
All A are B, all B are C :: \text{all A are C}
Some A are B, all B are C :: \text{some A are C}
Two "some" statements :: \text{no conclusion}
Opposite faces of a die :: \text{sum }7\ \text{(standard die)}
Faces of a net :: \text{opposite faces are two apart in a row}
Fold n times, then punch :: 2^n\ \text{holes}
Round table seats :: (n-1)!,\ \text{necklace }\frac{(n-1)!}2
Letter positions :: A=1,\ E=5,\ J=10,\ O=15,\ T=20,\ Z=26
Opposite letters :: \text{positions add to }27
Directions, right turn :: N\to E\to S\to W`,
};
for (const t of TOPICS) t.all = [...t.formulas.map(([n, f], i) => ({ id: `${t.id}:${i}`, n, f, core: true })), ...(MORE[t.id] || '').split('\n').filter(Boolean).map((l, i) => { const k = l.indexOf(' :: '); return { id: `${t.id}:x${i}`, n: l.slice(0, k).trim(), f: l.slice(k + 4).trim() }; })];
const FCOUNT = TOPICS.reduce((a, t) => a + t.all.length, 0);
