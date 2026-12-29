// Subtopics of every topic, following the official GATE 2027 EC syllabus (IIT Madras) plus the common GATE sub-areas.
// Progress is stored by position (sub:<topic>:<index>), so only ever add new ones at the END of a line.
const SUBS = Object.fromEntries(String.raw`
linalg: Matrix algebra and determinants | Rank and linear independence | Vector spaces and basis | Solving Ax = b: none, one or many solutions | Eigenvalues and eigenvectors | Cayley–Hamilton theorem and diagonalisation
calculus: Limits and continuity | Mean value theorems | Taylor series | Partial derivatives | Maxima and minima | Definite and improper integrals | Multiple integrals
diffeq: First-order equations | Linear equations with constant coefficients | Complementary function and particular integral | Euler–Cauchy equation | Variation of parameters | Initial and boundary value problems | Partial differential equations by separating variables
vector: Vectors in plane and space | Gradient and directional derivative | Divergence and curl | Line, surface and volume integrals | Green's theorem | Gauss's divergence theorem | Stokes' theorem
complex: Analytic functions and Cauchy–Riemann | Cauchy's integral theorem | Cauchy's integral formula | Sequences, series and convergence tests | Taylor and Laurent series | Poles and residues | Residue theorem
probability: Mean, median, mode and standard deviation | Counting and combinatorial probability | Conditional probability and Bayes' theorem | Random variables, PDF and CDF | Binomial and Poisson distributions | Uniform, exponential and normal distributions | Joint probability | Correlation and regression
circuits: KCL, KVL and dependent sources | Node and mesh analysis | Superposition | Thevenin's and Norton's theorems | Maximum power transfer | Reciprocity | Wye–delta transformation
ac: Phasors and impedance | RMS and average values | Complex power and power factor | Maximum power transfer in AC | Series and parallel resonance | Quality factor and bandwidth
transient: Initial and final conditions | RC and RL step response | Time constant by inspection | Series and parallel RLC | Overdamped, critical and underdamped cases | Solving circuits with Laplace
twoport: z and y parameters | h and ABCD parameters | Converting between parameter sets | Reciprocity and symmetry | Series, parallel and cascade connections | Two-port with source and load
lti: Linearity and time invariance | Causality and stability | Impulse response | Convolution | Poles and zeros | Frequency response | Group delay and phase delay
fourier: Fourier series coefficients | Symmetry and harmonics | Fourier transform pairs | Transform properties | Parseval's theorem and energy | Spectrum of periodic signals
sampling: Nyquist sampling theorem | Aliasing | Spectrum of a sampled signal | Ideal reconstruction | Zero-order hold and flat-top sampling | Bandpass sampling
laplace: Laplace transform and ROC | Laplace properties | Initial and final value theorems | Inverse by partial fractions | z-transform and ROC | z-transform properties | Stability from the poles
dsp: DTFT | DFT and its properties | Linear and circular convolution | FFT | FIR filter design | IIR filter design | Linear phase filters
bands: Formation of energy bands | Intrinsic and extrinsic semiconductors | Direct and indirect band gaps | Fermi level and Fermi function | Equilibrium carrier concentration | Mass action and charge neutrality
transport: Drift current and mobility | Conductivity and resistivity | Diffusion current | Einstein relation | Generation and recombination | Poisson and continuity equations | Hall effect
pn: Built-in potential and depletion width | Charge and field profiles | Diode current equation | Junction and diffusion capacitance | Zener diode and breakdown | Temperature effects
bjt: Transistor action and regions | Current gains α and β | Minority carrier profiles | Early effect | Ebers–Moll model | Leakage and breakdown
moscap: Accumulation, depletion and inversion | Band diagrams | Flat-band voltage and oxide charge | Threshold voltage | C–V curves
mosfet: Regions and I–V equations | Threshold voltage and body effect | Channel-length modulation | Transconductance and output resistance | Subthreshold conduction | Scaling | Short-channel effects
opto: LED | Photodiode | Absorption and cut-off wavelength | Solar cell I–V curve | Fill factor and efficiency
diodeckt: Diode models and load line | Clipping circuits | Clamping circuits | Half-wave and full-wave rectifiers | Capacitor filter and ripple | Zener regulator | Voltage multipliers
amp: BJT biasing | MOSFET biasing | AC coupling and bypass capacitors | Small-signal models | Common emitter and common source | Followers and common base or gate | Input and output resistance
freqresp: Low-frequency cut-off | High-frequency transistor models | Miller effect | Upper cut-off frequency | Open-circuit time constants | Gain–bandwidth product
diffpair: BJT differential pair | MOS differential pair | Differential and common-mode gain | CMRR | Current mirrors | Active load
opamp: Ideal op-amp rules | Inverting and non-inverting amplifiers | Summers and difference amplifiers | Integrators and differentiators | Instrumentation amplifier | Active filters | Offset, slew rate and finite gain
osc: Schmitt trigger | Barkhausen criterion | RC phase-shift and Wien bridge oscillators | Colpitts and Hartley oscillators | Astable circuits and the 555 timer
compensation: Loop gain and stability | Gain margin and phase margin | Dominant-pole compensation | Miller compensation and pole splitting | Right half-plane zero
numbers: Binary, octal and hexadecimal | Signed numbers and two's complement | Addition, subtraction and overflow | Fixed-point numbers | Floating-point numbers, IEEE 754
kmap: Boolean identities | Minterms and maxterms | SOP and POS forms | Karnaugh maps | Don't-care conditions | Prime and essential implicants
cmos: Logic gates and universal gates | Static CMOS gate design | Transistor sizing | Noise margins | Propagation delay | Power dissipation
comb: Adders and subtractors | Carry look-ahead | Multipliers and comparators | Code converters | Multiplexers | Decoders and encoders
seq: Latches and flip-flops | Flip-flop conversion | Ripple and synchronous counters | Shift registers, ring and Johnson counters | Mealy and Moore machines | Sequence detectors
timing: Propagation and contamination delay | Setup time | Hold time | Critical path and highest clock | Clock skew
converters: Sample and hold | Quantisation and resolution | Weighted-resistor and R–2R DACs | Flash ADC | Successive approximation ADC | Counter and dual-slope ADCs
memory: ROM | SRAM cell | DRAM cell and refresh | Memory organisation and address decoding | Building larger memories
coa: Machine instructions | Addressing modes | ALU and data path | Control unit | Instruction pipelining | Hazards and stalls
blocks: Basic components, open and closed loop | Feedback principle | Transfer functions | Block diagram reduction | Signal flow graphs and Mason's rule | Sensitivity
time: First-order response | Second-order response | Overshoot, rise and settling time | System type and error constants | Steady-state error | Dominant poles
routh: Characteristic equation and stability | Routh array | Zero in the first column | Row of zeros | Range of K for stability
rootlocus: Angle and magnitude conditions | Asymptotes and centroid | Breakaway points | Crossing the imaginary axis | Departure and arrival angles | Adding poles and zeros
bode: Magnitude plot and slopes | Phase plot | Gain margin and phase margin | Transfer function from a plot | Error constants from a plot | Resonant peak and bandwidth
nyquist: Polar plots | Nyquist criterion | Counting encirclements of −1 | Poles on the imaginary axis | Margins from the plot | Systems with time delay
pid: P, I and D actions | PI and PD controllers | PID controller | Lead compensator | Lag compensator | Lag–lead compensator
state: State variable models | Transfer function from a state model | State transition matrix | Solving the state equations | Controllability | Observability | Canonical forms
random: Random processes and stationarity | Autocorrelation | Power spectral density | White noise | Filtering noise through LTI systems | Gaussian processes
am: AM signal and modulation index | Power and efficiency | DSB-SC, SSB and VSB | Spectra of AM | AM demodulation | Superheterodyne receiver and image frequency
fm: Phase and frequency modulation | Narrowband and wideband FM | Carson's rule | Spectra of FM and Bessel functions | FM demodulation
info: Entropy | Source coding and Huffman codes | Mutual information | Binary symmetric and erasure channels | Channel capacity theorem
pcm: Quantisation and SQNR | PCM bit rate and bandwidth | Companding | DPCM | Delta modulation | Time-division multiplexing
digmod: ASK, FSK and PSK | QPSK and QAM | Constellations and energy | Bandwidth and spectral efficiency | Intersymbol interference and Nyquist's condition | Raised cosine pulses
detection: MAP and ML detection | Matched filter receiver | Q function | SNR and BER of binary schemes | Error rates of M-ary schemes
coding: Hamming distance, detection and correction | Linear block codes | Generator and parity-check matrices | Hamming codes | Syndrome decoding | CRC
maxwell: Electric fields and Gauss's law | Magnetic fields and Ampère's law | Faraday's law | Maxwell's equations, both forms | Displacement current | Boundary conditions | Wave equation | Poynting vector
planewave: Uniform plane waves | Lossless and lossy media | Skin depth | Polarisation | Phase and group velocity | Power carried by a wave
reflection: Normal incidence | Standing waves | Oblique incidence and Snell's law | Parallel and perpendicular polarisation | Brewster angle | Critical angle and total reflection
tline: Transmission line equations | Characteristic impedance | Reflection coefficient and VSWR | Input impedance and impedance transformation | Open, shorted and matched lines | Quarter-wave transformer | Lossy and distortionless lines
smith: Reading the Smith chart | Impedance and admittance on the chart | Impedance matching | Stub matching | S-parameters | Reciprocal and lossless networks
waveguide: Modes of a rectangular waveguide | Cut-off frequency | Dominant TE₁₀ mode | Guide wavelength and velocities | Wave impedance | Circular waveguides
antenna: Directivity, gain and efficiency | Effective area and Friis equation | Dipole antennas | Monopole antennas | Array factor | Linear arrays
fiber: Light guidance by total reflection | Numerical aperture | Modes and V number | Dispersion | Attenuation and link budget
verbal: Tenses, articles and prepositions | Subject–verb agreement | Vocabulary, idioms and phrases | Reading comprehension | Ordering sentences | Critical reasoning
quantapt: Ratios and percentages | Powers, exponents and logarithms | Permutations, combinations and series | Time, speed and work | Mensuration and geometry | Elementary statistics and probability | Graphs, tables and data interpretation
logic: Deduction and induction | Analogies | Numerical relations and reasoning | Mirroring and rotation of shapes | Paper folding and cutting | Patterns in 2D and 3D
`.trim().split('\n').map(l => { const i = l.indexOf(':'); return [l.slice(0, i), l.slice(i + 1).split('|').map(s => s.trim())]; }));
