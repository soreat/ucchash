# কাজ, ক্ষমতা ও শক্তি
---

## কাজের ধারণা

> প্রযুক্ত বল এবং বলের দিকে সরণের উপাংশের গুণফলকে **কাজ ($W$)** বলে।

$$\boxed{\enspace W = Fs\cos\theta = \vec{F} \cdot \vec{s} \enspace}$$
$$\boxed{\enspace dW = \tau\,d\theta \enspace}$$

> [!note] কাজ সম্পর্কিত মৌলিক তথ্য
> - বল যতক্ষণ ক্রিয়া করে, ঠিক ততক্ষণের সরণই কাজের হিসাবে নিতে হবে।
> - **ধ্রুব টর্কে কৌণিক কাজ:** $W = \tau\theta$
> - **ধ্রুব বল (Constant Force):** যে বল সরণের ওপর নির্ভর করে না (অর্থাৎ সরণের সাথে বলের মান পরিবর্তিত হয় না)।
>   - *Example: $s = 1\,m$-এ $F = 5\,N$, আবার $s = 2\,m$-এও $F = 5\,N$।*
> - **পরিবর্তনশীল বল (Variable Force):** যে বল সরণের ওপর নির্ভর করে।
>   - *Example:* $F = (2x)\,N$ ($x = 1\,m \Rightarrow F = 2\,N$, $x = 2\,m \Rightarrow F = 4\,N$)
>   - মহাকর্ষ বল: $F = \frac{GMm}{r^2}$
>   - কুলম্ব বল: $F = \frac{C q_1 q_2}{r^2}$
>   - স্প্রিং বল: $F_s = -kx$
> - মহাকর্ষ বলে দুটি বস্তু বা কুলম্ব বলে দুটি চার্জ আকর্ষণের ফলে যত কাছাকাছি আসে, দূরত্ব পরিবর্তিত হতে থাকে এবং বলের মানও পরিবর্তিত হয়। এ ধরনের পরিবর্তনশীল বল দ্বারা কৃতকাজ নির্ণয় করতে **সমাকলন (Integration)** করতে হয়।

---

## ধ্রুব বল দ্বারা কৃতকাজ

কাজকে দুইভাবে ব্যাখ্যা করা যায়:
- $W = \text{বল} \times \text{বলের দিকে সরণের উপাংশের মান} = F(s\cos\theta)$
- $W = \text{সরণ} \times \text{সরণের দিকে বলের উপাংশের মান} = s(F\cos\theta)$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Left: Force & Displacement components
  \draw[->, very thick, blue] (0.5, 1.0) -- (3.8, 1.0) node[right] {$\vec{F}$};
  \draw[->, very thick, red] (0.5, 1.0) -- (3.0, 2.8) node[above right] {$\vec{s}$};
  \draw[dashed, gray] (3.0, 2.8) -- (3.0, 1.0);
  \draw[thick] (1.3, 1.0) arc (0:36:0.8);
  \node at (1.55, 1.32) {$\theta$};
  \draw[<->, thick, teal] (0.5, 0.55) -- (3.0, 0.55);
  \node[below, teal] at (1.75, 0.5) {$s\cos\theta$};
  \node at (2.1, 3.4) {$\mathrm{Positive\ Work}\ (0^\circ \le \theta < 90^\circ)$};

  % Right: Negative Work
  \draw[->, very thick, blue] (6.8, 1.0) -- (9.3, 1.0) node[right] {$\vec{F}$};
  \draw[dashed, gray] (4.8, 1.0) -- (6.8, 1.0);
  \draw[->, very thick, red] (6.8, 1.0) -- (5.1, 2.7) node[above left] {$\vec{s}$};
  \draw[dashed, gray] (5.1, 2.7) -- (5.1, 1.0);
  \draw[thick] (7.5, 1.0) arc (0:135:0.7);
  \node at (7.05, 1.95) {$\theta$};
  \draw[<->, thick, orange] (5.1, 0.55) -- (6.8, 0.55);
  \node[below, orange] at (5.95, 0.5) {$s\cos\theta$};
  \node at (7.2, 3.4) {$\mathrm{Negative\ Work}\ (90^\circ < \theta \le 180^\circ)$};
\end{tikzpicture}
\end{document}
```

> [!note] কাজের প্রকারভেদ
> - **ধনাত্মক কাজ:** যখন বলের দিকে সরণের উপাংশ থাকে ($0^\circ \le \theta < 90^\circ$)।
> - **ঋণাত্মক কাজ:** যখন বলের বিপরীত দিকে সরণের উপাংশ থাকে ($90^\circ < \theta \le 180^\circ$)।

### ধ্রুব বলের গ্রাফ

ধ্রুব বলের ক্ষেত্রে $F$ বনাম $s\cos\theta$ লেখচিত্রের নিচের আয়তক্ষেত্রের ক্ষেত্রফল কৃতকাজের সমান:

$$W = F \cdot s\cos\theta = \text{দৈর্ঘ্য} \times \text{প্রস্থ} = \text{আয়তক্ষেত্রের ক্ষেত্রফল}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Shaded rectangle
  \fill[blue!15] (0, 0) rectangle (5.0, 3.2);

  % Axes
  \draw[->, thick] (0, 0) -- (6.5, 0) node[right] {$s\cos\theta$};
  \draw[->, thick] (0, 0) -- (0, 4.2) node[above] {$F$};
  \node[below left] at (0, 0) {$0$};

  % Graph boundary
  \draw[very thick, blue] (0, 3.2) -- (5.0, 3.2) -- (5.0, 0);
  \node[blue] at (2.5, 1.6) {$W = F s \cos\theta$};
\end{tikzpicture}
\end{document}
```

---

> [!important] 01: একটি বস্তুর ওপর $(2\hat{i} + 2\hat{j} - 4\hat{k})\,N$ বল প্রযুক্ত হওয়ায় বস্তুটি স্থানান্তরিত হয়ে $(3, 3, 1)$ বিন্দু থেকে $(5, 0, 6)$ বিন্দুতে গেল। বলের দ্বারা কৃতকাজ এবং বল ও সরণের মধ্যবর্তী কোণ কত?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > প্রযুক্ত বল, $\vec{F} = (2\hat{i} + 2\hat{j} - 4\hat{k})\,N$  
> > আদি অবস্থান, $A(3, 3, 1)$  
> > শেষ অবস্থান, $B(5, 0, 6)$
> >
> > ---
> >
> > $\Rightarrow$ **সরণ ভেক্টর ($\vec{s}$):**
> >
> > $$
> > \vec{s} = (5 - 3)\hat{i} + (0 - 3)\hat{j} + (6 - 1)\hat{k}
> > $$
> >
> > $$
> > = (2\hat{i} - 3\hat{j} + 5\hat{k})\,m
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **বলের দ্বারা কৃতকাজ ($W$):**
> >
> > আমরা জানি,
> >
> > $$
> > W = \vec{F} \cdot \vec{s}
> > $$
> >
> > $$
> > = (2\hat{i} + 2\hat{j} - 4\hat{k}) \cdot (2\hat{i} - 3\hat{j} + 5\hat{k})
> > $$
> >
> > $$
> > = (2 \times 2) + (2 \times -3) + (-4 \times 5)
> > $$
> >
> > $$
> > = 4 - 6 - 20
> > $$
> >
> > $$
> > = \boxed{\enspace -22\,J \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **বল ও সরণের মধ্যবর্তী কোণ ($\theta$):**
> >
> > বলের মান,
> >
> > $$
> > F = \sqrt{2^2 + 2^2 + (-4)^2}
> > $$
> >
> > $$
> > = \sqrt{4 + 4 + 16} = \sqrt{24}\,N
> > $$
> >
> > সরণের মান,
> >
> > $$
> > s = \sqrt{2^2 + (-3)^2 + 5^2}
> > $$
> >
> > $$
> > = \sqrt{4 + 9 + 25} = \sqrt{38}\,m
> > $$
> >
> > আমরা জানি, $\vec{F} \cdot \vec{s} = Fs\cos\theta$। সুতরাং,
> >
> > $$
> > \theta = \cos^{-1}\left(\frac{\vec{F} \cdot \vec{s}}{Fs}\right)
> > $$
> >
> > $$
> > = \cos^{-1}\left(\frac{-22}{\sqrt{24} \times \sqrt{38}}\right)
> > $$
> >
> > $$
> > = \cos^{-1}\left(\frac{-22}{\sqrt{912}}\right)
> > $$
> >
> > $$
> > = \boxed{\enspace 136.76^\circ \enspace}
> > $$

> [!important] 02: অনুভূমিকের সাথে $30^\circ$ কোণে হেলানো $8\,m$ দৈর্ঘ্যের একটি মই বেয়ে $60\,kg$ ভরের একজন লোক $10\,kg$ ভরের একটি বোঝা তুলল। লোকটি দ্বারা সম্পাদিত কাজের মান কত?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Ground and vertical wall
>   \draw[very thick] (0.5, 0.5) -- (6.5, 0.5);
>   \draw[dashed, gray] (5.5, 0.5) -- (5.5, 3.4);
>
>   % Ladder
>   \draw[very thick, blue] (0.8, 0.5) -- (5.5, 3.21);
>   \node[above left, blue] at (3.1, 2.0) {$s = 8\,\mathrm{m}$};
>
>   % 30 degree angle
>   \draw[thick] (1.9, 0.5) arc (0:30:1.1);
>   \node at (2.25, 0.8) {$30^\circ$};
>
>   % Force vector at mid-point
>   \fill[red] (3.15, 1.85) circle (0.1);
>   \draw[->, very thick, red] (3.15, 1.85) -- (3.15, 3.5);
>   \node[left, red] at (3.1, 3.0) {$F = mg$};
>   \draw[->, thick, gray] (3.15, 1.85) -- (3.15, 0.7);
>   \node[right, gray] at (3.2, 1.0) {$W = mg$};
>
>   % 60 degree angle between F and s
>   \draw[thick, teal] (3.15, 2.55) arc (90:30:0.7);
>   \node[teal] at (3.6, 2.65) {$60^\circ$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > এখানে লোকটি নিজের ও বোঝার মোট ওজনের বিরুদ্ধে খাড়া উপরের দিকে সমপরিমাণ বল ($F = mg$) প্রয়োগ করে মই বেয়ে $s = 8\,m$ পথ অতিক্রম করেছে।
> >
> > দেওয়া আছে,  
> > মোট ভর, $m = (60 + 10)\,kg = 70\,kg$  
> > মইয়ের দৈর্ঘ্য (সরণ), $s = 8\,m$  
> > অভিকর্ষজ ত্বরণ, $g = 9.8\,m\,s^{-2}$
> >
> > যেহেতু মই অনুভূমিকের সাথে $30^\circ$ কোণে হেলানো, তাই খাড়া উপরের দিকে প্রযুক্ত বল ($F$) এবং মই বরাবর সরণ ($s$)-এর মধ্যবর্তী কোণ,
> >
> > $$
> > \theta = 90^\circ - 30^\circ = 60^\circ
> > $$
> >
> > আমরা জানি,
> >
> > $$
> > W = Fs\cos\theta
> > $$
> >
> > $$
> > = mg s \cos 60^\circ
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > W = 70 \times 9.8 \times 8 \times \cos 60^\circ
> > $$
> >
> > $$
> > = 70 \times 9.8 \times 8 \times \frac{1}{2}
> > $$
> >
> > $$
> > = \boxed{\enspace 2744\,J \enspace}
> > $$

---

## পরিবর্তনশীল বল দ্বারা কৃতকাজ

> কোনো বস্তুর ওপর প্রযুক্ত বল যদি অবস্থানের ফাংশন $F = f(x)$ হয়, তবে $x_i$ অবস্থান হতে $x_f$ অবস্থানে সরণের জন্য কৃতকাজকে ক্ষুদ্র ক্ষুদ্র অসংখ্য সরণ $\Delta x$ ($\Delta x \to 0$, যাকে $dx$ বলে)-এর কাজের সমষ্টি বা নির্দিষ্ট সমাকলনের মাধ্যমে নির্ণয় করা হয়।

$$\boxed{\enspace W = \int_{x_i}^{x_f} f(x)\,dx \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Axes
  \draw[->, thick] (0, 0) -- (8.2, 0) node[right] {$x$};
  \draw[->, thick] (0, 0) -- (0, 5.0) node[above] {$F$};

  % Vertical strips from x=1.2 to x=6.8
  \foreach \x in {1.2, 1.6, 2.0, 2.4, 2.8, 3.2, 3.6, 4.0, 4.4, 4.8, 5.2, 5.6, 6.0, 6.4} {
    \fill[blue!12] (\x, 0) rectangle ({\x+0.4}, {2.2 + 0.05*(\x - 1.2)*(\x - 1.2)});
    \draw[blue!60] (\x, 0) -- (\x, {2.2 + 0.05*(\x - 1.2)*(\x - 1.2)});
  }
  \draw[thick, blue] (6.8, 0) -- (6.8, {2.2 + 0.05*(6.8 - 1.2)*(6.8 - 1.2)});

  % Curve f(x)
  \draw[very thick, red] plot[domain=1.2:6.8, samples=100] (\x, {2.2 + 0.05*(\x - 1.2)*(\x - 1.2)});
  \node[above, red] at (4.0, 3.2) {$F = f(x)$};

  % Limits and dx annotation
  \node[below] at (1.2, -0.05) {$x_i$};
  \node[below] at (6.8, -0.05) {$x_f$};
  \draw[<->, thick, teal] (3.6, -0.5) -- (4.0, -0.5);
  \node[below, teal] at (3.8, -0.55) {$dx$};
  \node[above] at (1.4, 2.25) {$f(x_1)$};
  \node[above] at (6.5, 3.85) {$f(x_\infty)$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof
> ধরি, $x_i$ হতে $x_f$ পর্যন্ত মোট সরণকে অত্যন্ত ক্ষুদ্র $dx$ পুরুত্বের অসংখ্য ফালিতে ভাগ করা হলো। প্রতিটি ফালির জন্য বল প্রায় ধ্রুবক বিবেচনা করলে মোট কৃতকাজ,
>
> $$
> W = f(x_1)\,dx + f(x_2)\,dx + \dots + f(x_\infty)\,dx
> $$
>
> $$
> = \lim_{\Delta x \to 0} \sum_{n=1}^{\infty} f(x_n)\,\Delta x
> $$
>
> অতএব, নির্দিষ্ট সমাকলনের সংজ্ঞানুসারে,
>
> $$
> \boxed{\enspace W = \int_{x_i}^{x_f} f(x)\,dx \enspace}
> $$

> [!note] সাধারণ ও কৌণিক রূপ
> - যেকোনো দিকে ক্ষুদ্র সরণ $d\vec{r}$ হলে,
>   $$W = \int \vec{F} \cdot d\vec{r} = \int f(r)\,dr\cos\theta$$
> - পরিবর্তনশীল টর্কে কৌণিক কৃতকাজ:
>   $$W = \int_{\theta_i}^{\theta_f} \tau\,d\theta$$

---

> [!important] 03: নিচের $F$ বনাম $x$ লেখচিত্র হতে $x = 0$ থেকে $x = 8\,m$ পর্যন্ত কৃতকাজ নির্ণয় কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Shaded regions
>   \fill[blue!15] (0, 0) rectangle (3.0, 3.2);
>   \fill[teal!15] (3.0, 0) -- (3.0, 3.2) -- (6.0, 0) -- cycle;
>
>   % Axes
>   \draw[->, thick] (0, 0) -- (7.2, 0) node[right] {$x\,(\mathrm{m})$};
>   \draw[->, thick] (0, 0) -- (0, 4.2) node[above] {$F\,(\mathrm{N})$};
>   \node[below left] at (0, 0) {$0$};
>
>   % Plot
>   \draw[very thick, blue] (0, 3.2) -- (3.0, 3.2) -- (6.0, 0);
>   \draw[dashed, thick] (3.0, 3.2) -- (3.0, 0);
>
>   % Labels
>   \node[left] at (0, 3.2) {$8$};
>   \node[below] at (3.0, -0.05) {$4$};
>   \node[below] at (6.0, -0.05) {$8$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > আমরা জানি, $F$ বনাম $x$ লেখচিত্রের নিচের মোট ক্ষেত্রফল কৃতকাজের সমান।
> >
> > লেখচিত্রটি একটি আয়তক্ষেত্র ($x = 0$ থেকে $4\,m$) এবং একটি ত্রিভুজ ($x = 4$ থেকে $8\,m$)-এর সমন্বয়ে গঠিত।
> >
> > সুতরাং, মোট কৃতকাজ,
> >
> > $$
> > W = \text{আয়তক্ষেত্রের ক্ষেত্রফল} + \text{ত্রিভুজের ক্ষেত্রফল}
> > $$
> >
> > $$
> > = (8 \times 4) + \frac{1}{2} \times (8 - 4) \times 8
> > $$
> >
> > $$
> > = 32 + \frac{1}{2} \times 4 \times 8
> > $$
> >
> > $$
> > = 32 + 16
> > $$
> >
> > $$
> > = \boxed{\enspace 48\,J \enspace}
> > $$

> [!important] 04: নিচের $F$ বনাম $x$ লেখচিত্র হতে $x = 0$ থেকে $x = 15\,m$ পর্যন্ত মোট কৃতকাজ নির্ণয় কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Shaded positive areas
>   \fill[blue!12] (0, 0) rectangle (2.5, 2.0);
>   \fill[teal!15] (2.5, 0) -- (2.5, 2.0) -- (4.0, 3.0) -- (4.0, 0) -- cycle;
>   \fill[blue!15] (4.0, 0) -- (4.0, 3.0) -- (5.5, 0) -- cycle;
>   % Shaded negative area
>   \fill[red!15] (5.5, 0) -- (6.5, -2.5) -- (7.5, 0) -- cycle;
>
>   % Axes
>   \draw[->, thick] (0, 0) -- (8.4, 0) node[right] {$x\,(\mathrm{m})$};
>   \draw[->, thick] (0, -3.0) -- (0, 3.8) node[above] {$F\,(\mathrm{N})$};
>   \node[below left] at (0, 0) {$0$};
>
>   % Curve
>   \draw[very thick, blue] (0, 2.0) -- (2.5, 2.0) -- (4.0, 3.0) -- (5.5, 0) -- (6.5, -2.5) -- (7.5, 0);
>
>   % Helper dashed lines
>   \draw[dashed, gray] (2.5, 2.0) -- (2.5, 0);
>   \draw[dashed, gray] (4.0, 3.0) -- (4.0, 0);
>   \draw[dashed, gray] (0, 3.0) -- (4.0, 3.0);
>   \draw[dashed, gray] (0, -2.5) -- (6.5, -2.5);
>
>   % Width 3 annotation
>   \draw[<->, thick, red] (2.5, 1.1) -- (4.0, 1.1);
>   \node[above, red] at (3.25, 1.15) {$3$};
>
>   % Axis ticks and labels
>   \node[left] at (0, 2.0) {$4$};
>   \node[left] at (0, 3.0) {$6$};
>   \node[left] at (0, -2.5) {$-5$};
>   \node[below] at (2.5, -0.05) {$5$};
>   \node[below] at (4.0, -0.05) {$8$};
>   \node[above right] at (5.5, 0.05) {$11$};
>   \node[below] at (7.5, -0.05) {$15$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > এখানে $x$-অক্ষের উপরের ক্ষেত্রফলগুলো ধনাত্মক কাজ এবং নিচের ক্ষেত্রফলটি ঋণাত্মক কাজ নির্দেশ করে।
> >
> > - $x = 0$ থেকে $5\,m$ (আয়তক্ষেত্র):
> >
> > $$
> > W_1 = 4 \times 5 = 20\,J
> > $$
> >
> > - $x = 5$ থেকে $8\,m$ (ট্রাপিজিয়াম, প্রস্থ $= 8 - 5 = 3\,m$):
> >
> > $$
> > W_2 = \frac{1}{2} (4 + 6) \times 3 = 15\,J
> > $$
> >
> > - $x = 8$ থেকে $11\,m$ (উপরের ত্রিভুজ, ভূমি $= 11 - 8 = 3\,m$):
> >
> > $$
> > W_3 = \frac{1}{2} \times 3 \times 6 = 9\,J
> > $$
> >
> > - $x = 11$ থেকে $15\,m$ (নিচের ত্রিভুজ, ভূমি $= 15 - 11 = 4\,m$):
> >
> > $$
> > W_4 = \frac{1}{2} \times 4 \times (-5) = -10\,J
> > $$
> >
> > অতএব, মোট কৃতকাজ,
> >
> > $$
> > W = W_1 + W_2 + W_3 + W_4
> > $$
> >
> > $$
> > = 20 + 15 + 9 - 10
> > $$
> >
> > $$
> > = \boxed{\enspace 34\,J \enspace}
> > $$

> [!important] 05: $f(x) = \sin(\pi x)$ বলের ক্রিয়ায় $(-3 \le x \le +3)$ ব্যবধিতে কৃতকাজ নির্ণয় কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Axes (shifted origin at x=4.5, y=2.0)
>   \draw[->, thick] (0.5, 2.0) -- (8.6, 2.0) node[right] {$x$};
>   \draw[->, thick] (4.5, 0.4) -- (4.5, 3.8) node[above] {$f(x)$};
>
>   % Ticks for -3 to +3 (1 unit = 1.2)
>   \foreach \k in {-3, -2, -1, 1, 2, 3} {
>     \draw[thick] ({4.5 + 1.2*\k}, 2.08) -- ({4.5 + 1.2*\k}, 1.92) node[below] {$\k$};
>   }
>   \node[below left] at (4.5, 1.95) {$0$};
>
>   % Plot f(x) = sin(pi * x) -> sin(180 * x_val)
>   \draw[very thick, blue] plot[domain=-3:3, samples=180] ({4.5 + 1.2*\x}, {2.0 + 1.2*sin(180*\x)});
>   \node[blue] at (6.8, 3.55) {$f(x) = \sin(\pi x)$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > আমরা জানি, পরিবর্তনশীল বলের জন্য কৃতকাজ,
> >
> > $$
> > W = \int_{-3}^{3} \sin(\pi x)\,dx
> > $$
> >
> > সমাকলন করে পাই,
> >
> > $$
> > W = \left[-\frac{\cos(\pi x)}{\pi}\right]_{-3}^{3}
> > $$
> >
> > $$
> > = -\left(\frac{\cos 3\pi}{\pi} - \frac{\cos(-3\pi)}{\pi}\right)
> > $$
> >
> > যেহেতু $\cos(-\theta) = \cos\theta$, তাই $\cos(-3\pi) = \cos 3\pi$।
> >
> > সুতরাং,
> >
> > $$
> > W = -\left(\frac{\cos 3\pi}{\pi} - \frac{\cos 3\pi}{\pi}\right)
> > $$
> >
> > $$
> > = \boxed{\enspace 0 \enspace}
> > $$
> >
> > **ব্যাখ্যা:** গ্রাফ থেকে দেখা যায় যে $\sin(\pi x)$ একটি বিজোড় ফাংশন হওয়ায় $y$-অক্ষের ডানপাশে যতটুকু কাজ হয়, বামপাশে তার ঠিক বিপরীত চিহ্নের সমান কাজ হয়। যেহেতু ব্যবধিটি উভয় পাশে সমান ($3$ একক করে), তাই নিট ক্ষেত্রফল বা মোট কৃতকাজ শূন্য।

---

## স্প্রিং বল দ্বারা কৃতকাজ

> স্প্রিং-এর একক সরণে (প্রসারণ বা সংকোচনে) যে প্রত্যয়নী বলের সৃষ্টি হয়, তাকে **স্প্রিং ধ্রুবক ($k$)** বলে।

$$\boxed{\enspace F_s = -kx \enspace}$$
$$\boxed{\enspace W_s = \frac{1}{2}k\left(x_i^2 - x_f^2\right) \enspace}$$
$$\boxed{\enspace W_a = \frac{1}{2}k\left(x_f^2 - x_i^2\right) \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Wall
  \fill[gray!25] (0.4, 0.6) rectangle (0.8, 5.4);
  \draw[very thick] (0.8, 0.6) -- (0.8, 5.4);

  % Equilibrium vertical dashed line
  \draw[dashed, thick, gray] (4.3, 0.4) -- (4.3, 5.6);
  \node[above] at (4.3, 5.6) {$x = 0$};

  % Row 1: Equilibrium (y = 4.6)
  \draw[thick] (0.8, 4.6) -- (1.2, 4.6) -- (1.4, 4.85) -- (1.7, 4.35) -- (2.0, 4.85) -- (2.3, 4.35) -- (2.6, 4.85) -- (2.9, 4.35) -- (3.2, 4.85) -- (3.4, 4.6) -- (3.9, 4.6);
  \fill[blue!20] (3.9, 4.25) rectangle (4.7, 4.95);
  \draw[thick, blue] (3.9, 4.25) rectangle (4.7, 4.95);
  \node[right] at (4.9, 4.6) {$\mathrm{Equilibrium}$};

  % Row 2: Stretched (+x) (y = 3.0)
  \draw[thick] (0.8, 3.0) -- (1.3, 3.0) -- (1.6, 3.25) -- (2.0, 2.75) -- (2.4, 3.25) -- (2.8, 2.75) -- (3.2, 3.25) -- (3.6, 2.75) -- (4.0, 3.25) -- (4.4, 2.75) -- (4.8, 3.25) -- (5.1, 3.0) -- (5.6, 3.0);
  \fill[blue!20] (5.6, 2.65) rectangle (6.4, 3.35);
  \draw[thick, blue] (5.6, 2.65) rectangle (6.4, 3.35);
  \draw[->, very thick, red] (5.6, 3.0) -- (4.6, 3.0) node[above, red] {$F_s$};
  \draw[->, very thick, teal] (6.4, 3.0) -- (7.5, 3.0) node[right, teal] {$F_a$};
  \draw[<->, thick] (4.3, 2.35) -- (6.0, 2.35);
  \node[below] at (5.15, 2.32) {$+x$};

  % Row 3: Compressed (-x) (y = 1.3)
  \draw[thick] (0.8, 1.3) -- (1.05, 1.3) -- (1.2, 1.55) -- (1.38, 1.05) -- (1.56, 1.55) -- (1.74, 1.05) -- (1.92, 1.55) -- (2.1, 1.05) -- (2.25, 1.3) -- (2.5, 1.3);
  \fill[blue!20] (2.5, 0.95) rectangle (3.3, 1.65);
  \draw[thick, blue] (2.5, 0.95) rectangle (3.3, 1.65);
  \draw[->, very thick, red] (3.3, 1.3) -- (4.2, 1.3) node[above right, red] {$F_s$};
  \draw[->, very thick, teal] (2.5, 1.3) -- (1.5, 1.3) node[above left, teal] {$F_a$};
  \draw[<->, thick] (2.9, 0.65) -- (4.3, 0.65);
  \node[below] at (3.6, 0.62) {$-x$};
\end{tikzpicture}
\end{document}
```

> [!note] স্প্রিং বলের বৈশিষ্ট্য
> - $F_a \rightarrow$ বাহ্যিক এজেন্ট (Agent) দ্বারা প্রযুক্ত বল
> - $F_s \rightarrow$ স্প্রিং-এর প্রত্যয়নী বল (Restoring force)
> - $F_s = -kx$-এ ঋণাত্মক চিহ্ন (`-`) নির্দেশ করে যে, প্রত্যয়নী বলের দিক সর্বদা সরণ $x$-এর বিপরীত দিকে ($180^\circ$ কোণে)।
> - শুধু মান বিবেচনা করলে, $F_s = kx \Rightarrow k = \frac{F_s}{x}$।
> - যেহেতু স্প্রিং বল $x$-এর ফাংশন, তাই এটি একটি **পরিবর্তনশীল বল**।

> [!tip]- Proof (স্প্রিং বল ও এজেন্ট দ্বারা কৃতকাজ)
> $\Rightarrow$ **স্প্রিং বল দ্বারা কৃতকাজ ($W_s$):**
>
> প্রসারণ বা সংকোচনের সময় স্প্রিং বল $F_s = kx$ সরণের বিপরীত দিকে ($\theta = 180^\circ$) ক্রিয়া করে।
>
> সুতরাং $x_i$ অবস্থান থেকে $x_f$ অবস্থানে নিতে স্প্রিং বল দ্বারা কৃতকাজ,
>
> $$
> W_s = \int_{x_i}^{x_f} F_s\,dx\cos 180^\circ
> $$
>
> $$
> = \int_{x_i}^{x_f} (kx)\,dx \times (-1)
> $$
>
> $$
> = -k \left[\frac{x^2}{2}\right]_{x_i}^{x_f}
> $$
>
> $$
> = -\frac{1}{2}k\left(x_f^2 - x_i^2\right)
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace W_s = \frac{1}{2}k\left(x_i^2 - x_f^2\right) \enspace}
> $$
>
> সাম্যাবস্থা ($x_i = 0$) হতে হিসাব করলে:
> - প্রসারণে ($x_f = +x$): $W_s = \frac{1}{2}k(0^2 - x^2) = -\frac{1}{2}kx^2$
> - সংকোচনে ($x_f = -x$): $W_s = \frac{1}{2}k\big(0^2 - (-x)^2\big) = -\frac{1}{2}kx^2$
>
> ---
>
> $\Rightarrow$ **এজেন্ট দ্বারা কৃতকাজ বা সঞ্চিত বিভবশক্তি ($W_a$):**
>
> এজেন্ট কর্তৃক প্রযুক্ত বল $F_a = kx$ সরণের দিকেই ($\theta = 0^\circ$) ক্রিয়া করে।
>
> $$
> W_a = \int_{x_i}^{x_f} F_a\,dx\cos 0^\circ
> $$
>
> $$
> = \int_{x_i}^{x_f} kx\,dx
> $$
>
> $$
> = k \left[\frac{x^2}{2}\right]_{x_i}^{x_f}
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace W_a = \frac{1}{2}k\left(x_f^2 - x_i^2\right) \enspace}
> $$
>
> সাম্যাবস্থা ($x_i = 0$) হতে হলে সঞ্চিত বিভবশক্তি,
>
> $$
> \boxed{\enspace W_a = \frac{1}{2}kx^2 \enspace}
> $$

### গ্রাফে স্প্রিং বল দ্বারা কৃতকাজ

স্প্রিং বলের সমীকরণ $F_s = -kx$, যা $y = -mx$ আকারের মূলবিন্দুগামী ঋণাত্মক ঢালের সরলরেখা নির্দেশ করে।

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Shaded triangles (origin at 4.0, 2.5)
  \fill[red!15] (4.0, 2.5) -- (6.5, 2.5) -- (6.5, 0.8) -- cycle;
  \fill[blue!15] (4.0, 2.5) -- (1.5, 2.5) -- (1.5, 4.2) -- cycle;

  % Axes
  \draw[->, thick] (0.5, 2.5) -- (7.8, 2.5) node[right] {$x$};
  \draw[->, thick] (4.0, 0.3) -- (4.0, 4.8) node[above] {$F_s$};
  \node[below left] at (4.0, 2.45) {$0$};

  % Line F_s = -kx
  \draw[very thick, teal] (1.1, 4.47) -- (6.9, 0.53);
  \node[above right, teal] at (1.5, 4.35) {$F_s = -kx$};

  % Dashed projections
  \draw[dashed, gray] (6.5, 2.5) -- (6.5, 0.8) -- (4.0, 0.8);
  \draw[dashed, gray] (1.5, 2.5) -- (1.5, 4.2) -- (4.0, 4.2);

  % Labels
  \node[above] at (6.5, 2.55) {$+x$};
  \node[below] at (1.5, 2.45) {$-x$};
  \node[left] at (3.95, 0.8) {$-kx$};
  \node[right] at (4.05, 4.2) {$+kx$};

  % Work labels
  \node[red] at (5.65, 1.9) {$W_s = -\frac{1}{2}kx^2$};
  \node[blue] at (2.45, 3.1) {$W_s = -\frac{1}{2}kx^2$};
\end{tikzpicture}
\end{document}
```

> [!note] প্রসারণ ও সংকোচন উভয় ক্ষেত্রেই কেন $W_s$ ঋণাত্মক?
> - **প্রসারণে ($x_i = 0 \to x_f = +x$):** $F_s = -k(+x) = -kx$। ক্ষেত্রফল বা কাজ $= \frac{1}{2} \times (+x) \times (-kx) = -\frac{1}{2}kx^2$।
> - **সংকোচনে ($x_i = 0 \to x_f = -x$):** $F_s = -k(-x) = +kx$। এখানে সরণ ঋণাত্মক দিকে ($-x$), তাই কাজ $= \frac{1}{2} \times (-x) \times (+kx) = -\frac{1}{2}kx^2$।
> - তবে প্রসারিত বা সংকুচিত অবস্থা থেকে **স্বাভাবিক অবস্থায় ফিরে আসার সময়** স্প্রিং বল যেদিকে ক্রিয়া করে সরণও সেদিকেই হয়; তাই ঐ অংশে স্প্রিং বল দ্বারা কৃতকাজ **ধনাত্মক** হয়।

---

> [!important] 06: একটি স্প্রিংকে কোনো কাঠামোর সাথে যুক্ত করে এর মুক্ত প্রান্তে $2\,kg$ ভর ঝুলিয়ে দিলে স্প্রিংটি $1\,cm$ প্রসারিত হয়।  
> (i) স্প্রিং ধ্রুবকের মান নির্ণয় কর।  
> (ii) স্প্রিংটিকে $1.5\,cm$ প্রসারিত করতে কত বল প্রয়োজন?  
> (iii) স্প্রিংটিকে $1.5\,cm$ প্রসারিত করলে স্প্রিং বল দ্বারা কৃতকাজ কত?  
> (iv) স্প্রিংটিকে $1.5\,cm$ প্রসারিত অবস্থা হতে সাম্যাবস্থায় এনে আরও $1.2\,cm$ সংকুচিত অবস্থানে নিলে স্প্রিং বল দ্বারা কৃতকাজ কত?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > ঝুলানো ভর, $m = 2\,kg$  
> > প্রসারণ, $x = 1\,cm = 0.01\,m$
> >
> > ---
> >
> > $\Rightarrow$ **(i) স্প্রিং ধ্রুবক ($k$) নির্ণয়:**
> >
> > সাম্যাবস্থায় স্প্রিং-এর প্রত্যয়নী বল ($F_s$) এবং বস্তুর ওজন ($F_a = mg$) পরস্পর সমান।
> >
> > $$
> > F_s = F_a
> > $$
> >
> > $$
> > \Rightarrow kx = mg
> > $$
> >
> > $$
> > \Rightarrow k = \frac{mg}{x}
> > $$
> >
> > $$
> > = \frac{2 \times 9.8}{0.01}
> > $$
> >
> > $$
> > = \boxed{\enspace 1960\,N\,m^{-1} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ii) $1.5\,cm$ প্রসারিত করতে প্রয়োজনীয় বল:**
> >
> > এখানে $x_1 = 1.5\,cm = 1.5 \times 10^{-2}\,m$।
> >
> > $$
> > F = k x_1
> > $$
> >
> > $$
> > = 1960 \times 1.5 \times 10^{-2}
> > $$
> >
> > $$
> > = \boxed{\enspace 29.4\,N \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(iii) $1.5\,cm$ প্রসারিত করলে স্প্রিং বল দ্বারা কৃতকাজ:**
> >
> > এখানে $x_i = 0$ এবং $x_f = 1.5 \times 10^{-2}\,m$।
> >
> > $$
> > W_s = \frac{1}{2}k\left(x_i^2 - x_f^2\right)
> > $$
> >
> > $$
> > = \frac{1}{2} \times 1960 \times \left[0^2 - \left(1.5 \times 10^{-2}\right)^2\right]
> > $$
> >
> > $$
> > = 980 \times (-2.25 \times 10^{-4})
> > $$
> >
> > $$
> > = \boxed{\enspace -0.2205\,J \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(iv) $1.5\,cm$ প্রসারিত অবস্থা হতে $1.2\,cm$ সংকুচিত অবস্থানে নিতে কৃতকাজ:**
> >
> > এখানে স্প্রিংটি শুরুতে প্রসারিত অবস্থায় ছিল, তাই  
> > আদি অবস্থান, $x_i = +1.5\,cm = +1.5 \times 10^{-2}\,m$  
> > শেষ অবস্থান, $x_f = -1.2\,cm = -1.2 \times 10^{-2}\,m$
> >
> > আমরা জানি,
> >
> > $$
> > W_s = \frac{1}{2}k\left(x_i^2 - x_f^2\right)
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > W_s = \frac{1}{2} \times 1960 \times \left[\left(1.5 \times 10^{-2}\right)^2 - \left(-1.2 \times 10^{-2}\right)^2\right]
> > $$
> >
> > $$
> > = 980 \times (2.25 - 1.44) \times 10^{-4}
> > $$
> >
> > $$
> > = 980 \times 0.81 \times 10^{-4}
> > $$
> >
> > $$
> > = \boxed{\enspace +0.07938\,J \enspace}
> > $$

---

## মহাকর্ষ বল দ্বারা কৃতকাজ

> মহাকর্ষ ক্ষেত্রে $M$ ভরের কোনো বস্তুর কেন্দ্র হতে $r_1$ দূরত্ব থেকে $r_2$ দূরত্বে $m$ ভরের অপর একটি বস্তুকে স্থানান্তরিত করলে মহাকর্ষ বল দ্বারা কৃতকাজ এবং এজেন্ট দ্বারা কৃতকাজ (বিভবশক্তি) পরস্পরের বিপরীত চিহ্নযুক্ত সমান হয়।

$$\boxed{\enspace W_g = GMm\left(\frac{1}{r_2} - \frac{1}{r_1}\right) \enspace}$$
$$\boxed{\enspace W_{\text{Agent}} = E_p = GMm\left(\frac{1}{r_1} - \frac{1}{r_2}\right) \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Mass M
  \fill[blue!25] (1.4, 2.2) circle (0.65);
  \draw[thick, blue] (1.4, 2.2) circle (0.65);
  \node at (1.4, 2.2) {$M$};

  % Line of action
  \draw[thick, gray] (2.05, 2.2) -- (8.5, 2.2);

  % Point A (r1)
  \fill[red] (4.4, 2.2) circle (0.14);
  \node[above] at (4.4, 2.4) {$A\ (m)$};
  \draw[->, very thick, blue] (4.22, 2.2) -- (3.0, 2.2);
  \node[above, blue] at (3.6, 2.28) {$F$};

  % Small displacement dr
  \draw[->, very thick, teal] (4.58, 2.2) -- (5.6, 2.2);
  \node[above, teal] at (5.1, 2.28) {$dr$};

  % Point B (r2)
  \fill[red!40] (7.4, 2.2) circle (0.14);
  \draw[thick, red] (7.4, 2.2) circle (0.14);
  \node[above] at (7.4, 2.4) {$B$};

  % Distance markers from center of M
  \draw[dashed, gray] (1.4, 1.55) -- (1.4, 0.5);
  \draw[dashed, gray] (4.4, 2.05) -- (4.4, 1.1);
  \draw[dashed, gray] (7.4, 2.05) -- (7.4, 0.5);

  \draw[<->, thick] (1.4, 1.2) -- (4.4, 1.2);
  \node[below] at (2.9, 1.18) {$r_1$};

  \draw[<->, thick] (1.4, 0.55) -- (7.4, 0.55);
  \node[below] at (4.4, 0.52) {$r_2$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof (বিভব পার্থক্য ও সমাকলন পদ্ধতি)
> $\Rightarrow$ **পদ্ধতি ১ (মহাকর্ষীয় বিভব পার্থক্য হতে):**
>
> একক ভরকে মহাকর্ষ ক্ষেত্রের এক বিন্দু থেকে অন্য বিন্দুতে স্থানান্তরে এজেন্ট দ্বারা কৃতকাজ হলো বিভব পার্থক্য ($\Delta V$)।
>
> $$
> \Delta V = V_2 - V_1 = \frac{W_{\text{Agent}}}{m}
> $$
>
> $$
> \Rightarrow W_{\text{Agent}} = m(V_2 - V_1)
> $$
>
> মহাকর্ষীয় বিভব $V = -\frac{GM}{r}$ বসিয়ে পাই,
>
> $$
> W_{\text{Agent}} = m\left(-\frac{GM}{r_2} - \left(-\frac{GM}{r_1}\right)\right)
> $$
>
> $$
> = -GMm\left(\frac{1}{r_2} - \frac{1}{r_1}\right)
> = GMm\left(\frac{1}{r_1} - \frac{1}{r_2}\right)
> $$
>
> যেহেতু মহাকর্ষ বল দ্বারা কৃতকাজ $W_g = -W_{\text{Agent}}$, তাই
>
> $$
> \boxed{\enspace W_g = GMm\left(\frac{1}{r_2} - \frac{1}{r_1}\right) \enspace}
> $$
>
> ---
>
> $\Rightarrow$ **পদ্ধতি ২ (সমাকলন পদ্ধতি):**
>
> মহাকর্ষ বল $F = \frac{GMm}{r^2}$ কেন্দ্রের দিকে ক্রিয়া করে। বস্তুটিকে মহাকর্ষ বলের বিরুদ্ধে $A$ ($r_1$) থেকে $B$ ($r_2$) বিন্দুতে নেওয়ার সময় ক্ষুদ্র সরণ $dr$ বলের বিপরীতে ($\theta = 180^\circ$) হয়।
>
> সুতরাং ক্ষুদ্র কৃতকাজ,
>
> $$
> dW = F\,dr\cos 180^\circ = -F\,dr
> $$
>
> মোট কৃতকাজ,
>
> $$
> W_g = \int_{r_1}^{r_2} -F\,dr
> $$
>
> $$
> = -\int_{r_1}^{r_2} \frac{GMm}{r^2}\,dr
> $$
>
> $$
> = -GMm \int_{r_1}^{r_2} r^{-2}\,dr
> $$
>
> $$
> = -GMm \left[-\frac{1}{r}\right]_{r_1}^{r_2}
> $$
>
> $$
> = GMm \left[\frac{1}{r}\right]_{r_1}^{r_2}
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace W_g = GMm\left(\frac{1}{r_2} - \frac{1}{r_1}\right) \enspace}
> $$

> [!note] সূত্রের চিহ্ন ও দূরত্ব যাচাই
> - একটি বস্তুকে স্থির হিসেবে ধরে নিতে হবে
> - $r_1$ = স্থির বস্তু থেকে আদি বিন্দুর দূরত্ব (শুরুতে বস্তু যেখানে ছিল) এবং $r_2$ = স্থির বস্তু থেক শেষ বিন্দুর দূরত্ব (যেখানে নিয়ে যাওয়া হলো)।
> - **সতর্কতা:** দূরত্ব $r_1$ ও $r_2$ সর্বদা দুই বস্তুর **কেন্দ্র হতে** হিসাব করতে হবে।
> - $r_1 > r_2$ হলে (বস্তুদ্বয় পরস্পরের কাছে আসছে, সরণ মহাকর্ষ বলের দিকে) $\Rightarrow W_g$ **ধনাত্মক ($+ve$)** হয়।
> - $r_2 > r_1$ হলে (বস্তুদ্বয় দূরে যাচ্ছে, সরণ মহাকর্ষ বলের বিপরীতে) $\Rightarrow W_g$ **ঋণাত্মক ($-ve$)** হয়।

---

> [!important] 07: $5\,kg$ ভরের একটি বস্তুকে ভূপৃষ্ঠ হতে—  
> (i) পৃথিবীর ব্যাসার্ধের সমান উচ্চতায় নিতে,  
> (ii) মহাকর্ষ ক্ষেত্রের বাইরে (অসীমে) নিতে মহাকর্ষ বল দ্বারা কৃতকাজ কত?  
> <span style="font-weight: normal;">*[দেওয়া আছে: $M = 6 \times 10^{24}\,kg$, $R = 6.4 \times 10^6\,m$, $G = 6.673 \times 10^{-11}\,N\,m^2\,kg^{-2}$]*</span>
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > বস্তুর ভর, $m = 5\,kg$  
> > পৃথিবীর ভর, $M = 6 \times 10^{24}\,kg$  
> > পৃথিবীর ব্যাসার্ধ, $R = 6.4 \times 10^6\,m$
> >
> > ---
> >
> > $\Rightarrow$ **(i) পৃথিবীর ব্যাসার্ধের সমান উচ্চতায় নিতে কৃতকাজ:**
> >
> > এখানে আদি দূরত্ব $r_1 = R$ এবং শেষ দূরত্ব $r_2 = R + R = 2R$।
> >
> > আমরা জানি, মহাকর্ষ বল দ্বারা কৃতকাজ,
> >
> > $$
> > W_g = GMm\left(\frac{1}{r_2} - \frac{1}{r_1}\right)
> > $$
> >
> > $$
> > = GMm\left(\frac{1}{2R} - \frac{1}{R}\right)
> > $$
> >
> > $$
> > = -\frac{GMm}{2R}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > W_g = -\frac{6.673 \times 10^{-11} \times 6 \times 10^{24} \times 5}{2 \times 6.4 \times 10^6}
> > $$
> >
> > $$
> > = \boxed{\enspace -1.564 \times 10^8\,J \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ii) মহাকর্ষ ক্ষেত্রের বাইরে (অসীমে) নিতে কৃতকাজ:**
> >
> > এখানে আদি দূরত্ব $r_1 = R$ এবং শেষ দূরত্ব $r_2 = \infty$।
> >
> > $$
> > W_g = GMm\left(\frac{1}{\infty} - \frac{1}{R}\right)
> > $$
> >
> > $$
> > = -\frac{GMm}{R}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > W_g = -\frac{6.673 \times 10^{-11} \times 6 \times 10^{24} \times 5}{6.4 \times 10^6}
> > $$
> >
> > $$
> > = \boxed{\enspace -3.128 \times 10^8\,J \enspace}
> > $$

> [!important] 08: অসীম থেকে $1\,kg$ ভরের একটি বস্তু $100\,kg$ ভরের কোনো বস্তুর কেন্দ্র থেকে $0.5\,m$ দূরে স্থাপিত হলে মহাকর্ষ বল দ্বারা কৃতকাজ এবং সঞ্চিত বিভবশক্তি কত?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > $M = 100\,kg$  
> > $m = 1\,kg$  
> > আদি দূরত্ব, $r_1 = \infty$  
> > শেষ দূরত্ব, $r_2 = 0.5\,m$
> >
> > ---
> >
> > $\Rightarrow$ **মহাকর্ষ বল দ্বারা কৃতকাজ ($W_g$):**
> >
> > $$
> > W_g = GMm\left(\frac{1}{r_2} - \frac{1}{r_1}\right)
> > $$
> >
> > $$
> > = 6.673 \times 10^{-11} \times 100 \times 1 \times \left(\frac{1}{0.5} - \frac{1}{\infty}\right)
> > $$
> >
> > $$
> > = 6.673 \times 10^{-9} \times (2 - 0)
> > $$
> >
> > $$
> > = \boxed{\enspace 1.335 \times 10^{-8}\,J \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **সঞ্চিত বিভবশক্তি ($E_p$):**
> >
> > $$
> > E_p = GMm\left(\frac{1}{r_1} - \frac{1}{r_2}\right)
> > $$
> >
> > $$
> > = 6.673 \times 10^{-11} \times 100 \times 1 \times \left(\frac{1}{\infty} - \frac{1}{0.5}\right)
> > $$
> >
> > $$
> > = 6.673 \times 10^{-9} \times (-2)
> > $$
> >
> > $$
> > = \boxed{\enspace -1.335 \times 10^{-8}\,J \enspace}
> > $$

---

## হেলানো তল সংক্রান্ত সমস্যা

> [!note] বস্তু উপরে / নিচে নিলে কৃতকাজ বের করার নিয়ম
> - বিভব শক্তির কন্সেপ্ট দিয়ে ($mgh$)
> - $W=FS\cdot Cos\theta$ দিয়ে

> [!important] 09: চিত্রে একটি ত্রিভুজাকৃতি ঢালু পথ $ABC$ দেখানো হলো, যেখানে $AC = 5\,m$, $\angle CAB = 60^\circ$ এবং $\angle CBA = 30^\circ$। $50\,kg$ ভরের একজন লোক $10\,kg$ ভরের একটি বোঝা নিয়ে $C$ বিন্দুতে উঠতে চায়।  
> (i) $BC$ পথের দৈর্ঘ্য কত?  
> (ii) লোকটি কোন পথে $C$ বিন্দুতে পৌঁছালে বেশি কাজ করবে? ($AC$ নাকি $BC$)  
> (iii) কোন পথে $C$ বিন্দুতে পৌঁছানো সহজ? ($AC$ নাকি $BC$)  
> (iv) $C$ বিন্দু থেকে স্থিরাবস্থা হতে একটি বস্তু ছেড়ে দিলে কোন পথে আগে ভূমিতে এসে পৌঁছাবে? ($AC$ নাকি $BC$)
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Triangle ABC: A=(1, 0.8), B=(9, 0.8), C=(3, 4.264)
>   % Check: AC = sqrt(2^2 + 3.464^2) = 4 units (represents 5 m)
>   % BC = sqrt(6^2 + 3.464^2) = 6.928 units (represents 5*sqrt(3) m)
>   \draw[very thick, blue] (1.0, 0.8) -- (9.0, 0.8) -- (3.0, 4.26) -- cycle;
>
>   % Height h dashed
>   \draw[dashed, thick, gray] (3.0, 4.26) -- (3.0, 0.8);
>   \node[right, gray] at (3.05, 2.5) {$h$};
>
>   % Vertices
>   \node[below left] at (1.0, 0.8) {$A$};
>   \node[below right] at (9.0, 0.8) {$B$};
>   \node[above] at (3.0, 4.32) {$C$};
>
>   % Angles
>   \draw[thick] (1.8, 0.8) arc (0:60:0.8);
>   \node at (2.05, 1.25) {$60^\circ$};
>
>   \draw[thick] (7.8, 0.8) arc (180:150:1.2);
>   \node at (7.4, 1.15) {$30^\circ$};
>
>   % Side labels
>   \node[above left, blue] at (1.9, 2.6) {$5\,\mathrm{m}$};
>   \node[above right, blue] at (6.1, 2.65) {$BC = ?$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > মোট ভর, $m = (50 + 10)\,kg = 60\,kg$  
> > $AC = 5\,m$  
> > $\angle A = 60^\circ$, $\angle B = 30^\circ$
> >
> > ---
> >
> > $\Rightarrow$ **(i) $BC$ পথের দৈর্ঘ্য নির্ণয়:**
> >
> > $\triangle ABC$-এ সাইন সূত্র প্রয়োগ করে পাই,
> >
> > $$
> > \frac{AC}{\sin B} = \frac{BC}{\sin A}
> > $$
> >
> > $$
> > \Rightarrow \frac{5}{\sin 30^\circ} = \frac{BC}{\sin 60^\circ}
> > $$
> >
> > $$
> > \Rightarrow BC = \frac{5}{\sin 30^\circ} \times \sin 60^\circ
> > $$
> >
> > $$
> > = \frac{5}{\frac{1}{2}} \times \frac{\sqrt{3}}{2}
> > $$
> >
> > $$
> > = \boxed{\enspace 5\sqrt{3}\,m \approx 8.66\,m \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ii) কোন পথে বেশি কাজ করতে হবে ($AC$ নাকি $BC$):**
> >
> > **$AC$ পথে কৃতকাজ:**  
> > খাড়া উপরের দিকে বল $F = mg$ এবং $AC$ পথের সাথে বলের কোণ $(90^\circ - 60^\circ) = 30^\circ$।
> >
> > $$
> > W_{AC} = F \cdot s_{AC} \cos 30^\circ
> > $$
> >
> > $$
> > = mg \cdot s_{AC} \cos 30^\circ
> > $$
> >
> > $$
> > = 60 \times 9.8 \times 5 \times \cos 30^\circ
> > $$
> >
> > $$
> > = 2546.11\,J
> > $$
> >
> > **$BC$ পথে কৃতকাজ:**  
> > খাড়া উপরের দিকে বল $F = mg$ এবং $BC$ পথের সাথে বলের কোণ $(90^\circ - 30^\circ) = 60^\circ$।
> >
> > $$
> > W_{BC} = F \cdot s_{BC} \cos 60^\circ
> > $$
> >
> > $$
> > = mg \cdot s_{BC} \cos 60^\circ
> > $$
> >
> > $$
> > = 60 \times 9.8 \times 5\sqrt{3} \times \frac{1}{2}
> > $$
> >
> > $$
> > = 2546.11\,J
> > $$
> >
> > যেহেতু $W_{AC} = W_{BC} = 2546.11\,J$, তাই **উভয় পথেই সমান কাজ করতে হবে**।
> >
> > *(কারণ: উভয় ক্ষেত্রেই বল খাড়া উপরের দিকে প্রযুক্ত হয়েছে এবং বস্তুকে একই খাড়া উচ্চতা $h = s_{AC}\cos 30^\circ = s_{BC}\cos 60^\circ$-এ ওঠানো হয়েছে। তাই উভয় ক্ষেত্রেই $W = mgh$।)*
> >
> > ---
> >
> > $\Rightarrow$ **(iii) কোন পথে $C$ বিন্দুতে ওঠা সহজ:**
> >
> > ```tikz
> > \begin{document}
> > \begin{tikzpicture}[>=stealth]
> >   % Inclined plane
> >   \draw[very thick] (0.8, 0.8) -- (7.2, 0.8) -- (7.2, 4.2) -- cycle;
> >   \draw[thick] (1.9, 0.8) arc (0:28:1.1);
> >   \node at (2.25, 1.1) {$\theta$};
> >
> >   % Block on incline
> >   \fill[blue!20] (3.6, 2.29) -- (4.48, 2.76) -- (4.01, 3.64) -- (3.13, 3.17) -- cycle;
> >   \draw[thick, blue] (3.6, 2.29) -- (4.48, 2.76) -- (4.01, 3.64) -- (3.13, 3.17) -- cycle;
> >
> >   % Weight mg straight down from center (3.805, 2.965)
> >   \draw[->, very thick, red] (3.8, 2.96) -- (3.8, 1.0) node[below, red] {$mg$};
> >
> >   % Components
> >   \draw[->, very thick, teal] (3.8, 2.96) -- (2.55, 2.3) node[above left, teal] {$mg\sin\theta$};
> >   \draw[->, very thick, orange] (3.8, 2.96) -- (4.55, 1.55) node[right, orange] {$mg\cos\theta$};
> >   \draw[->, very thick, blue] (3.8, 2.96) -- (5.2, 3.7) node[above left, blue] {$F_{\min}$};
> > \end{tikzpicture}
> > \end{document}
> > ```
> >
> > কোনো হেলানো তল বেয়ে উপরে উঠতে কমপক্ষে ওজনের তল বরাবর উপাংশ $mg\sin\theta$-এর সমান বল প্রয়োগ করতে হয়।
> >
> > **$AC$ পথে ($\theta = 60^\circ$):**
> >
> > $$
> > F_{AC} = mg\sin 60^\circ
> > $$
> >
> > $$
> > = 60 \times 9.8 \times \sin 60^\circ
> > $$
> >
> > $$
> > = 509.22\,N
> > $$
> >
> > **$BC$ পথে ($\theta = 30^\circ$):**
> >
> > $$
> > F_{BC} = mg\sin 30^\circ
> > $$
> >
> > $$
> > = 60 \times 9.8 \times \sin 30^\circ
> > $$
> >
> > $$
> > = 294\,N
> > $$
> >
> > যেহেতু $F_{BC} < F_{AC}$, অর্থাৎ **$BC$ পথে কম বল প্রয়োগ করা লাগে**, তাই **$BC$ পথে ওঠা সহজ**।
> >
> > ---
> >
> > $\Rightarrow$ **(iv) $C$ বিন্দু থেকে বস্তু ছেড়ে দিলে কোন পথে আগে ভূমিতে পৌঁছাবে:**
> >
> > ```tikz
> > \begin{document}
> > \begin{tikzpicture}[>=stealth]
> >   % Triangle ABC
> >   \draw[very thick] (1.0, 0.8) -- (9.0, 0.8) -- (3.0, 4.26) -- cycle;
> >   \node[below left] at (1.0, 0.8) {$A$};
> >   \node[below right] at (9.0, 0.8) {$B$};
> >   \node[above] at (3.0, 4.32) {$C\ (u = 0)$};
> >
> >   % Vertical g vector
> >   \draw[->, very thick, red] (3.0, 4.26) -- (3.0, 2.3) node[below, red] {$g$};
> >
> >   % Angles at C with vertical
> >   \draw[thick] (3.0, 3.35) arc (270:240:0.9);
> >   \node at (2.75, 3.05) {$30^\circ$};
> >   \draw[thick] (3.0, 3.35) arc (270:330:0.9);
> >   \node at (3.55, 3.15) {$60^\circ$};
> >
> >   % Acceleration vectors along slopes
> >   \draw[->, very thick, blue] (2.6, 3.57) -- (1.8, 2.18);
> >   \node[above left, blue] at (2.1, 2.95) {$a_1 = g\cos 30^\circ$};
> >
> >   \draw[->, very thick, teal] (4.0, 3.68) -- (5.5, 2.82);
> >   \node[above right, teal] at (4.7, 3.35) {$a_2 = g\cos 60^\circ$};
> >
> >   % Base angles
> >   \node at (1.9, 1.15) {$60^\circ$};
> >   \node at (7.6, 1.15) {$30^\circ$};
> > \end{tikzpicture}
> > \end{document}
> > ```
> >
> > **$AC$ তল বরাবর:**  
> > আদিবেগ $u = 0$, দূরত্ব $s_1 = 5\,m$ এবং ত্বরণ $a_1 = g\cos 30^\circ$।
> >
> > $$
> > s_1 = ut_1 + \frac{1}{2}a_1 t_1^2
> > $$
> >
> > $$
> > \Rightarrow 5 = 0 + \frac{1}{2} (g\cos 30^\circ) t_1^2
> > $$
> >
> > $$
> > \Rightarrow t_1 = \sqrt{\frac{10}{9.8 \times \cos 30^\circ}}
> > $$
> >
> > $$
> > = \boxed{\enspace 1.085\,s \enspace}
> > $$
> >
> > **$BC$ তল বরাবর:**  
> > আদিবেগ $u = 0$, দূরত্ব $s_2 = 5\sqrt{3}\,m$ এবং ত্বরণ $a_2 = g\cos 60^\circ$।
> >
> > $$
> > s_2 = ut_2 + \frac{1}{2}a_2 t_2^2
> > $$
> >
> > $$
> > \Rightarrow 5\sqrt{3} = 0 + \frac{1}{2} (g\cos 60^\circ) t_2^2
> > $$
> >
> > $$
> > \Rightarrow t_2 = \sqrt{\frac{2 \times 5\sqrt{3}}{9.8 \times \cos 60^\circ}}
> > $$
> >
> > $$
> > = \boxed{\enspace 1.88\,s \enspace}
> > $$
> >
> > যেহেতু $t_1 < t_2$, অতএব **$AC$ পথে বস্তুটি আগে ভূমিতে এসে পৌঁছাবে** এবং $BC$ পথে বেশি সময় লাগবে।

#### বোর্ড প্রশ্ন
> [!important] 10: $10\,kg$ ভরের একটি বস্তুকে একটি ইঞ্জিনের সাহায্যে চিত্রানুযায়ী একবার $B$ থেকে $C$-তে তোলা হলো। আর একবার $D$ থেকে $C$-তে তোলা হলো। উভয় ক্ষেত্রে ত্বরণ $a = 3\,m\,s^{-2}$। <span style="font-weight: normal;">*[ম. বো. ২৫]*</span>  
> (ক) অসংরক্ষণশীল বলের সংজ্ঞা দাও।  
> (খ) কোনো ইঞ্জিনের কর্মদক্ষতা $76\%$ বলতে কী বুঝ?  
> (গ) $C$ বিন্দুতে বস্তুটির বিভবশক্তি নির্ণয় কর।  
> (ঘ) কোন পথে যেতে ইঞ্জিনটির শক্তি বেশি ব্যয় হয়েছে? যাচাই কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Triangle D-A-B-C (not to exact scale for visual clarity)
>   \draw[very thick, blue] (1.2, 0.8) -- (7.2, 0.8) -- (2.8, 4.2) -- cycle;
>   \draw[thick, blue] (2.8, 0.8) -- (2.8, 4.2);
>
>   % Right angle at A
>   \draw[thick] (3.45, 0.8) arc (0:90:0.65);
>   \node at (3.65, 1.32) {$90^\circ$};
>
>   % Vertices
>   \node[below left] at (1.2, 0.8) {$D$};
>   \node[below] at (2.8, 0.75) {$A$};
>   \node[below right] at (7.2, 0.8) {$B$};
>   \node[above] at (2.8, 4.28) {$C$};
>
>   % Block on DC
>   \fill[orange!25] (1.54, 1.52) -- (1.86, 2.20) -- (1.50, 2.37) -- (1.18, 1.69) -- cycle;
>   \draw[thick, orange!80!black] (1.54, 1.52) -- (1.86, 2.20) -- (1.50, 2.37) -- (1.18, 1.69) -- cycle;
>   \draw[->, very thick, teal] (1.42, 2.45) -- (1.86, 3.38);
>   \node[left, teal] at (1.58, 3.05) {$3\,\mathrm{m\,s^{-2}}$};
>
>   % Block on BC
>   \fill[orange!25] (6.84, 1.08) -- (6.25, 1.53) -- (6.49, 1.85) -- (7.09, 1.39) -- cycle;
>   \draw[thick, orange!80!black] (6.84, 1.08) -- (6.25, 1.53) -- (6.49, 1.85) -- (7.09, 1.39) -- cycle;
>   \draw[->, very thick, teal] (6.32, 1.98) -- (5.45, 2.65);
>   \node[above right, teal] at (5.75, 2.42) {$3\,\mathrm{m\,s^{-2}}$};
>
>   % Given lengths
>   \node[right] at (7.4, 3.35) {$AB = 30\,\mathrm{m}$};
>   \node[right] at (7.4, 2.75) {$BC = 50\,\mathrm{m}$};
>   \node[right] at (7.4, 2.15) {$AD = 5\,\mathrm{m}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > $\Rightarrow$ **(ক) অসংরক্ষণশীল বল:**
> >
> > কোনো বস্তুকে বলের প্রভাবে যেকোনো পথে ঘুরিয়ে পুনরায় প্রাথমিক অবস্থানে আনলে যদি মোট কৃতকাজের পরিমাণ শূন্য না হয়, তবে ঐ বলকে **অসংরক্ষণশীল বল** বলে।
> >
> > ---
> >
> > $\Rightarrow$ **(খ) ইঞ্জিনের কর্মদক্ষতা $76\%$ বলতে যা বোঝায়:**
> >
> > কোনো যন্ত্রের লভ্য কার্যকর শক্তি ও মোট প্রদত্ত শক্তির অনুপাতকে ঐ যন্ত্রের **কর্মদক্ষতা ($\eta$)** বলে।
> >
> > $$
> > \eta = \frac{\text{মোট লভ্য কার্যকর শক্তি}}{\text{মোট প্রদত্ত শক্তি}} \times 100\%
> > $$
> >
> > কোনো ইঞ্জিনের কর্মদক্ষতা $76\%$ বলতে বোঝায়—ইঞ্জিনটিতে যদি $100\,J$ শক্তি সরবরাহ করা হয়, তবে তা থেকে মোট লভ্য কার্যকর শক্তি $76\,J$ পাওয়া যাবে এবং অবশিষ্ট $24\,J$ শক্তি অপচয় হবে।
> >
> > ---
> >
> > $\Rightarrow$ **(গ) $C$ বিন্দুতে বস্তুটির বিভবশক্তি ($E_p$) নির্ণয়:**
> >
> > দেওয়া আছে,  
> > বস্তুর ভর, $m = 10\,kg$  
> > $AB = 30\,m$  
> > $BC = 50\,m$  
> > অভিকর্ষজ ত্বরণ, $g = 9.8\,m\,s^{-2}$
> >
> > সমকোণী ত্রিভুজ $\triangle ABC$ হতে ভূমি থেকে $C$ বিন্দুর উচ্চতা ($h = AC$),
> >
> > $$
> > AC = \sqrt{BC^2 - AB^2}
> > $$
> >
> > $$
> > = \sqrt{50^2 - 30^2}
> > $$
> >
> > $$
> > = \sqrt{2500 - 900}
> > $$
> >
> > $$
> > = \sqrt{1600} = 40\,m
> > $$
> >
> > অতএব, $C$ বিন্দুতে বস্তুটির বিভবশক্তি,
> >
> > $$
> > E_p = mgh
> > $$
> >
> > $$
> > = 10 \times 9.8 \times 40
> > $$
> >
> > $$
> > = \boxed{\enspace 3920\,J \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ঘ) কোন পথে ইঞ্জিনটির শক্তি বেশি ব্যয় হয়েছে:**
> >
> > দেওয়া আছে,  
> > বস্তুর ভর, $m = 10\,kg$  
> > উভয় পথে ত্বরণ, $a = 3\,m\,s^{-2}$  
> > $AD = 5\,m$, $AB = 30\,m$, $BC = 50\,m$, $AC = 40\,m$
> >
> > ```tikz
> > \begin{document}
> > \begin{tikzpicture}[>=stealth]
> >   % Left: Path DC
> >   \draw[very thick] (0.6, 0.8) -- (3.8, 0.8) -- (3.8, 2.9) -- cycle;
> >   \draw[thick] (1.35, 0.8) arc (0:33:0.75);
> >   \node at (1.58, 1.05) {$\theta_1$};
> >   \node[below left] at (0.6, 0.8) {$D$};
> >   \node[below right] at (3.8, 0.8) {$A$};
> >   \node[above] at (3.8, 2.95) {$C$};
> >   \node[below] at (2.2, 0.72) {$5\,\mathrm{m}$};
> >   \node[right] at (3.85, 1.85) {$40\,\mathrm{m}$};
> >
> >   % Block on DC
> >   \fill[blue!15] (1.85, 1.62) -- (2.52, 2.06) -- (2.28, 2.42) -- (1.61, 1.98) -- cycle;
> >   \draw[thick, blue] (1.85, 1.62) -- (2.52, 2.06) -- (2.28, 2.42) -- (1.61, 1.98) -- cycle;
> >   \draw[->, very thick, blue] (2.40, 2.24) -- (3.25, 2.80) node[above left, blue] {$F_1$};
> >   \draw[->, very thick, red] (1.73, 1.80) -- (0.95, 1.29);
> >   \node[above left, red] at (1.55, 1.78) {$mg\sin\theta_1$};
> >   \draw[->, thick, teal] (1.72, 2.38) -- (2.38, 2.82) node[above left, teal] {$a$};
> >
> >   % Right: Path BC
> >   \draw[very thick] (5.4, 0.8) -- (8.8, 0.8) -- (5.4, 2.9) -- cycle;
> >   \draw[thick] (8.05, 0.8) arc (180:148:0.75);
> >   \node at (7.80, 1.05) {$\theta_2$};
> >   \node[below left] at (5.4, 0.8) {$A$};
> >   \node[below right] at (8.8, 0.8) {$B$};
> >   \node[above] at (5.4, 2.95) {$C$};
> >   \node[below] at (7.1, 0.72) {$30\,\mathrm{m}$};
> >   \node[left] at (5.35, 1.85) {$40\,\mathrm{m}$};
> >   \node[below left] at (7.05, 1.82) {$50\,\mathrm{m}$};
> >
> >   % Block on BC
> >   \fill[orange!20] (7.45, 1.63) -- (6.77, 2.05) -- (7.00, 2.42) -- (7.68, 2.00) -- cycle;
> >   \draw[thick, orange!80!black] (7.45, 1.63) -- (6.77, 2.05) -- (7.00, 2.42) -- (7.68, 2.00) -- cycle;
> >   \draw[->, very thick, blue] (6.89, 2.24) -- (6.05, 2.75) node[above right, blue] {$F_2$};
> >   \draw[->, very thick, red] (7.57, 1.82) -- (8.38, 1.32);
> >   \node[above right, red] at (7.70, 1.72) {$mg\sin\theta_2$};
> >   \draw[->, thick, teal] (7.62, 2.38) -- (6.95, 2.80) node[above right, teal] {$a$};
> > \end{tikzpicture}
> > \end{document}
> > ```
> >
> > **$DC$ পথের ক্ষেত্রে:**
> >
> > সমকোণী $\triangle DAC$ হতে $DC$ পথের দৈর্ঘ্য,
> >
> > $$
> > DC = \sqrt{AC^2 + AD^2}
> > $$
> >
> > $$
> > = \sqrt{40^2 + 5^2}
> > $$
> >
> > $$
> > = \sqrt{1625} \approx 40.311\,m
> > $$
> >
> > এবং,
> >
> > $$
> > \sin\theta_1 = \frac{AC}{DC} = \frac{40}{\sqrt{40^2 + 5^2}}
> > $$
> >
> > $DC$ তল বরাবর $a$ ত্বরণে তুলতে ইঞ্জিন কর্তৃক প্রযুক্ত বল $F_1$ হলে নিউটনের ২য় সূত্রানুসারে,
> >
> > $$
> > F_1 - mg\sin\theta_1 = ma
> > $$
> >
> > $$
> > \Rightarrow F_1 = mg\sin\theta_1 + ma
> > $$
> >
> > $$
> > = m\left(g\sin\theta_1 + a\right)
> > $$
> >
> > $$
> > = 10 \times \left(9.8 \times \frac{40}{\sqrt{40^2 + 5^2}} + 3\right)
> > $$
> >
> > $$
> > = 10 \times (9.7243 + 3)
> > $$
> >
> > $$
> > = 127.24\,N
> > $$
> >
> > সুতরাং, $DC$ পথে ইঞ্জিন দ্বারা কৃতকাজ বা ব্যয়িত শক্তি,
> >
> > $$
> > W_1 = F_1 \times DC
> > $$
> >
> > $$
> > = 127.24 \times \sqrt{40^2 + 5^2}
> > $$
> >
> > $$
> > = \boxed{\enspace 5129.2\,J \enspace}
> > $$
> >
> > *(পূর্ণ দশমিক মান রাখলে $W_1 = 5129.34\,J$।)*
> >
> > ---
> >
> > **$BC$ পথের ক্ষেত্রে:**
> >
> > সমকোণী $\triangle ABC$ হতে,
> >
> > $$
> > \sin\theta_2 = \frac{AC}{BC} = \frac{40}{50}
> > $$
> >
> > $BC$ তল বরাবর $a$ ত্বরণে তুলতে ইঞ্জিন কর্তৃক প্রযুক্ত বল $F_2$ হলে,
> >
> > $$
> > F_2 = mg\sin\theta_2 + ma
> > $$
> >
> > $$
> > = m\left(g\sin\theta_2 + a\right)
> > $$
> >
> > $$
> > = 10 \times \left(9.8 \times \frac{40}{50} + 3\right)
> > $$
> >
> > $$
> > = 10 \times (7.84 + 3)
> > $$
> >
> > $$
> > = 108.4\,N
> > $$
> >
> > সুতরাং, $BC$ পথে ইঞ্জিন দ্বারা কৃতকাজ বা ব্যয়িত শক্তি,
> >
> > $$
> > W_2 = F_2 \times BC
> > $$
> >
> > $$
> > = 108.4 \times 50
> > $$
> >
> > $$
> > = \boxed{\enspace 5420\,J \enspace}
> > $$
> >
> > যেহেতু $W_2 > W_1$ ($5420\,J > 5129.2\,J$), অতএব **$BC$ পথে যেতে ইঞ্জিনটির শক্তি বেশি ব্যয় হয়েছে**।
> >
> > **কনসেপ্ট নোট:** এখানে সমবেগে না তুলে $a = 3\,m\,s^{-2}$ ত্বরণে তোলা হয়েছে বলে মোট ব্যয়িত শক্তি $W = mgh + mas$। উভয় পথে বিভবশক্তি $mgh$ সমান ($3920\,J$) হলেও দীর্ঘতর পথ $BC$-তে ($50\,m > 40.31\,m$) সমান ত্বরণ বজায় রাখায় অতিরিক্ত গতিশক্তি ($mas$) বেশি সঞ্চিত হয়; ফলে $BC$ পথে মোট শক্তি বেশি ব্যয় হয়।

> [!important] 11: $20\,kg$ ভরের একটি বস্তুকে চিত্রানুযায়ী $A$ বিন্দু থেকে $B$ বিন্দুতে উঠানো হলো। একই ভরের অপর একটি বস্তুকে $C$ থেকে $B$ বিন্দুতে নেয়া হলো। <span style="font-weight: normal;">*[রা. বো. ২৩]*</span>  
> (ক) ঋণাত্মক কাজ কী?  
> (খ) সরণ বনাম গতিশক্তির লেখচিত্রের ঢালটি বল নির্দেশ করে—ব্যাখ্যা কর।  
> (গ) প্রথম ক্ষেত্রে কাজের পরিমাণ নির্ণয় কর।  
> (ঘ) প্রথম ও দ্বিতীয় কোন ক্ষেত্রের বস্তটিকে নিয়ে যাওয়া সহজ হয়েছে? গাণিতিকভাবে দেখাও।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Right triangle ABC: A=(2.6, 0.8), B=(2.6, 4.2), C=(6.0, 0.8)
>   \draw[very thick, blue] (2.6, 0.8) -- (6.0, 0.8) -- (2.6, 4.2) -- cycle;
>
>   % Vertices
>   \node[below left] at (2.6, 0.8) {$A$};
>   \node[above] at (2.6, 4.28) {$B$};
>   \node[below right] at (6.0, 0.8) {$C$};
>
>   % 45 deg angle at C
>   \draw[thick] (5.1, 0.8) arc (180:135:0.9);
>   \node at (4.72, 1.15) {$45^\circ$};
>
>   % Vertical block along AB (left of AB)
>   \fill[orange!25] (1.95, 1.15) rectangle (2.6, 2.05);
>   \draw[thick, orange!80!black] (1.95, 1.15) rectangle (2.6, 2.05);
>   \node[right] at (2.68, 1.60) {$m = 20\,\mathrm{kg}$};
>   \draw[->, very thick, teal] (2.28, 2.12) -- (2.28, 3.45);
>   \node[left, teal] at (2.18, 2.85) {$a = 4\,\mathrm{m\,s^{-2}}$};
>
>   % Inclined block along CB
>   \fill[orange!25] (5.58, 1.22) -- (4.92, 1.88) -- (5.38, 2.34) -- (6.04, 1.68) -- cycle;
>   \draw[thick, orange!80!black] (5.58, 1.22) -- (4.92, 1.88) -- (5.38, 2.34) -- (6.04, 1.68) -- cycle;
>   \node[above right] at (5.55, 2.25) {$m = 20\,\mathrm{kg}$};
>   \draw[->, very thick, teal] (5.05, 2.15) -- (4.15, 3.05);
>   \node[above right, teal] at (4.25, 2.95) {$a = 4\,\mathrm{m\,s^{-2}}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > $\Rightarrow$ **(ক) ঋণাত্মক কাজ:**
> >
> > বল প্রয়োগের ফলে যদি বলের প্রয়োগবিন্দু বলের ক্রিয়ার বিপরীত দিকে সরে যায় বা বলের দিকে সরণের ঋণাত্মক উপাংশ থাকে ($90^\circ < \theta \le 180^\circ$), তবে যে কাজ সম্পাদিত হয় তাকে **ঋণাত্মক কাজ** বলে।
> >
> > ---
> >
> > $\Rightarrow$ **(খ) সরণ বনাম গতিশক্তির লেখচিত্রের ঢাল বল নির্দেশ করে:**
> >
> > ```tikz
> > \begin{document}
> > \begin{tikzpicture}[>=stealth]
> >   % Axes
> >   \draw[->, thick] (0.6, 0.6) -- (5.2, 0.6) node[right] {$s$};
> >   \draw[->, thick] (0.6, 0.6) -- (0.6, 4.0) node[above] {$E_k$};
> >   \node[below left] at (0.6, 0.6) {$O$};
> >
> >   % Straight line E_k = F * s
> >   \draw[very thick, blue] (0.6, 0.6) -- (4.2, 3.6);
> >   \draw[dashed, gray] (2.4, 2.1) -- (3.6, 2.1) -- (3.6, 3.1);
> >   \node[right, teal] at (3.7, 2.6) {$m = \frac{E_k}{s} = F$};
> > \end{tikzpicture}
> > \end{document}
> > ```
> >
> > আমরা জানি, কোনো বস্তুর গতিশক্তি,
> >
> > $$
> > E_k = \frac{1}{2}mv^2
> > $$
> >
> > ধরি, বস্তুটি স্থিরাবস্থা ($u = 0$) হতে $F$ ধ্রুব বলের ক্রিয়ায় $a$ ত্বরণে $s$ দূরত্ব অতিক্রম করে $v$ বেগ প্রাপ্ত হয়। তাহলে $v^2 = u^2 + 2as = 2as$।
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > E_k = \frac{1}{2}m(0^2 + 2as)
> > $$
> >
> > $$
> > = mas
> > $$
> >
> > যেহেতু $F = ma$, তাই
> >
> > $$
> > E_k = Fs
> > $$
> >
> > এখন $y$-অক্ষ বরাবর গতিশক্তি ($E_k$) এবং $x$-অক্ষ বরাবর সরণ ($s$) স্থাপন করলে সমীকরণটি মূলবিন্দুগামী সরলরেখা $y = mx$-কে নির্দেশ করে, যেখানে রেখাটির ঢাল,
> >
> > $$
> > m = \frac{E_k}{s} = F
> > $$
> >
> > সুতরাং, সরণ বনাম গতিশক্তির লেখচিত্রের ঢাল **বল ($F$)** নির্দেশ করে।
> >
> > ---
> >
> > $\Rightarrow$ **(গ) প্রথম ক্ষেত্রে ($AB$ পথে) কাজের পরিমাণ নির্ণয়:**
> >
> > দেওয়া আছে,  
> > বস্তুর ভর, $m = 20\,kg$  
> > ঊর্ধ্বমুখী ত্বরণ, $a = 4\,m\,s^{-2}$  
> > ধরি, খাড়া উচ্চতা, $AB = h$
> >
> > ১ম ক্ষেত্রে বস্তুটিকে $A$ থেকে $B$ পথে খাড়া উপরের দিকে $a$ ত্বরণে উঠানো হচ্ছে। প্রযুক্ত বল $F_1$ হলে নিউটনের ২য় সূত্রানুসারে,
> >
> > $$
> > \Sigma F = ma
> > $$
> >
> > $$
> > \Rightarrow F_1 - mg = ma
> > $$
> >
> > $$
> > \Rightarrow F_1 = m(g + a)
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > F_1 = 20 \times (9.8 + 4)
> > $$
> >
> > $$
> > = 20 \times 13.8 = 276\,N
> > $$
> >
> > অতএব, $AB$ পথে কৃতকাজ,
> >
> > $$
> > W_{AB} = F_1 \times AB \cos 0^\circ
> > $$
> >
> > $$
> > = 276 \times h \times 1
> > $$
> >
> > $$
> > = \boxed{\enspace 276h\,J \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ঘ) কোন ক্ষেত্রের বস্তুটিকে নিয়ে যাওয়া সহজ হয়েছে:**
> >
> > ```tikz
> > \begin{document}
> > \begin{tikzpicture}[>=stealth]
> >   % Right triangle ACB: A=(1.6, 0.8), B=(1.6, 4.2), C=(5.0, 0.8)
> >   \draw[very thick] (1.6, 0.8) -- (5.0, 0.8) -- (1.6, 4.2) -- cycle;
> >   \node[below left] at (1.6, 0.8) {$A$};
> >   \node[above] at (1.6, 4.28) {$B$};
> >   \node[below right] at (5.0, 0.8) {$C$};
> >
> >   % Height h
> >   \draw[<->, thick] (1.1, 0.8) -- (1.1, 4.2);
> >   \node[left] at (1.05, 2.5) {$h$};
> >
> >   % Angle 45 deg at C
> >   \draw[thick] (4.2, 0.8) arc (180:135:0.8);
> >   \node at (3.92, 1.08) {$45^\circ$};
> >
> >   % Block on incline CB
> >   \fill[blue!15] (3.65, 2.15) -- (2.95, 2.85) -- (3.27, 3.17) -- (3.97, 2.47) -- cycle;
> >   \draw[thick, blue] (3.65, 2.15) -- (2.95, 2.85) -- (3.27, 3.17) -- (3.97, 2.47) -- cycle;
> >
> >   % Center (3.46, 2.66)
> >   % Applied force F up slope
> >   \draw[->, very thick, blue] (3.11, 3.01) -- (2.15, 3.97) node[above right, blue] {$F_2$};
> >   \draw[->, thick, teal] (3.68, 3.05) -- (2.92, 3.81) node[right, teal] {$a = 4\,\mathrm{m\,s^{-2}}$};
> >
> >   % Weight mg straight down
> >   \draw[->, very thick, red] (3.46, 2.66) -- (3.46, 1.15) node[below, red] {$mg$};
> >
> >   % Normal component mg cos 45
> >   \draw[->, thick, orange] (3.46, 2.66) -- (2.66, 1.86) node[left, orange] {$mg\cos 45^\circ$};
> >
> >   % Slope component mg sin 45
> >   \draw[->, very thick, purple] (3.81, 2.31) -- (4.70, 1.42) node[right, purple] {$mg\sin 45^\circ$};
> >
> >   % 45 deg angle between mg and mg cos 45
> >   \draw[thick] (3.46, 1.96) arc (270:225:0.7);
> >   \node at (3.16, 1.72) {$45^\circ$};
> > \end{tikzpicture}
> > \end{document}
> > ```
> >
> > ২য় বস্তুটিকে $C$ থেকে $B$ বিন্দুতে $45^\circ$ আনত তল বরাবর $a = 4\,m\,s^{-2}$ ত্বরণে উঠানো হচ্ছে।
> >
> > ধরি, আনত তলের দৈর্ঘ্য (সরণ) $CB = s$ এবং উচ্চতা $AB = h$। সমকোণী $\triangle ABC$ হতে,
> >
> > $$
> > \sin 45^\circ = \frac{AB}{CB}
> > $$
> >
> > $$
> > \Rightarrow \frac{1}{\sqrt{2}} = \frac{h}{s}
> > $$
> >
> > $$
> > \Rightarrow s = \sqrt{2}\,h
> > $$
> >
> > ২য় ক্ষেত্রে তল বরাবর প্রযুক্ত বল $F_2$ হলে নিউটনের ২য় সূত্রানুসারে,
> >
> > $$
> > \Sigma F = ma
> > $$
> >
> > $$
> > \Rightarrow F_2 - mg\sin 45^\circ = ma
> > $$
> >
> > $$
> > \Rightarrow F_2 = m\left(a + g\sin 45^\circ\right)
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > F_2 = 20 \times \left(4 + 9.8\sin 45^\circ\right)
> > $$
> >
> > $$
> > = 20 \times (4 + 6.9296)
> > $$
> >
> > $$
> > = 218.59\,N \approx 218.6\,N
> > $$
> >
> > সুতরাং, বস্তুটিকে $C$ থেকে $B$-তে নিতে $F_2$ বল দ্বারা কৃতকাজ,
> >
> > $$
> > W_{CB} = F_2 s \cos 0^\circ
> > $$
> >
> > $$
> > = 218.6 \times \sqrt{2}\,h \times 1
> > $$
> >
> > $$
> > = \boxed{\enspace 309.15h\,J \enspace}
> > $$
> >
> > 'গ' হতে পাই, ১ম ক্ষেত্রে $AB$ পথে বস্তুটিকে উঠাতে কৃতকাজ,
> >
> > $$
> > W_{AB} = 276h\,J
> > $$
> >
> > যেহেতু $W_{AB} < W_{CB}$, অর্থাৎ ১ম ক্ষেত্রে কাজের পরিমাণ কম হওয়ায় কম শক্তি ব্যয় করতে হবে। তাই বোর্ড সমাধান অনুসারে **১ম ক্ষেত্রে ($AB$ পথে) বস্তুটিকে নিয়ে যাওয়া সহজ হবে**।
> >
> > *(কনসেপ্ট নোট: এখানে একটি সূক্ষ্ম পার্থক্য আছে—**কম শক্তির (Work)** বিচারে $AB$ পথ এগিয়ে ($276h\,J < 309.15h\,J$), কিন্তু **কম প্রযুক্ত বলের (Force)** বিচারে $CB$ পথ সহজ ($218.6\,N < 276\,N$)। সমবেগে তুললে উভয় পথে কাজ সমান হয় বলে শুধু বল তুলনা করা হয়; কিন্তু ত্বরণ থাকায় এখানে কাজের মান ভিন্ন হয়েছে।)*


---

## বস্তুর ভরকেন্দ্রের সরণে কৃতকাজ

> যেকোনো বস্তুর জন্য সরণ বা উচ্চতা নির্ণয় করতে হলে তা সর্বদা বস্তুটির **ভরকেন্দ্র থেকে ভরকেন্দ্র** হিসাব করতে হয়।

### একটি শায়িত লাঠিকে সোজা দাঁড় করাতে কৃতকাজ

$$\boxed{\enspace W = mg\frac{h}{2} \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Ground
  \draw[very thick] (0.5, 0.8) -- (8.0, 0.8);

  % Left: Horizontal rod lying on ground
  \fill[orange!25] (1.0, 0.8) rectangle (4.0, 1.1);
  \draw[thick, orange] (1.0, 0.8) rectangle (4.0, 1.1);
  \fill[red] (2.5, 0.95) circle (0.09);
  \node[above, red] at (2.5, 1.15) {$\mathrm{COM}$};
  \draw[<->, thick] (1.0, 0.45) -- (4.0, 0.45);
  \node[below] at (2.5, 0.4) {$h$};

  % Transition arrow
  \draw[->, very thick, teal] (4.4, 2.0) -- (5.5, 2.0);

  % Right: Vertical standing rod
  \fill[orange!25] (6.3, 0.8) rectangle (6.6, 3.8);
  \draw[thick, orange] (6.3, 0.8) rectangle (6.6, 3.8);

  % Differential element dm of thickness dx
  \fill[blue!40] (6.3, 2.75) rectangle (6.6, 3.0);
  \draw[thick, blue] (6.3, 2.75) rectangle (6.6, 3.0);
  \node[right, blue] at (6.65, 2.88) {$dm,\ dx$};

  % Center of mass
  \fill[red] (6.45, 2.3) circle (0.09);
  \draw[<->, thick, red] (5.9, 0.8) -- (5.9, 2.3);
  \node[left, red] at (5.85, 1.55) {$\frac{h}{2}$};

  % Height x to dm
  \draw[<->, thick, blue] (7.55, 0.8) -- (7.55, 2.88);
  \node[right, blue] at (7.6, 1.85) {$x$};

  % Total height h
  \draw[<->, thick] (5.1, 0.8) -- (5.1, 3.8);
  \node[left] at (5.05, 2.3) {$h$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof
> ধরি, একটি সুষম লাঠির দৈর্ঘ্য $= h$ এবং মোট ভর $= m$।
>
> লাঠিটির একক দৈর্ঘ্যের ভর $= \frac{m}{h}$।
>
> সুতরাং, ভূমি হতে $x$ উচ্চতায় অবস্থিত $dx$ ক্ষুদ্র অংশের ভর,
>
> $$
> dm = \frac{m}{h}\,dx
> $$
>
> এই $dm$ ক্ষুদ্র অংশকে ভূমি হতে $x$ উচ্চতায় তুলতে কৃতকাজ,
>
> $$
> dW = (dm) g x
> $$
>
> $$
> = \frac{m}{h}\,dx \cdot gx
> $$
>
> $$
> = \frac{mg}{h} x\,dx
> $$
>
> অতএব, সম্পূর্ণ লাঠিটিকে ($x = 0$ হতে $x = h$ পর্যন্ত) উলম্বভাবে দাঁড় করাতে মোট কৃতকাজ,
>
> $$
> W = \int_{0}^{h} dW
> $$
>
> $$
> = \int_{0}^{h} \frac{mg}{h} x\,dx
> $$
>
> $$
> = \frac{mg}{h} \int_{0}^{h} x\,dx
> $$
>
> $$
> = \frac{mg}{h} \left[\frac{x^2}{2}\right]_{0}^{h}
> $$
>
> $$
> = \frac{mg}{h} \times \frac{h^2}{2}
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace W = mg\frac{h}{2} \enspace}
> $$
>
> যেহেতু সুষম লাঠির ভরকেন্দ্রের উচ্চতা $\frac{h}{2}$, তাই দেখা যাচ্ছে **কৃতকাজ সর্বদা ভরকেন্দ্রের সরণ অনুযায়ী হিসাব করতে হয়**।

---

> [!important] 10: $5\,m$ দৈর্ঘ্যের একটি মই $AB$-এর ভর $25\,kg$। মইটির ভারকেন্দ্র $B$ প্রান্ত হতে $3\,m$ দূরে $A$ প্রান্তের দিকে অবস্থিত। মইটির $A$ প্রান্তে $5\,kg$ ভর যুক্ত করে $B$ প্রান্ত ভূমিতে রেখে মইটিকে শায়িত অবস্থা হতে উলম্ব অবস্থানে নিতে কৃতকাজ কত?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Ground
>   \draw[very thick] (0.5, 0.8) -- (8.0, 0.8);
>
>   % Horizontal ladder
>   \draw[very thick, blue] (1.0, 0.95) -- (4.5, 0.95);
>   \fill[red] (1.0, 0.95) circle (0.14);
>   \node[above] at (1.0, 1.15) {$A\ (5\,\mathrm{kg})$};
>   \fill[black] (4.5, 0.95) circle (0.1);
>   \node[above] at (4.5, 1.1) {$B$};
>   \fill[teal] (2.4, 0.95) circle (0.1);
>   \node[above, teal] at (2.4, 1.15) {$\mathrm{COM}$};
>   \draw[<->, thick, teal] (2.4, 0.45) -- (4.5, 0.45);
>   \node[below, teal] at (3.45, 0.4) {$3\,\mathrm{m}$};
>
>   % Arrow
>   \draw[->, very thick, gray] (5.0, 2.2) -- (5.9, 2.2);
>
>   % Vertical ladder
>   \draw[very thick, blue] (6.6, 0.8) -- (6.6, 4.3);
>   \fill[black] (6.6, 0.8) circle (0.1);
>   \node[below] at (6.6, 0.72) {$B$};
>   \fill[teal] (6.6, 2.9) circle (0.1);
>   \node[right, teal] at (6.75, 2.9) {$\mathrm{COM}\ (25\,\mathrm{kg})$};
>   \fill[red] (6.6, 4.3) circle (0.14);
>   \node[right, red] at (6.75, 4.3) {$A\ (5\,\mathrm{kg})$};
>
>   % Height markers
>   \draw[<->, thick, teal] (6.2, 0.8) -- (6.2, 2.9);
>   \node[left, teal] at (6.15, 1.85) {$3\,\mathrm{m}$};
>   \draw[<->, thick] (5.4, 0.8) -- (5.4, 4.3);
>   \node[left] at (5.35, 2.55) {$5\,\mathrm{m}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > $A$ প্রান্তে যুক্ত ভর, $m_1 = 5\,kg$  
> > $A$ প্রান্তের উলম্ব সরণ, $h_1 = 5\,m$  
> > মইয়ের ভর, $m_2 = 25\,kg$  
> > মইয়ের ভারকেন্দ্রের উলম্ব সরণ, $h_2 = 3\,m$
> >
> > সুতরাং, মোট কৃতকাজ,
> >
> > $$
> > W = W_1 + W_2
> > $$
> >
> > $$
> > = m_1 g h_1 + m_2 g h_2
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > W = (5 \times 9.8 \times 5) + (25 \times 9.8 \times 3)
> > $$
> >
> > $$
> > = 245 + 735
> > $$
> >
> > $$
> > = \boxed{\enspace 980\,J \enspace}
> > $$

> [!important] 11: $20\,kg$ ভরের একটি নিরেট সিলিন্ডার আকৃতির ড্রাম ভূমিতে শায়িত অবস্থায় আছে। একে উলম্ব অবস্থানে নিতে কৃতকাজের মান কত?  
> <span style="font-weight: normal;">*[ড্রামটির ব্যাস $8\,m$ এবং আয়তন $1306.9\,m^3$]*</span>
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Ground
>   \draw[very thick] (0.5, 0.8) -- (8.5, 0.8);
>
>   % Lying cylinder
>   \fill[blue!15] (1.0, 0.8) rectangle (4.2, 2.0);
>   \draw[thick, blue] (1.0, 0.8) rectangle (4.2, 2.0);
>   \fill[red] (2.6, 1.4) circle (0.09);
>   \draw[<->, thick, red] (2.6, 0.8) -- (2.6, 1.4);
>   \node[right, red] at (2.65, 1.1) {$\frac{d}{2}$};
>   \draw[<->, thick] (0.7, 0.8) -- (0.7, 2.0);
>   \node[left] at (0.65, 1.4) {$d$};
>   \node[above] at (2.6, 2.05) {$h$};
>
>   % Arrow
>   \draw[->, very thick, teal] (4.6, 2.2) -- (5.5, 2.2);
>
>   % Standing cylinder
>   \fill[blue!15] (6.2, 0.8) rectangle (7.4, 4.0);
>   \draw[thick, blue] (6.2, 0.8) rectangle (7.4, 4.0);
>   \fill[red] (6.8, 2.4) circle (0.09);
>   \draw[<->, thick, red] (7.8, 0.8) -- (7.8, 2.4);
>   \node[right, red] at (7.85, 1.6) {$\frac{h}{2}$};
>   \draw[<->, thick] (5.8, 0.8) -- (5.8, 4.0);
>   \node[left] at (5.75, 2.4) {$h$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > ড্রামের ভর, $m = 20\,kg$  
> > ব্যাস, $d = 8\,m$  
> > ব্যাসার্ধ, $r = \frac{d}{2} = 4\,m$  
> > আয়তন, $V = 1306.9\,m^3$
> >
> > প্রথমে সিলিন্ডারটির দৈর্ঘ্য (বা উচ্চতা) $h$ নির্ণয় করি। আমরা জানি,
> >
> > $$
> > V = \pi r^2 h
> > $$
> >
> > $$
> > \Rightarrow 1306.9 = \pi \times 4^2 \times h
> > $$
> >
> > $$
> > \Rightarrow h = \frac{1306.9}{16\pi}
> > $$
> >
> > $$
> > \approx 26\,m
> > $$
> >
> > শায়িত অবস্থায় ড্রামের ভরকেন্দ্র ভূমি থেকে $\frac{d}{2}$ উচ্চতায় এবং উলম্ব অবস্থায় ভূমি থেকে $\frac{h}{2}$ উচ্চতায় থাকে।
> >
> > সুতরাং, ভরকেন্দ্রের উলম্ব সরণ,
> >
> > $$
> > h' = \frac{h}{2} - \frac{d}{2}
> > $$
> >
> > $$
> > = \frac{26}{2} - \frac{8}{2}
> > $$
> >
> > $$
> > = 13 - 4 = 9\,m
> > $$
> >
> > অতএব, কৃতকাজ,
> >
> > $$
> > W = mgh'
> > $$
> >
> > $$
> > = 20 \times 9.8 \times 9
> > $$
> >
> > $$
> > = \boxed{\enspace 1764\,J \enspace}
> > $$

> [!important] 12: একটি ইটের দৈর্ঘ্য, প্রস্থ, উচ্চতা এবং ভর যথাক্রমে $0.24\,m$, $0.12\,m$, $0.06\,m$ এবং $2\,kg$। ইটটিকে শায়িত অবস্থা হতে দৈর্ঘ্য বরাবর উলম্ব অবস্থানে আনতে কৃতকাজ কত?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Ground
>   \draw[very thick] (0.5, 0.8) -- (8.0, 0.8);
>
>   % Lying brick
>   \fill[orange!25] (1.0, 0.8) rectangle (3.8, 1.5);
>   \draw[thick, orange] (1.0, 0.8) rectangle (3.8, 1.5);
>   \fill[red] (2.4, 1.15) circle (0.08);
>   \node[below] at (2.4, 0.72) {$0.24\,\mathrm{m}$};
>   \node[left] at (0.95, 1.15) {$0.06\,\mathrm{m}$};
>
>   % Arrow
>   \draw[->, very thick, teal] (4.3, 1.9) -- (5.2, 1.9);
>
>   % Standing brick
>   \fill[orange!25] (6.0, 0.8) rectangle (6.7, 3.6);
>   \draw[thick, orange] (6.0, 0.8) rectangle (6.7, 3.6);
>   \fill[red] (6.35, 2.2) circle (0.08);
>   \node[right] at (6.75, 2.2) {$0.24\,\mathrm{m}$};
>   \node[below] at (6.35, 0.72) {$0.06\,\mathrm{m}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > শায়িত অবস্থায় ইটের ভরকেন্দ্রের উচ্চতা $= \frac{0.06}{2}\,m$ এবং দৈর্ঘ্য বরাবর উলম্ব অবস্থায় ভরকেন্দ্রের উচ্চতা $= \frac{0.24}{2}\,m$।
> >
> > সুতরাং, ভরকেন্দ্রের উলম্ব সরণ,
> >
> > $$
> > h' = \frac{0.24}{2} - \frac{0.06}{2}
> > $$
> >
> > $$
> > = 0.12 - 0.03
> > $$
> >
> > $$
> > = 0.09\,m
> > $$
> >
> > অতএব, কৃতকাজ,
> >
> > $$
> > W = mgh'
> > $$
> >
> > $$
> > = 2 \times 9.8 \times 0.09
> > $$
> >
> > $$
> > = \boxed{\enspace 1.764\,J \enspace}
> > $$

---

## ইটের স্তূপ তৈরিতে কৃতকাজ

একই আকার ও ভরের ($m$ ভর এবং $d$ পুরুত্ববিশিষ্ট) $n$-টি ইটকে একটির ওপর আরেকটি রেখে স্তম্ভ তৈরিতে মোট কৃতকাজ:

$$\boxed{\enspace W = mg\frac{n(n - 1)}{2}d \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Ground
  \draw[very thick] (0.8, 0.6) -- (6.2, 0.6);

  % 4 stacked bricks of thickness d = 0.7
  \fill[orange!20] (2.0, 0.6) rectangle (4.6, 1.3);
  \draw[thick] (2.0, 0.6) rectangle (4.6, 1.3);
  \node at (3.3, 0.95) {$1\mathrm{st}\ (h_1 = 0)$};

  \fill[orange!30] (2.0, 1.3) rectangle (4.6, 2.0);
  \draw[thick] (2.0, 1.3) rectangle (4.6, 2.0);
  \node at (3.3, 1.65) {$2\mathrm{nd}\ (h_2 = d)$};

  \fill[orange!20] (2.0, 2.0) rectangle (4.6, 2.7);
  \draw[thick] (2.0, 2.0) rectangle (4.6, 2.7);
  \node at (3.3, 2.35) {$3\mathrm{rd}\ (h_3 = 2d)$};

  \fill[orange!30] (2.0, 2.7) rectangle (4.6, 3.4);
  \draw[thick] (2.0, 2.7) rectangle (4.6, 3.4);
  \node at (3.3, 3.05) {$n\mathrm{th}\ (h_n = (n-1)d)$};

  % Thickness marker d
  \draw[<->, thick, blue] (5.1, 0.6) -- (5.1, 1.3);
  \node[right, blue] at (5.15, 0.95) {$d$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof
> ধরি, প্রতিটি ইটের ভর $= m$ এবং পুরুত্ব বা উচ্চতা $= d$।
>
> ১ম ইটটি ভূমিতে যেমন আছে তেমনই থাকে, তাই এর ভরকেন্দ্রের সরণ শূন্য:
>
> $$
> W_1 = mg \times 0 = 0
> $$
>
> ২য় ইটটিকে ১ম ইটের ওপর তুলতে এর ভরকেন্দ্র $d$ উচ্চতায় ওঠে:
>
> $$
> W_2 = mgd
> $$
>
> ৩য় ইটটিকে ২য় ইটের ওপর তুলতে এর ভরকেন্দ্র $2d$ উচ্চতায় ওঠে:
>
> $$
> W_3 = mg(2d)
> $$
>
> এভাবে $n$-তম ইটের জন্য কৃতকাজ:
>
> $$
> W_n = mg(n - 1)d
> $$
>
> সুতরাং, $n$-টি ইটের স্তম্ভ তৈরিতে মোট কৃতকাজ,
>
> $$
> W = W_1 + W_2 + W_3 + \dots + W_n
> $$
>
> $$
> = 0 + mgd + mg(2d) + \dots + mg(n - 1)d
> $$
>
> $$
> = mgd \big\{1 + 2 + 3 + \dots + (n - 1)\big\}
> $$
>
> আমরা জানি, প্রথম $k$-টি ক্রমিক স্বাভাবিক সংখ্যার সমষ্টি $= \frac{k(k + 1)}{2}$। এখানে $k = n - 1$ বসিয়ে পাই,
>
> $$
> 1 + 2 + \dots + (n - 1) = \frac{(n - 1)\big((n - 1) + 1\big)}{2} = \frac{n(n - 1)}{2}
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace W = mg\frac{n(n - 1)}{2}d \enspace}
> $$

> [!warning] সূত্র মনে রাখার সতর্কতা
> - এখানে $n$ হলো **১ম ইটসহ মোট ইটের সংখ্যা** এবং $d$ হলো **একটি ইটের উচ্চতা**।
> - ক্রমিক সংখ্যার সমষ্টিতে $(n + 1)$ থাকে, কিন্তু ইটের স্তূপের সূত্রে ১ম ইটের কাজ শূন্য হওয়ায় **$(n - 1)$** হয়।

---

> [!important] 13: $2\,kg$ ভর ও $0.2\,m$ পুরুত্ববিশিষ্ট $3$-টি ইট একটির ওপর আরেকটি রেখে স্তম্ভ তৈরিতে কৃতকাজ কত?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > প্রতিটি ইটের ভর, $m = 2\,kg$  
> > প্রতিটি ইটের পুরুত্ব, $d = 0.2\,m$  
> > ইটের সংখ্যা, $n = 3$
> >
> > - ১ম ইটের জন্য কৃতকাজ,
> >
> > $$
> > W_1 = mg h_1 = 0\,J
> > $$
> >
> > - ২য় ইটের জন্য কৃতকাজ,
> >
> > $$
> > W_2 = mgd = 2 \times 9.8 \times 0.2 = 3.92\,J
> > $$
> >
> > - ৩য় ইটের জন্য কৃতকাজ,
> >
> > $$
> > W_3 = mg(2d) = 2 \times 9.8 \times (2 \times 0.2) = 7.84\,J
> > $$
> >
> > অতএব, মোট কৃতকাজ,
> >
> > $$
> > W = W_1 + W_2 + W_3
> > $$
> >
> > $$
> > = 0 + 3.92 + 7.84
> > $$
> >
> > $$
> > = \boxed{\enspace 11.76\,J \enspace}
> > $$

> [!important] 14: একটি মার্বেল পাথরের খণ্ডের উচ্চতা $4\,\text{ft}$ এবং ভর $500\,\text{lb}$। $192000\,\text{ft-poundal}$ কাজ করতে হলে কতগুলো মার্বেল পাথর একটির ওপর আরেকটি বসিয়ে স্তম্ভ তৈরি করতে হবে? এক্ষেত্রে স্তম্ভের উচ্চতা কত?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে (FPS এককে),  
> > প্রতিটি পাথরের ভর, $m = 500\,\text{lb}$  
> > প্রতিটি পাথরের উচ্চতা, $d = 4\,\text{ft}$  
> > মোট কৃতকাজ, $W = 192000\,\text{ft-poundal}$  
> > অভিকর্ষজ ত্বরণ, $g = 32\,\text{ft}\,s^{-2}$
> >
> > আমরা জানি,
> >
> > $$
> > W = mg\frac{n(n - 1)}{2}d
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > 192000 = 500 \times 32 \times \frac{n^2 - n}{2} \times 4
> > $$
> >
> > $$
> > \Rightarrow n^2 - n = \frac{192000 \times 2}{500 \times 32 \times 4}
> > $$
> >
> > $$
> > \Rightarrow n^2 - n = \frac{384000}{64000}
> > $$
> >
> > $$
> > \Rightarrow n^2 - n = 6
> > $$
> >
> > $$
> > \Rightarrow n^2 - n - 6 = 0
> > $$
> >
> > $$
> > \Rightarrow n^2 - 3n + 2n - 6 = 0
> > $$
> >
> > $$
> > \Rightarrow (n - 3)(n + 2) = 0
> > $$
> >
> > সুতরাং, $n = 3$ অথবা $n = -2$।
> >
> > যেহেতু পাথরের সংখ্যা ঋণাত্মক হতে পারে না ($n = -2$ গ্রহণযোগ্য নয়), তাই পাথরের সংখ্যা,
> >
> > $$
> > n = \boxed{\enspace 3 \enspace}
> > $$
> >
> > অতএব, স্তম্ভটির উচ্চতা,
> >
> > $$
> > h = n \times d = 3 \times 4 = \boxed{\enspace 12\,\text{ft} \enspace}
> > $$

---

## কুয়া বা ট্যাংকির পানি শূন্য করতে কৃতকাজ ও ক্ষমতা

$$\boxed{\enspace W = mgh' \enspace}$$
$$\boxed{\enspace h' = \frac{\text{উপরের স্তরের সরণ} + \text{নিচের স্তরের সরণ}}{2} \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Case 1: Full well emptied
  \fill[blue!20] (0.5, 0.8) rectangle (2.3, 3.8);
  \draw[very thick] (0.5, 3.8) -- (0.5, 0.8) -- (2.3, 0.8) -- (2.3, 3.8);
  \fill[red] (1.4, 2.3) circle (0.09);
  \draw[->, very thick, red] (1.4, 2.3) -- (1.4, 3.8);
  \node[right, red] at (1.45, 3.05) {$\frac{h}{2}$};
  \node at (1.4, 0.35) {$\mathrm{Full\ empty}$};

  % Case 2: Upper half emptied
  \fill[blue!20] (3.6, 2.3) rectangle (5.4, 3.8);
  \fill[gray!10] (3.6, 0.8) rectangle (5.4, 2.3);
  \draw[very thick] (3.6, 3.8) -- (3.6, 0.8) -- (5.4, 0.8) -- (5.4, 3.8);
  \draw[dashed, thick] (3.6, 2.3) -- (5.4, 2.3);
  \fill[red] (4.5, 3.05) circle (0.09);
  \draw[->, very thick, red] (4.5, 3.05) -- (4.5, 3.8);
  \node[right, red] at (4.55, 3.42) {$\frac{h}{4}$};
  \node at (4.5, 0.35) {$\mathrm{Upper\ half}$};

  % Case 3: Lower half emptied
  \fill[blue!20] (6.7, 0.8) rectangle (8.5, 2.3);
  \draw[very thick] (6.7, 3.8) -- (6.7, 0.8) -- (8.5, 0.8) -- (8.5, 3.8);
  \draw[dashed, thick] (6.7, 2.3) -- (8.5, 2.3);
  \fill[red] (7.6, 1.55) circle (0.09);
  \draw[->, very thick, red] (7.6, 1.55) -- (7.6, 3.8);
  \node[right, red] at (7.65, 2.9) {$\frac{3h}{4}$};
  \node at (7.6, 0.35) {$\mathrm{Lower\ half}$};

  % Total depth h on right
  \draw[<->, thick] (9.0, 0.8) -- (9.0, 3.8);
  \node[right] at (9.05, 2.3) {$h$};
\end{tikzpicture}
\end{document}
```

| অবস্থা ($h$ গভীরতার কুয়া) | উপরের স্তরের সরণ | নিচের স্তরের সরণ | গড় সরণ ($h'$) |
| :--- | :--- | :--- | :--- |
| সম্পূর্ণ পানি খালি করলে | $$0$$ | $$h$$ | $$h' = \frac{0 + h}{2} = \frac{h}{2}$$ |
| উপরের অর্ধেক পানি খালি করলে | $$0$$ | $$\frac{h}{2}$$ | $$h' = \frac{0 + \frac{h}{2}}{2} = \frac{h}{4}$$ |
| নিচের অর্ধেক (অর্ধপূর্ণ কুয়া) খালি করলে | $$\frac{h}{2}$$ | $$h$$ | $$h' = \frac{\frac{h}{2} + h}{2} = \frac{3h}{4}$$ |

> [!note] গড় সরণ বনাম ভরকেন্দ্রের সরণ
> - এখানে $m$ হলো **যতটুকু পানি খালি করা হবে ঠিক ততটুকু পানির ভর** ($m = \rho V$) এবং $h'$ হলো ঐ পানির ভরকেন্দ্রের সরণ।
> - সিলিন্ডার, বর্গাকার বা আয়তাকার চৌবাচ্চার ক্ষেত্রে **ভরকেন্দ্রের সরণ** এবং **গড় সরণ** একই হয়। তাই গড় সরণ পদ্ধতি ব্যবহার করে দ্রুত $h'$ নির্ণয় করা যায়।
> - **সতর্কতা:** চৌবাচ্চাটি সিলিন্ডার বা চতুর্ভুজাকার না হলে (যেমন কোণক বা গোলক আকৃতির হলে) গড় সরণ ব্যবহার করা যাবে না; তখন সরাসরি ভরকেন্দ্রের সরণ দিয়ে হিসাব করতে হবে।

---

> [!important] 15: একটি পানিপূর্ণ কুয়ার গভীরতা $14\,m$ এবং ব্যাস $8\,m$। একটি পাম্প $20\,\text{min}$-এ কুয়াটি থেকে সমস্ত পানি শূন্য করতে পারে। পাম্পটির ক্ষমতা এবং অশ্বক্ষমতা কত?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > কুয়ার গভীরতা, $h = 14\,m$  
> > ব্যাস, $d = 8\,m \Rightarrow$ ব্যাসার্ধ, $r = 4\,m$  
> > সময়, $t = 20\,\text{min} = 20 \times 60 = 1200\,s$  
> > পানির ঘনত্ব, $\rho = 1000\,kg\,m^{-3}$
> >
> > ---
> >
> > $\Rightarrow$ **পানির ভর ($m$):**
> >
> > $$
> > m = \rho V = \rho \pi r^2 h
> > $$
> >
> > $$
> > = 1000 \times \pi \times 4^2 \times 14
> > $$
> >
> > $$
> > = 703716.75\,kg
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **পানির গড় সরণ ($h'$):**
> >
> > সম্পূর্ণ কুয়া খালি করা হচ্ছে বলে,
> >
> > $$
> > h' = \frac{0 + h}{2} = \frac{14}{2} = 7\,m
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **পাম্পটির ক্ষমতা ($P$) ও অশ্বক্ষমতা ($\text{HP}$):**
> >
> > $$
> > P = \frac{W}{t} = \frac{mgh'}{t}
> > $$
> >
> > $$
> > = \frac{703716.75 \times 9.8 \times 7}{20 \times 60}
> > $$
> >
> > $$
> > = 40229.14\,W
> > $$
> >
> > $$
> > = \boxed{\enspace 40.23\,kW \enspace}
> > $$
> >
> > যেহেতু $1\,\text{HP} = 746\,W$, তাই অশ্বক্ষমতা,
> >
> > $$
> > P_{\text{HP}} = \frac{40229.14}{746}
> > $$
> >
> > $$
> > = \boxed{\enspace 53.93\,\text{HP} \enspace}
> > $$

> [!important] 16: একটি পানিপূর্ণ কুয়ার গভীরতা $h = 14\,m$ এবং ব্যাসার্ধ $r = 4\,m$। একটি মোটর $20\,\text{min}$-এ কুয়াটির উপরের $\frac{3}{5}$ অংশ পানি খালি করলে মোটরের ক্ষমতা কত?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % 5 layers of height 0.7 each (total height 3.5 from y=0.7 to 4.2)
>   \fill[blue!20] (1.5, 2.1) rectangle (4.3, 4.2);
>   \draw[very thick] (1.5, 4.2) -- (1.5, 0.7) -- (4.3, 0.7) -- (4.3, 4.2);
>
>   % Horizontal section lines
>   \foreach \y in {1.4, 2.1, 2.8, 3.5} {
>     \draw[dashed, gray] (1.5, \y) -- (4.3, \y);
>   }
>
>   % Center of mass of top 3/5
>   \fill[red] (2.9, 3.15) circle (0.09);
>   \draw[->, very thick, red] (2.9, 3.15) -- (2.9, 4.2);
>   \node[right, red] at (2.95, 3.68) {$h'$};
>
>   % Brackets / depth labels
>   \draw[<->, thick, blue] (4.8, 2.1) -- (4.8, 4.2);
>   \node[right, blue] at (4.85, 3.15) {$\frac{3h}{5}$};
>
>   \draw[<->, thick] (6.1, 0.7) -- (6.1, 4.2);
>   \node[right] at (6.15, 2.45) {$h = 14\,\mathrm{m}$};
>
>   \node[below] at (2.9, 0.6) {$r = 4\,\mathrm{m}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > এখানে কুয়াটির উপরের $\frac{3}{5}$ অংশের পানি তোলা হচ্ছে।
> >
> > $\Rightarrow$ **উত্তোলিত পানির ভর ($m$):**
> >
> > $$
> > m = \rho V = \rho \pi r^2 \left(\frac{3h}{5}\right)
> > $$
> >
> > $$
> > = 1000 \times \pi \times 4^2 \times \frac{3 \times 14}{5}
> > $$
> >
> > $$
> > = 422230.05\,kg
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **গড় সরণ ($h'$):**
> >
> > উপরের স্তরের সরণ $= 0$ এবং নিচের স্তরের সরণ $= \frac{3h}{5}$।
> >
> > $$
> > h' = \frac{0 + \frac{3h}{5}}{2} = \frac{3h}{10}
> > $$
> >
> > $$
> > = \frac{3 \times 14}{10} = 4.2\,m
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **মোটরের ক্ষমতা ($P$):**
> >
> > $$
> > P = \frac{mgh'}{t}
> > $$
> >
> > $$
> > = \frac{422230.05 \times 9.8 \times 4.2}{20 \times 60}
> > $$
> >
> > $$
> > = 14482.49\,W
> > $$
> >
> > $$
> > = \boxed{\enspace 14.48\,kW \approx 19.41\,\text{HP} \enspace}
> > $$

> [!important] 17: একটি পাম্প $200\,m$ গভীর কূপ থেকে প্রতি মিনিটে $500\,kg$ পানি উত্তোলন করে। যদি ক্ষমতার $20\%$ অপচয় হয়, তবে পাম্পের প্রকৃত ক্ষমতা কত?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > গভীরতা, $h = 200\,m$  
> > পানির ভর, $m = 500\,kg$  
> > সময়, $t = 1\,\text{min} = 60\,s$
> >
> > *(নোট: এখানে কত গভীর থেকে পানি তোলা হচ্ছে তা সরাসরি দেওয়া আছে; কুয়াটি পূর্ণ নাকি অর্ধপূর্ণ এমন কোনো তথ্য না থাকায় $h = 200\,m$ ধরেই হিসাব করতে হবে।)*
> >
> > পাম্পটির কার্যকর ক্ষমতা ($P_{\text{out}}$),
> >
> > $$
> > P_{\text{out}} = \frac{mgh}{t}
> > $$
> >
> > $$
> > = \frac{500 \times 9.8 \times 200}{60}
> > $$
> >
> > $$
> > = 16333.33\,W
> > $$
> >
> > যেহেতু $20\%$ ক্ষমতা অপচয় হয়, তাই পাম্পটির কর্মদক্ষতা,
> >
> > $$
> > \eta = (100 - 20)\% = 80\% = 0.8
> > $$
> >
> > আমরা জানি,
> >
> > $$
> > \eta = \frac{P_{\text{out}}}{P_{\text{in}}}
> > $$
> >
> > সুতরাং, পাম্পের প্রকৃত বা প্রদত্ত ক্ষমতা,
> >
> > $$
> > P_{\text{in}} = \frac{P_{\text{out}}}{\eta}
> > $$
> >
> > $$
> > = \frac{16333.33}{0.8}
> > $$
> >
> > $$
> > = \boxed{\enspace 20416.67\,W \enspace}
> > $$

> [!important] 18: $200\,m$ গভীর কূপ থেকে একটি পাম্প প্রতি মিনিটে $500\,kg$ পানি তুলে $40\,m\,s^{-1}$ বেগে নিক্ষেপ করে। এক্ষেত্রে $20\%$ ক্ষমতা অপচয় হলে পাম্পটির প্রকৃত ক্ষমতা কত?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > গভীরতা, $h = 200\,m$  
> > পানির ভর, $m = 500\,kg$  
> > নিক্ষেপণ বেগ, $v = 40\,m\,s^{-1}$  
> > সময়, $t = 60\,s$  
> > কর্মদক্ষতা, $\eta = (100 - 20)\% = 80\% = 0.8$
> >
> > এখানে পাম্পটিকে পানিকে $200\,m$ উচ্চতায় তোলার (বিভবশক্তি) পাশাপাশি $40\,m\,s^{-1}$ বেগ প্রদানের (গতিশক্তি) কাজও করতে হয়।
> >
> > সুতরাং, কার্যকর ক্ষমতা,
> >
> > $$
> > P_{\text{out}} = \frac{W}{t} = \frac{mgh + \frac{1}{2}mv^2}{t}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > P_{\text{out}} = \frac{500 \times 9.8 \times 200 + \frac{1}{2} \times 500 \times 40^2}{60}
> > $$
> >
> > $$
> > = \frac{980000 + 400000}{60}
> > $$
> >
> > $$
> > = \frac{1380000}{60}
> > $$
> >
> > $$
> > = 23000\,W
> > $$
> >
> > অতএব, পাম্পটির প্রকৃত ক্ষমতা,
> >
> > $$
> > P_{\text{in}} = \frac{P_{\text{out}}}{\eta}
> > $$
> >
> > $$
> > = \frac{23000}{0.8}
> > $$
> >
> > $$
> > = \boxed{\enspace 28750\,W \enspace}
> > $$

---

## শক্তি (Energy)

> - **শক্তি:** কাজ করার সামর্থ্যকে **শক্তি** বলে।
> - **যান্ত্রিক শক্তি:** কোনো বস্তু তার গতি, ভৌত অবস্থা বা অবস্থানের কারণে কাজ করার যে সামর্থ্য অর্জন করে, তাকে **যান্ত্রিক শক্তি** বলে।
>   $$\text{মোট যান্ত্রিক শক্তি} = \text{গতিশক্তি } (E_k) + \text{বিভবশক্তি } (E_p)$$

---

### গতিশক্তি ($E_k$)

> কোনো বস্তু তার গতির কারণে কাজ করার যে সামর্থ্য অর্জন করে, তাকে **গতিশক্তি** বলে।

$$\boxed{\enspace E_k = \frac{1}{2}mv^2 = \frac{P^2}{2m} \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Surface
  \draw[very thick] (0.5, 0.8) -- (8.2, 0.8);

  % Initial block (u = 0)
  \fill[blue!20] (1.2, 0.8) rectangle (2.4, 1.8);
  \draw[thick, blue] (1.2, 0.8) rectangle (2.4, 1.8);
  \node at (1.8, 1.3) {$m$};
  \node[above] at (1.8, 1.85) {$u = 0$};

  % Applied Force F
  \draw[->, very thick, red] (2.45, 1.3) -- (3.8, 1.3);
  \node[above, red] at (3.15, 1.35) {$F$};

  % Final block (v)
  \fill[teal!20] (6.2, 0.8) rectangle (7.4, 1.8);
  \draw[thick, teal] (6.2, 0.8) rectangle (7.4, 1.8);
  \node at (6.8, 1.3) {$m$};
  \node[above] at (6.8, 1.85) {$v$};

  % Displacement s
  \draw[<->, thick] (1.8, 0.4) -- (6.8, 0.4);
  \node[below] at (4.3, 0.35) {$s$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof (ধ্রুব বল ও পরিবর্তনশীল বলের জন্য)
> $\Rightarrow$ **১. ধ্রুব বলের ক্ষেত্রে:**
>
> স্থিরাবস্থা ($u = 0$) হতে $m$ ভরের বস্তুর ওপর $F$ বল প্রয়োগে $s$ সরণ ঘটলে বস্তুটি $a$ ত্বরণে $v$ বেগ প্রাপ্ত হয়।
>
> গতিশক্তি = কৃতকাজ,
>
> $$
> E_k = Fs\cos 0^\circ = Fs
> $$
>
> $$
> = mas
> $$
>
> গতির সমীকরণ $v^2 = u^2 + 2as$ হতে $u = 0$ বসালে পাই $as = \frac{v^2}{2}$।
>
> সুতরাং,
>
> $$
> E_k = m \cdot \frac{v^2}{2} = \frac{1}{2}mv^2
> $$
>
> ---
>
> $\Rightarrow$ **২. পরিবর্তনশীল বলের ক্ষেত্রে:**
>
> $$
> E_k = \int F\,dx = \int ma\,dx
> $$
>
> এখানে ত্বরণ,
>
> $$
> a = \frac{dv}{dt} = \frac{dv}{dx} \cdot \frac{dx}{dt} = v\frac{dv}{dx}
> $$
>
> মান বসিয়ে পাই,
>
> $$
> E_k = \int_{0}^{v} m \left(v\frac{dv}{dx}\right) dx
> $$
>
> $$
> = m \int_{0}^{v} v\,dv
> $$
>
> $$
> = m \left[\frac{v^2}{2}\right]_{0}^{v}
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace E_k = \frac{1}{2}mv^2 \enspace}
> $$
>
> ---
>
> $\Rightarrow$ **গতিশক্তি ও ভরবেগের ($P = mv$) সম্পর্ক:**
>
> $$
> E_k = \frac{1}{2}mv^2 = \frac{m^2 v^2}{2m} = \frac{(mv)^2}{2m}
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace E_k = \frac{P^2}{2m} \enspace}
> \qquad \Rightarrow \qquad
> E_k \propto P^2
> $$

> [!note] গতিশক্তির সংরক্ষণশীলতা
> গতিশক্তি সবসময় সংরক্ষণশীল নয়; তবে **মোট শক্তি সর্বদা সংরক্ষণশীল**। কেবলমাত্র **স্থিতিস্থাপক সংঘর্ষে** গতিশক্তি সংরক্ষিত থাকে।

---

> [!important] 19: কোনো বস্তুর গতিশক্তি $300\%$ বৃদ্ধি পেলে ভরবেগ কত $\%$ বাড়বে?
>
> > [!tip]- Solution
> >
> > $\Rightarrow$ **পদ্ধতি ১ (শর্টকাট — MCQ-এর জন্য):**
> >
> > $300\%$ বৃদ্ধি পাওয়া মানে গতিশক্তি পূর্বের $(1 + 3) = 4$ গুণ হওয়া।
> >
> > যেহেতু $E_k \propto P^2 \Rightarrow P \propto \sqrt{E_k}$, তাই ভরবেগ হবে পূর্বের $\sqrt{4} = 2$ গুণ।
> >
> > অর্থাৎ ভরবেগ বৃদ্ধি পাবে $(2 - 1) = 1$ গুণ বা **$100\%$**।
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ২ (গাণিতিক প্রমাণ):**
> >
> > ধরি,  
> > আদি গতিশক্তি $= E_{k1}$ এবং আদি ভরবেগ $= P_1$  
> > পরিবর্তিত গতিশক্তি $= E_{k2}$ এবং পরিবর্তিত ভরবেগ $= P_2$
> >
> > প্রশ্নমতে,
> >
> > $$
> > E_{k2} = E_{k1} + E_{k1} \times 300\%
> > $$
> >
> > $$
> > = E_{k1} + 3 E_{k1} = 4 E_{k1}
> > $$
> >
> > আমরা জানি, $E_k = \frac{P^2}{2m}$। সুতরাং,
> >
> > $$
> > \frac{E_{k1}}{E_{k2}} = \frac{P_1^2}{P_2^2}
> > $$
> >
> > $$
> > \Rightarrow \frac{E_{k1}}{4 E_{k1}} = \frac{P_1^2}{P_2^2}
> > $$
> >
> > $$
> > \Rightarrow P_2^2 = 4 P_1^2
> > $$
> >
> > $$
> > \Rightarrow P_2 = 2 P_1
> > $$
> >
> > অতএব, ভরবেগের শতকরা বৃদ্ধি,
> >
> > $$
> > \frac{P_2 - P_1}{P_1} \times 100\%
> > = \frac{2 P_1 - P_1}{P_1} \times 100\%
> > = \boxed{\enspace 100\% \enspace}
> > $$

> [!important] 20: একটি রাইফেলের গুলি একটি তক্তা ভেদ করতে পারে। গুলির বেগ চারগুণ করা হলে অনুরূপ কতগুলো তক্তা ভেদ করতে পারবে?
>
> > [!tip]- Solution
> >
> > ধরি, গুলির আদি বেগ $= v$ এবং একটি তক্তা ভেদ করতে ব্যয়িত শক্তি $= E_1$।
> >
> > সুতরাং,
> >
> > $$
> > E_1 = \frac{1}{2}mv^2
> > $$
> >
> > গুলির বেগ চারগুণ ($4v$) করা হলে গতিশক্তি,
> >
> > $$
> > E_2 = \frac{1}{2}m(4v)^2
> > $$
> >
> > $$
> > = 16 \times \left(\frac{1}{2}mv^2\right)
> > $$
> >
> > $$
> > = 16 E_1
> > $$
> >
> > যেহেতু গতিশক্তি $16$ গুণ হয়েছে, অতএব গুলিটি অনুরূপ
> >
> > $$
> > \boxed{\enspace 16\text{ টি} \enspace}
> > $$
> >
> > তক্তা ভেদ করতে পারবে।

> [!important] 21: $40\,kg$ ভরের একটি ট্রলি $180\,J$ গতিশক্তি নিয়ে কোনো মসৃণ রাস্তায় চলার সময় এর মধ্যে লম্বভাবে $20\,kg$ ভর ছেড়ে দেওয়া হলো। এখন ট্রলিটির গতিশক্তি কত?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > ট্রলির আদি ভর, $m_1 = 40\,kg$  
> > আদি গতিশক্তি, $E_{k1} = 180\,J$  
> > নতুন মোট ভর, $m_2 = (40 + 20)\,kg = 60\,kg$
> >
> > প্রথমে ট্রলির আদি বেগ $v_1$ নির্ণয় করি। আমরা জানি,
> >
> > $$
> > E_{k1} = \frac{1}{2} m_1 v_1^2
> > $$
> >
> > $$
> > \Rightarrow v_1 = \sqrt{\frac{2 E_{k1}}{m_1}}
> > $$
> >
> > $$
> > = \sqrt{\frac{2 \times 180}{40}}
> > $$
> >
> > $$
> > = \sqrt{9} = 3\,m\,s^{-1}
> > $$
> >
> > লম্বভাবে ভর ছেড়ে দেওয়ায় অনুভূমিক দিকে কোনো বাহ্যিক বল নেই। তাই অনুভূমিক ভরবেগের সংরক্ষণশীলতা নীতি অনুসারে,
> >
> > $$
> > m_1 v_1 = m_2 v_2
> > $$
> >
> > $$
> > \Rightarrow v_2 = \frac{m_1 v_1}{m_2}
> > $$
> >
> > $$
> > = \frac{40 \times 3}{40 + 20}
> > $$
> >
> > $$
> > = \frac{120}{60} = 2\,m\,s^{-1}
> > $$
> >
> > অতএব, ট্রলিটির বর্তমান গতিশক্তি,
> >
> > $$
> > E_{k2} = \frac{1}{2} m_2 v_2^2
> > $$
> >
> > $$
> > = \frac{1}{2} \times 60 \times 2^2
> > $$
> >
> > $$
> > = \boxed{\enspace 120\,J \enspace}
> > $$

---

### বিভবশক্তি ($U$ বা $E_p$)

> কোনো বস্তুর স্বাভাবিক অবস্থা বা অবস্থানের পরিবর্তন ঘটিয়ে অন্য কোনো অবস্থান বা অবস্থায় নিলে বস্তুটি কাজ করার যে সামর্থ্য অর্জন করে, তাকে **বিভবশক্তি** বলে।

#### ১. অভিকর্ষীয় বিভবশক্তি

$$\boxed{\enspace U = E_p = mgh \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Reference Levels A, B, C
  \draw[dashed, thick, gray] (1.0, 3.8) -- (6.2, 3.8);
  \node[left] at (0.95, 3.8) {$A$};
  \node[right, teal] at (6.3, 3.8) {$E_p = 0$};

  \draw[dashed, thick, gray] (1.0, 2.3) -- (6.2, 2.3);
  \node[left] at (0.95, 2.3) {$B$};
  \node[right, blue] at (6.3, 2.3) {$E_p = mgh_1$};

  \draw[very thick] (1.0, 0.8) -- (6.2, 0.8);
  \node[left] at (0.95, 0.8) {$C$};
  \node[right, red] at (6.3, 0.8) {$E_p = mgh_2$};

  % Block at level A
  \fill[orange!30] (2.8, 3.8) rectangle (3.6, 4.5);
  \draw[thick, orange] (2.8, 3.8) rectangle (3.6, 4.5);
  \node at (3.2, 4.15) {$m$};

  % Height h1 (A to B)
  \draw[<->, thick, blue] (4.3, 2.3) -- (4.3, 3.8);
  \node[right, blue] at (4.35, 3.05) {$h_1$};

  % Height h2 (A to C)
  \draw[<->, thick, red] (2.1, 0.8) -- (2.1, 3.8);
  \node[left, red] at (2.05, 2.3) {$h_2$};
\end{tikzpicture}
\end{document}
```

#### ২. স্প্রিং-এর বিভবশক্তি

$$\boxed{\enspace U = E_p = W_a = \frac{1}{2}k\left(x_f^2 - x_i^2\right) \enspace}$$

সাম্যাবস্থা ($x_i = 0$) হতে হলে,

$$\boxed{\enspace U = E_p = \frac{1}{2}kx^2 \enspace}$$

> [!note] বিভবশক্তির বৈশিষ্ট্য
> - **এজেন্টের কৃতকাজ:** মহাকর্ষ, অভিকর্ষ, চৌম্বক বা স্প্রিং বল দ্বারা নয়—বরং বাহ্যিক **Agent দ্বারা কৃতকাজই বিভবশক্তি** বা সঞ্চিত শক্তি।
> - **প্রসঙ্গ কাঠামো নির্ভরতা:** বিভবশক্তি প্রসঙ্গ তল বা কাঠামোর ওপর নির্ভর করে। উপরের চিত্রে একই বস্তুটির জন্য:
>   - $A$ তলের সাপেক্ষে $E_p = 0$
>   - $B$ তলের সাপেক্ষে $E_p = mgh_1$
>   - $C$ তলের সাপেক্ষে $E_p = mgh_2$
> - **বিভবশক্তির হ্রাস ও বৃদ্ধি:**
>   - Agent কোনো সংরক্ষণশীল বলের (মহাকর্ষ, চৌম্বক, স্প্রিং) **বিরুদ্ধে** কাজ করলে বস্তু বিভবশক্তি **অর্জন করে**।
>   - Agent কোনো সংরক্ষণশীল বলের **পক্ষে** কাজ করলে বস্তু বিভবশক্তি **হারায়**।

---


## যান্ত্রিক শক্তির নিত্যতা

> কোনো ব্যবস্থায় কেবলমাত্র সংরক্ষণশীল বল ক্রিয়া করলে বস্তুর মোট যান্ত্রিক শক্তি তথা বিভবশক্তি ও গতিশক্তির সমষ্টি সর্বদা ধ্রুব থাকবে।

$$\boxed{\enspace E_{p_i} + E_{k_i} = E_{p_f} + E_{k_f} \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Ground
  \draw[very thick] (0.8, 0.8) -- (6.2, 0.8);

  % Vertical fall path
  \draw[dashed, thick, gray] (3.2, 0.8) -- (3.2, 5.2);

  % Point A (top)
  \fill[blue] (3.2, 5.2) circle (0.16);
  \node[right] at (3.5, 5.2) {$A\ (u = 0,\ E = mgh)$};

  % Point B (middle)
  \fill[teal] (3.2, 3.2) circle (0.16);
  \draw[->, very thick, teal] (3.2, 3.0) -- (3.2, 2.2);
  \node[right] at (3.5, 3.2) {$B\ (v_B,\ E = mgh)$};

  % Point C (ground)
  \fill[red] (3.2, 0.96) circle (0.16);
  \node[right] at (3.5, 1.1) {$C\ (v_C,\ E = mgh)$};

  % Height annotations
  \draw[<->, thick] (1.4, 0.8) -- (1.4, 5.2);
  \node[left] at (1.35, 3.0) {$h$};

  \draw[<->, thick, blue] (2.4, 3.2) -- (2.4, 5.2);
  \node[left, blue] at (2.35, 4.2) {$x$};

  \draw[<->, thick, red] (2.4, 0.8) -- (2.4, 3.2);
  \node[left, red] at (2.35, 2.0) {$h - x$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof
> ধরি, $m$ ভরের একটি বস্তুকে ভূমি ($C$ বিন্দু) থেকে $h$ উচ্চতায় $A$ বিন্দুতে স্থিরাবস্থা ($u = 0$) থেকে ছেড়ে দেওয়া হলো। পড়ন্ত অবস্থায় বস্তুটি $A$ বিন্দু হতে $x$ দূরত্ব নিচে $B$ বিন্দু অতিক্রম করে ভূমির $C$ বিন্দুতে পৌঁছায়।
>
> ---
>
> $\Rightarrow$ **$A$ বিন্দুতে:**
>
> বিভবশক্তি,
>
> $$
> E_p = mgh
> $$
>
> গতিশক্তি (যেহেতু $u = 0$),
>
> $$
> E_k = \frac{1}{2}m(0)^2 = 0
> $$
>
> সুতরাং, $A$ বিন্দুতে মোট যান্ত্রিক শক্তি,
>
> $$
> E_A = E_p + E_k = mgh + 0 = mgh
> $$
>
> ---
>
> $\Rightarrow$ **$B$ বিন্দুতে:**
>
> ভূমি হতে $B$ বিন্দুর উচ্চতা $(h - x)$। সুতরাং বিভবশক্তি,
>
> $$
> E_p = mg(h - x) = mgh - mgx
> $$
>
> $B$ বিন্দুতে বেগ $v_B$ হলে, $v_B^2 = u^2 + 2gx = 0 + 2gx = 2gx$।
>
> সুতরাং গতিশক্তি,
>
> $$
> E_k = \frac{1}{2} m v_B^2
> $$
>
> $$
> = \frac{1}{2} m (2gx) = mgx
> $$
>
> সুতরাং, $B$ বিন্দুতে মোট যান্ত্রিক শক্তি,
>
> $$
> E_B = E_p + E_k
> $$
>
> $$
> = (mgh - mgx) + mgx = mgh
> $$
>
> ---
>
> $\Rightarrow$ **$C$ বিন্দুতে (ভূমিতে):**
>
> ভূমিতে উচ্চতা শূন্য হওয়ায় বিভবশক্তি,
>
> $$
> E_p = mg \times 0 = 0
> $$
>
> $C$ বিন্দুতে বেগ $v_C$ হলে, $v_C^2 = 0 + 2gh = 2gh$।
>
> সুতরাং গতিশক্তি,
>
> $$
> E_k = \frac{1}{2} m v_C^2
> $$
>
> $$
> = \frac{1}{2} m (2gh) = mgh
> $$
>
> সুতরাং, $C$ বিন্দুতে মোট যান্ত্রিক শক্তি,
>
> $$
> E_C = E_p + E_k = 0 + mgh = mgh
> $$
>
> ---
>
> দেখা যাচ্ছে, $E_A = E_B = E_C = mgh$। অর্থাৎ **সকল বিন্দুতে মোট যান্ত্রিক শক্তি ধ্রুব থাকে**।

---

## কাজ-শক্তি উপপাদ্য (Work-Energy Theorem)

> কোনো বস্তুর ওপর বল প্রয়োগে কাজ হলে, কৃতকাজের পরিমাণ হবে ঐ বস্তুর গতিশক্তির পরিবর্তনের সমান।

$$\boxed{\enspace W = \Delta E_k = \frac{1}{2}mv^2 - \frac{1}{2}mu^2 \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Surface
  \draw[very thick] (0.5, 0.8) -- (8.2, 0.8);

  % Initial position (u)
  \fill[blue!20] (1.2, 0.8) rectangle (2.4, 1.8);
  \draw[thick, blue] (1.2, 0.8) rectangle (2.4, 1.8);
  \node at (1.8, 1.3) {$m$};
  \node[above] at (1.8, 1.85) {$u$};

  % Force F and acceleration a
  \draw[->, very thick, red] (2.45, 1.3) -- (3.85, 1.3);
  \node[above, red] at (3.15, 1.38) {$F$};
  \node[above, teal] at (4.3, 2.0) {$a$};
  \draw[->, thick, teal] (3.8, 1.95) -- (4.8, 1.95);

  % Final position (v)
  \fill[teal!20] (6.2, 0.8) rectangle (7.4, 1.8);
  \draw[thick, teal] (6.2, 0.8) rectangle (7.4, 1.8);
  \node at (6.8, 1.3) {$m$};
  \node[above] at (6.8, 1.85) {$v$};

  % Displacement s
  \draw[<->, thick] (1.8, 0.4) -- (6.8, 0.4);
  \node[below] at (4.3, 0.35) {$s$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof (ধ্রুব বল ও পরিবর্তনশীল বলের জন্য)
> $\Rightarrow$ **১. ধ্রুব বলের ক্ষেত্রে:**
>
> ধরি, $u$ আদিবেগে চলমান $m$ ভরের একটি বস্তুর ওপর গতির দিকে ($\theta = 0^\circ$) $F$ ধ্রুব বল প্রয়োগ করায় $a$ ত্বরণে $s$ দূরত্ব অতিক্রম করে বস্তুটি $v$ শেষবেগ প্রাপ্ত হয়।
>
> বল দ্বারা কৃতকাজ,
>
> $$
> W = Fs\cos 0^\circ = Fs = mas
> $$
>
> গতির সমীকরণ $v^2 = u^2 + 2as$ হতে পাই,
>
> $$
> as = \frac{v^2 - u^2}{2}
> $$
>
> মান বসিয়ে পাই,
>
> $$
> W = m \left(\frac{v^2 - u^2}{2}\right)
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace W = \frac{1}{2}mv^2 - \frac{1}{2}mu^2 \enspace}
> $$
>
> ---
>
> $\Rightarrow$ **২. পরিবর্তনশীল বলের ক্ষেত্রে:**
>
> $$
> W = \int F\,dx = \int ma\,dx
> $$
>
> যেহেতু $a = \frac{dv}{dt} = \frac{dv}{dx} \cdot \frac{dx}{dt} = v\frac{dv}{dx}$, তাই
>
> $$
> W = \int_{u}^{v} m \left(v\frac{dv}{dx}\right) dx
> $$
>
> $$
> = m \int_{u}^{v} v\,dv
> $$
>
> $$
> = m \left[\frac{v^2}{2}\right]_{u}^{v}
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace W = \frac{1}{2}mv^2 - \frac{1}{2}mu^2 \enspace}
> $$

> [!note] ম্যাথের মহা সূত্র
> কোনো বস্তুর ওপর যতগুলো বল কাজ করে, প্রত্যেকের কৃতকাজের সমষ্টি ($\Sigma W$) বস্তুটির গতিশক্তির পরিবর্তনের সমান:
> $$\boxed{\enspace \Sigma W = Fs\cos\theta = Pt = \frac{1}{2}mv^2 - \frac{1}{2}mu^2 \enspace}$$

---

> [!important] 22: $20\,g$ ভরের একটি বুলেট $5\,m\,s^{-1}$ বেগে $0.21\,m$ পুরুত্ববিশিষ্ট কোনো কাঠের গুঁড়ি কেবলমাত্র ভেদ করতে পারে। কাঠের গুঁড়িটির বাধাদানকারী বলের মান কত?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Wooden block
>   \fill[orange!20] (2.6, 0.8) rectangle (5.8, 3.0);
>   \draw[thick, orange] (2.6, 0.8) rectangle (5.8, 3.0);
>
>   % Bullet incoming
>   \draw[->, very thick, blue] (0.6, 1.9) -- (2.45, 1.9);
>   \node[above, blue] at (1.5, 2.0) {$u = 5\,\mathrm{m\,s^{-1}}$};
>
>   % Path inside wood
>   \draw[dashed, thick, blue] (2.6, 1.9) -- (5.8, 1.9);
>   \fill[black] (5.8, 1.9) circle (0.1);
>   \node[right] at (5.95, 1.9) {$v = 0$};
>
>   % Opposing force F
>   \draw[->, very thick, red] (4.8, 2.4) -- (3.4, 2.4);
>   \node[above, red] at (4.1, 2.45) {$F$};
>
>   % Thickness x
>   \draw[<->, thick] (2.6, 0.4) -- (5.8, 0.4);
>   \node[below] at (4.2, 0.35) {$x = 0.21\,\mathrm{m}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > বুলেটের ভর, $m = 20\,g = 20 \times 10^{-3}\,kg$  
> > আদিবেগ, $u = 5\,m\,s^{-1}$  
> > শেষবেগ, $v = 0$  
> > পুরুত্ব, $x = 0.21\,m$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ১ (কাজ-শক্তি উপপাদ্য ব্যবহার করে):**
> >
> > বাধাদানকারী বল $F$ সরণের বিপরীত দিকে ($\theta = 180^\circ$) ক্রিয়া করে।
> >
> > $$
> > W = \frac{1}{2}mv^2 - \frac{1}{2}mu^2
> > $$
> >
> > $$
> > \Rightarrow Fx\cos 180^\circ = 0 - \frac{1}{2}mu^2
> > $$
> >
> > $$
> > \Rightarrow -Fx = -\frac{1}{2}mu^2
> > $$
> >
> > $$
> > \Rightarrow F = \frac{\frac{1}{2}mu^2}{x}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > F = \frac{\frac{1}{2} \times 20 \times 10^{-3} \times 5^2}{0.21}
> > $$
> >
> > $$
> > = \frac{0.25}{0.21}
> > $$
> >
> > $$
> > = \boxed{\enspace 1.19\,N \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ২ (নিউটনীয় বলবিদ্যা ব্যবহার করে):**
> >
> > আমরা জানি,
> >
> > $$
> > v^2 = u^2 + 2ax
> > $$
> >
> > $$
> > \Rightarrow a = \frac{0^2 - 5^2}{2 \times 0.21}
> > $$
> >
> > $$
> > = -59.52\,m\,s^{-2}
> > $$
> >
> > সুতরাং, বাধাদানকারী বলের মান,
> >
> > $$
> > F = m|a|
> > $$
> >
> > $$
> > = 20 \times 10^{-3} \times 59.52
> > $$
> >
> > $$
> > = \boxed{\enspace 1.19\,N \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ৩ (শক্তির সংরক্ষণশীলতা নীতি):**
> >
> > আনুভূমিক বরাবর গতিশীল হওয়ায় বিভবশক্তি অপরিবর্তিত থাকে। বুলেটের সম্পূর্ণ গতিশক্তি ($\frac{1}{2}mu^2$) কাঠের প্রতিরোধী বলের বিরুদ্ধে কাজ ($Fx$) করতে ব্যয় হয়েছে।
> >
> > $$
> > Fx = \frac{1}{2}mu^2
> > $$
> >
> > $$
> > \Rightarrow F = \frac{\frac{1}{2} \times 20 \times 10^{-3} \times 5^2}{0.21}
> > $$
> >
> > $$
> > = \boxed{\enspace 1.19\,N \enspace}
> > $$

> [!important] 23: $m$ ভরের একটি টেবিল টেনিস বল $30\,m$ উঁচু কোনো ভবনের ছাদ থেকে গড়াতে গড়াতে ভূমিতে পড়ল। ভূমিতে বলটি $40\,m\,s^{-1}$ বেগে আঘাত করলে ছাদ ত্যাগ করার পূর্বে বলটি কত বেগে গড়াচ্ছিল?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > উচ্চতা, $h = 30\,m$  
> > ভূমিতে আঘাতের বেগ, $v = 40\,m\,s^{-1}$
> >
> > ধরি, ছাদ ত্যাগ করার পূর্বে বলটির বেগ $= u$।
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ১ (শক্তির নিত্যতা সূত্র):**
> >
> > ছাদে মোট শক্তি = ভূমিতে মোট শক্তি
> >
> > $$
> > \frac{1}{2}mu^2 + mgh = \frac{1}{2}mv^2 + 0
> > $$
> >
> > উভয় পক্ষ হতে $m$ বাদ দিয়ে এবং $2$ দ্বারা গুণ করে পাই,
> >
> > $$
> > u^2 + 2gh = v^2
> > $$
> >
> > $$
> > \Rightarrow u = \sqrt{v^2 - 2gh}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > u = \sqrt{40^2 - 2 \times 9.8 \times 30}
> > $$
> >
> > $$
> > = \sqrt{1600 - 588}
> > $$
> >
> > $$
> > = \sqrt{1012}
> > $$
> >
> > $$
> > = \boxed{\enspace 31.81\,m\,s^{-1} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ২ (কাজ-শক্তি উপপাদ্য):**
> >
> > অভিকর্ষ বল ($mg$) দ্বারা কৃতকাজ = গতিশক্তির পরিবর্তন
> >
> > $$
> > mgh\cos 0^\circ = \frac{1}{2}mv^2 - \frac{1}{2}mu^2
> > $$
> >
> > $$
> > \Rightarrow 2gh = v^2 - u^2
> > $$
> >
> > $$
> > \Rightarrow u = \sqrt{v^2 - 2gh} = \boxed{\enspace 31.81\,m\,s^{-1} \enspace}
> > $$

> [!important] 24: $4\,kg$ ভরের একটি বস্তু $15\,m$ উচ্চতা হতে ফেলে দেওয়া হলো। বস্তুটি ভূমিতে $10\,m\,s^{-1}$ বেগে আঘাত করলে বাতাসের বাধাদানকারী বল কত?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Ground
>   \draw[very thick] (1.0, 0.6) -- (5.5, 0.6);
>
>   % Falling block
>   \fill[blue!20] (2.8, 3.8) rectangle (3.7, 4.5);
>   \draw[thick, blue] (2.8, 3.8) rectangle (3.7, 4.5);
>   \node at (3.25, 4.15) {$4\,\mathrm{kg}$};
>   \node[right] at (3.85, 4.35) {$u = 0$};
>
>   % Forces on block
>   \draw[->, very thick, red] (3.25, 3.8) -- (3.25, 2.5) node[right, red] {$mg$};
>   \draw[->, very thick, teal] (3.25, 4.5) -- (3.25, 5.4) node[right, teal] {$F$};
>
>   % Height h = 15 m
>   \draw[<->, thick] (1.8, 0.6) -- (1.8, 4.15);
>   \node[left] at (1.75, 2.35) {$h = 15\,\mathrm{m}$};
>
>   % Final velocity at ground
>   \node[right] at (3.85, 0.95) {$v = 10\,\mathrm{m\,s^{-1}}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > ভর, $m = 4\,kg$  
> > আদিবেগ, $u = 0$  
> > শেষবেগ, $v = 10\,m\,s^{-1}$  
> > উচ্চতা, $h = 15\,m$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ১ (নিউটনের গতিসূত্র):**
> >
> > বাতাসের বাধার ফলে বস্তুটি $g$ ত্বরণে না পড়ে $a$ ত্বরণে নিচে নামবে।
> >
> > $$
> > v^2 = u^2 + 2ah
> > $$
> >
> > $$
> > \Rightarrow a = \frac{v^2 - u^2}{2h}
> > $$
> >
> > $$
> > = \frac{10^2 - 0^2}{2 \times 15}
> > $$
> >
> > $$
> > = \frac{100}{30} = 3.333\,m\,s^{-2}
> > $$
> >
> > বাতাসের বাধাদানকারী বল $F$ হলে নিউটনের ২য় সূত্রানুসারে,
> >
> > $$
> > mg - F = ma
> > $$
> >
> > $$
> > \Rightarrow F = m(g - a)
> > $$
> >
> > $$
> > = 4 \times (9.8 - 3.333)
> > $$
> >
> > $$
> > = \boxed{\enspace 25.87\,N \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ২ (কাজ-শক্তি উপপাদ্য):**
> >
> > মোট কৃতকাজ = গতিশক্তির পরিবর্তন
> >
> > $$
> > mgh\cos 0^\circ + Fh\cos 180^\circ = \frac{1}{2}mv^2 - \frac{1}{2}mu^2
> > $$
> >
> > $$
> > \Rightarrow mgh - Fh = \frac{1}{2}mv^2 - 0
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > 4 \times 9.8 \times 15 - F \times 15 = \frac{1}{2} \times 4 \times 10^2
> > $$
> >
> > $$
> > \Rightarrow 588 - 15F = 200
> > $$
> >
> > $$
> > \Rightarrow 15F = 588 - 200 = 388
> > $$
> >
> > $$
> > \Rightarrow F = \frac{388}{15}
> > $$
> >
> > $$
> > = \boxed{\enspace 25.87\,N \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ৩ (শক্তির সংরক্ষণশীলতা নীতি):**
> >
> > আদি বিভবশক্তি ($mgh$) + বাতাসের বাধাদানকারী বল দ্বারা কৃতকাজ ($Fh\cos 180^\circ$) = ভূমিতে গতিশক্তি ($\frac{1}{2}mv^2$)।
> >
> > $$
> > mgh - Fh = \frac{1}{2}mv^2
> > $$
> >
> > $$
> > \Rightarrow F = \frac{mgh - \frac{1}{2}mv^2}{h} = \boxed{\enspace 25.87\,N \enspace}
> > $$
> >
> > **কনসেপ্ট নোট:** মাঝপথে কোনো বাধাদানকারী বল না থাকলে $mgh$-এর সম্পূর্ণটাই $\frac{1}{2}mv^2$-এ রূপান্তরিত হতো। বাতাসের বাধা বিপরীত দিকে ঋণাত্মক কাজ করায় কিছু শক্তি ব্যয় হয়েছে এবং গতিশক্তি কমে গেছে। পক্ষান্তরে, পড়ন্ত অবস্থায় নিচের দিকে হাত দিয়ে অতিরিক্ত ধনাত্মক কাজ করলে গতিশক্তি স্বাভাবিক মানের চেয়েও বেশি হতো।

> [!important] 25: একটি $1200\,kg$ ভরের গাড়ির ক্ষমতা $90\,kW$। এই ক্ষমতা প্রয়োগ করে গাড়িটি স্থিরাবস্থা থেকে কত সময়ে $30\,m\,s^{-1}$ বেগে পৌঁছাবে?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > গাড়ির ভর, $m = 1200\,kg$  
> > ক্ষমতা, $P = 90\,kW = 90000\,W$  
> > আদিবেগ, $u = 0$  
> > শেষবেগ, $v = 30\,m\,s^{-1}$
> >
> > কাজ-শক্তি উপপাদ্য অনুযায়ী,
> >
> > $$
> > W = \frac{1}{2}mv^2 - \frac{1}{2}mu^2
> > $$
> >
> > যেহেতু কৃতকাজ $W = Pt$, তাই
> >
> > $$
> > Pt = \frac{1}{2}mv^2 - 0
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > 90000 \times t = \frac{1}{2} \times 1200 \times 30^2
> > $$
> >
> > $$
> > \Rightarrow 90000t = 600 \times 900
> > $$
> >
> > $$
> > \Rightarrow 90000t = 540000
> > $$
> >
> > $$
> > \Rightarrow t = \frac{540000}{90000}
> > $$
> >
> > $$
> > = \boxed{\enspace 6\,s \enspace}
> > $$

> [!important] 26: একটি $2\,kg$ ভরের বস্তুকে ভূমি হতে খাড়া উপরে নিক্ষেপ করা হলো। বস্তুটি $8\,s$ পর পুনরায় ভূমিতে ফিরে আসল।  
> (i) নিক্ষেপের মুহূর্তে বিভবশক্তি ও গতিশক্তি কত?  
> (ii) $2\,s$ পর বিভবশক্তি ও গতিশক্তি কত?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > ভর, $m = 2\,kg$  
> > বিচরণকাল, $T = 8\,s$
> >
> > প্রথমে নিক্ষেপণ বেগ $u$ নির্ণয় করি। আমরা জানি,
> >
> > $$
> > T = \frac{2u}{g}
> > $$
> >
> > $$
> > \Rightarrow 8 = \frac{2u}{9.8}
> > $$
> >
> > $$
> > \Rightarrow u = \frac{8 \times 9.8}{2} = 39.2\,m\,s^{-1}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(i) নিক্ষেপের মুহূর্তে ($t = 0$):**
> >
> > বিভবশক্তি (যেহেতু $h = 0$),
> >
> > $$
> > E_p = \boxed{\enspace 0\,J \enspace}
> > $$
> >
> > গতিশক্তি,
> >
> > $$
> > E_k = \frac{1}{2}mu^2
> > $$
> >
> > $$
> > = \frac{1}{2} \times 2 \times (39.2)^2
> > $$
> >
> > $$
> > = \boxed{\enspace 1536.64\,J \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ii) $2\,s$ পর ($t = 2\,s$):**
> >
> > $2\,s$ পর বেগ,
> >
> > $$
> > v = u - gt
> > $$
> >
> > $$
> > = 39.2 - 9.8 \times 2
> > $$
> >
> > $$
> > = 19.6\,m\,s^{-1}
> > $$
> >
> > সুতরাং, $2\,s$ পর গতিশক্তি,
> >
> > $$
> > E_{k2} = \frac{1}{2}mv^2
> > $$
> >
> > $$
> > = \frac{1}{2} \times 2 \times (19.6)^2
> > $$
> >
> > $$
> > = \boxed{\enspace 384.16\,J \enspace}
> > $$
> >
> > আবার, $2\,s$ পর উচ্চতা,
> >
> > $$
> > h' = ut - \frac{1}{2}gt^2
> > $$
> >
> > $$
> > = 39.2 \times 2 - \frac{1}{2} \times 9.8 \times 2^2
> > $$
> >
> > $$
> > = 78.4 - 19.6
> > $$
> >
> > $$
> > = 58.8\,m
> > $$
> >
> > সুতরাং, $2\,s$ পর বিভবশক্তি,
> >
> > $$
> > E_{p2} = mgh'
> > $$
> >
> > $$
> > = 2 \times 9.8 \times 58.8
> > $$
> >
> > $$
> > = \boxed{\enspace 1152.48\,J \enspace}
> > $$

> [!important] 27: $1500\,kg$ ভরের একটি গাড়ি কোনো সমতল রাস্তায় $25\,m\,s^{-1}$ বেগ নিয়ে চলছিল। ব্রেক প্রয়োগ করে $50\,m$ দূরত্ব অতিক্রম করার পর গাড়িটিকে থামানো হলো। বাধাদানকারী বলের মান কত?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > ভর, $m = 1500\,kg$  
> > আদিবেগ, $u = 25\,m\,s^{-1}$  
> > শেষবেগ, $v = 0$  
> > দূরত্ব, $s = 50\,m$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ১ (নিউটনের গতিসূত্র):**
> >
> > $$
> > v^2 = u^2 + 2as
> > $$
> >
> > $$
> > \Rightarrow a = \frac{0^2 - 25^2}{2 \times 50}
> > $$
> >
> > $$
> > = \frac{-625}{100} = -6.25\,m\,s^{-2}
> > $$
> >
> > সুতরাং, বাধাদানকারী বল,
> >
> > $$
> > F = ma
> > $$
> >
> > $$
> > = 1500 \times (-6.25) = -9375\,N
> > $$
> >
> > অর্থাৎ, বাধাদানকারী বলের মান
> >
> > $$
> > \boxed{\enspace 9375\,N \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ২ (কাজ-শক্তি উপপাদ্য):**
> >
> > সমতল রাস্তায় ওজন ($mg$) সরণের সাথে লম্বভাবে ($\theta = 90^\circ$) এবং বাধাদানকারী বল ($F$) সরণের বিপরীতে ($\theta = 180^\circ$) ক্রিয়া করে।
> >
> > $$
> > Fs\cos 180^\circ + mgs\cos 90^\circ = \frac{1}{2}mv^2 - \frac{1}{2}mu^2
> > $$
> >
> > $$
> > \Rightarrow -Fs + 0 = 0 - \frac{1}{2}mu^2
> > $$
> >
> > $$
> > \Rightarrow F = \frac{\frac{1}{2} \times 1500 \times 25^2}{50}
> > $$
> >
> > $$
> > = \boxed{\enspace 9375\,N \enspace}
> > $$

> [!important] 28: $1500\,kg$ ভরের একটি গাড়ি $30^\circ$ হেলানো তলের রাস্তায় $25\,m\,s^{-1}$ বেগে নিচে নামার সময় চালক ব্রেক প্রয়োগ করায় $50\,m$ দূরত্ব অতিক্রম করে গাড়িটি থেমে গেল। বাধাদানকারী বলের মান কত?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % 30 degree inclined plane: (1, 0.8) to (7.93, 0.8) to (1, 4.8)
>   \draw[very thick] (1.0, 0.8) -- (7.93, 0.8) -- (1.0, 4.8) -- cycle;
>   \draw[thick] (6.5, 0.8) arc (180:150:1.43);
>   \node at (6.05, 1.15) {$30^\circ$};
>
>   % Car / Block on incline
>   \fill[blue!20] (3.2, 3.53) -- (4.07, 3.03) -- (4.52, 3.81) -- (3.65, 4.31) -- cycle;
>   \draw[thick, blue] (3.2, 3.53) -- (4.07, 3.03) -- (4.52, 3.81) -- (3.65, 4.31) -- cycle;
>
>   % Forces from center (3.86, 3.67)
>   \draw[->, very thick, red] (3.86, 3.67) -- (2.3, 4.57) node[above, red] {$F$};
>   \draw[->, very thick, teal] (3.86, 3.67) -- (5.1, 2.95) node[above right, teal] {$mg\sin 30^\circ$};
>   \draw[->, very thick, orange] (3.86, 3.67) -- (3.86, 1.8) node[below, orange] {$mg$};
>
>   % Distance s and height h
>   \node[above right, blue] at (5.3, 2.35) {$s = 50\,\mathrm{m}$};
>   \draw[<->, thick] (0.55, 0.8) -- (0.55, 4.8);
>   \node[left] at (0.5, 2.8) {$h = 25\,\mathrm{m}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > ভর, $m = 1500\,kg$  
> > নতি কোণ, $\theta = 30^\circ$  
> > আদিবেগ, $u = 25\,m\,s^{-1}$  
> > শেষবেগ, $v = 0$  
> > হেলানো তল বরাবর সরণ, $s = 50\,m$  
> > উলম্ব উচ্চতা, $h = s\sin 30^\circ = 50 \times \frac{1}{2} = 25\,m$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ১ (কাজ-শক্তি উপপাদ্য):**
> >
> > সরণ নিচের দিকে হওয়ায় বাধাদানকারী বল $F$-এর সাথে সরণের কোণ $180^\circ$ এবং খাড়া নিচে ক্রিয়ারত ওজন $mg$-এর সাথে সরণের কোণ $(90^\circ - 30^\circ) = 60^\circ$।
> >
> > $$
> > Fs\cos 180^\circ + mgs\cos 60^\circ = \frac{1}{2}mv^2 - \frac{1}{2}mu^2
> > $$
> >
> > $$
> > \Rightarrow -F \times 50 + 1500 \times 9.8 \times 50 \times \cos 60^\circ = 0 - \frac{1}{2} \times 1500 \times 25^2
> > $$
> >
> > $$
> > \Rightarrow -50F + 367500 = -468750
> > $$
> >
> > $$
> > \Rightarrow 50F = 367500 + 468750 = 836250
> > $$
> >
> > $$
> > \Rightarrow F = \frac{836250}{50}
> > $$
> >
> > $$
> > = \boxed{\enspace 16725\,N \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ২ (শক্তির সংরক্ষণশীলতা নীতি):**
> >
> > আদি বিভবশক্তি + আদি গতিশক্তি + ব্রেকজনিত বলের কৃতকাজ = শেষ মোট শক্তি ($0$)
> >
> > $$
> > mgh + \frac{1}{2}mu^2 + Fs\cos 180^\circ = 0
> > $$
> >
> > $$
> > \Rightarrow 1500 \times 9.8 \times 25 + \frac{1}{2} \times 1500 \times 25^2 - 50F = 0
> > $$
> >
> > $$
> > \Rightarrow 50F = 367500 + 468750
> > $$
> >
> > $$
> > \Rightarrow F = \boxed{\enspace 16725\,N \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ৩ (নিউটনীয় বলবিদ্যা):**
> >
> > প্রথমে মন্দন নির্ণয় করি,
> >
> > $$
> > 0^2 = 25^2 + 2a \times 50
> > \qquad \Rightarrow \qquad
> > a = -6.25\,m\,s^{-2}
> > $$
> >
> > অর্থাৎ, বাধাদানকারী বল $F$-এর দিকে (তলের উপরের দিকে) কার্যকর মন্দনের মান $6.25\,m\,s^{-2}$। যেহেতু গাড়িটি থেমেছে, তাই $F > mg\sin 30^\circ$।
> >
> > নিউটনের ২য় সূত্রানুসারে,
> >
> > $$
> > F - mg\sin 30^\circ = m|a|
> > $$
> >
> > $$
> > \Rightarrow F = 1500 \times 6.25 + 1500 \times 9.8 \times \frac{1}{2}
> > $$
> >
> > $$
> > = 9375 + 7350
> > $$
> >
> > $$
> > = \boxed{\enspace 16725\,N \enspace}
> > $$

> [!important] 29: একজন লোক গাছে একটি আম লক্ষ্য করে পাথর ছোড়ে। পাথরটি যখন আম পর্যন্ত পৌঁছায় তখন পাথরটির বেগ $9.8\,m\,s^{-1}$। এবার লোকটি পূর্বের তুলনায় অর্ধেক শক্তি দিয়ে পাথরটি নিক্ষেপ করলে পাথরটি কেবল আম পর্যন্ত পৌঁছায়। আমটির উচ্চতা কত?
>
> > [!tip]- Solution
> >
> > ধরি, আমটির উচ্চতা $= h$ এবং পাথরটির ভর $= m$।
> >
> > ১ম ক্ষেত্রে, আম পর্যন্ত পৌঁছালে পাথরটির বেগ $v_1 = 9.8\,m\,s^{-1}$। সুতরাং ১ম ক্ষেত্রে প্রদত্ত মোট শক্তি,
> >
> > $$
> > E_1 = \frac{1}{2} m v_1^2 + mgh
> > $$
> >
> > ২য় ক্ষেত্রে, পাথরটি কেবল আম পর্যন্ত পৌঁছে থেমে যায় ($v_2 = 0$)। সুতরাং ২য় ক্ষেত্রে প্রদত্ত মোট শক্তি,
> >
> > $$
> > E_2 = 0 + mgh = mgh
> > $$
> >
> > প্রশ্নমতে, ২য় ক্ষেত্রে শক্তি পূর্বের অর্ধেক, অর্থাৎ $E_1 = 2 E_2$।
> >
> > $$
> > \frac{1}{2} m v_1^2 + mgh = 2mgh
> > $$
> >
> > $$
> > \Rightarrow mgh = \frac{1}{2} m v_1^2
> > $$
> >
> > উভয় পক্ষ হতে $m$ বাদ দিয়ে পাই,
> >
> > $$
> > gh = \frac{v_1^2}{2}
> > $$
> >
> > $$
> > \Rightarrow h = \frac{v_1^2}{2g}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > h = \frac{(9.8)^2}{2 \times 9.8}
> > $$
> >
> > $$
> > = \frac{9.8}{2}
> > $$
> >
> > $$
> > = \boxed{\enspace 4.9\,m \enspace}
> > $$

---

## সংরক্ষণশীল ও অসংরক্ষণশীল বল

> - **সংরক্ষণশীল বল (Conservative Force):** কোনো বস্তু বা কণা পূর্ণ চক্র সম্পাদন করে আদি বিন্দুতে ফিরে আসলে যে বল দ্বারা পুরো বদ্ধ পথে মোট কৃতকাজ শূন্য হয়, সেই বলকে **সংরক্ষণশীল বল** বলে। *(যেমন: অভিকর্ষ বল, মহাকর্ষ বল, স্প্রিং বল, তড়িৎ বল)*
> - **অসংরক্ষণশীল বল (Non-conservative Force):** পূর্ণ চক্রে আদি বিন্দুতে ফিরে আসার পর যে বল দ্বারা মোট কৃতকাজ শূন্য হয় না, সেই বলকে **অসংরক্ষণশীল বল** বলে। *(যেমন: ঘর্ষণ বল, সান্দ্র বল)*

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Left: Gravity (Conservative)
  \draw[very thick] (0.8, 0.8) -- (3.8, 0.8);
  \fill[blue] (2.0, 0.95) circle (0.12);
  \node[below] at (2.0, 0.72) {$A$};
  \fill[blue] (2.0, 3.6) circle (0.12);
  \node[above] at (2.0, 3.72) {$B$};

  \draw[->, very thick, teal] (1.7, 1.1) -- (1.7, 3.45);
  \node[left, teal] at (1.65, 2.3) {$W_{AB} = -mgh$};

  \draw[->, very thick, red] (2.3, 3.45) -- (2.3, 1.1);
  \node[right, red] at (2.35, 2.3) {$W_{BA} = +mgh$};

  \node at (2.2, 0.15) {$\mathrm{Gravity:}\ \Sigma W = 0$};

  % Right: Friction (Non-conservative)
  \draw[very thick] (5.2, 1.8) -- (9.2, 1.8);
  \fill[black] (5.8, 1.95) circle (0.12);
  \node[below] at (5.8, 1.72) {$A$};
  \fill[black] (8.6, 1.95) circle (0.12);
  \node[below] at (8.6, 1.72) {$B$};

  \draw[->, very thick, orange] (6.0, 2.35) -- (8.4, 2.35);
  \node[above, orange] at (7.2, 2.4) {$W_{AB} = -Fs$};

  \draw[->, very thick, red] (8.4, 1.25) -- (6.0, 1.25);
  \node[below, red] at (7.2, 1.2) {$W_{BA} = -Fs$};

  \node at (7.2, 0.15) {$\mathrm{Friction:}\ \Sigma W = -2Fs \ne 0$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof (অভিকর্ষ বল সংরক্ষণশীল, কিন্তু ঘর্ষণ বল অসংরক্ষণশীল)
> $\Rightarrow$ **১. অভিকর্ষ বল সংরক্ষণশীল বল:**
>
> $m$ ভরের একটি বস্তুকে ভূমি ($A$) থেকে খাড়া $h$ উচ্চতায় ($B$) তোলার সময় অভিকর্ষ বল ($mg$) সরণের বিপরীতে ($\theta = 180^\circ$) কাজ করে:
>
> $$
> W_{AB} = mgh\cos 180^\circ = -mgh
> $$
>
> আবার $B$ হতে $A$-তে নামার সময় অভিকর্ষ বল সরণের দিকেই ($\theta = 0^\circ$) কাজ করে:
>
> $$
> W_{BA} = mgh\cos 0^\circ = +mgh
> $$
>
> সুতরাং পূর্ণ চক্রে মোট কৃতকাজ,
>
> $$
> \Sigma W = W_{AB} + W_{BA} = -mgh + mgh = 0
> $$
>
> অতএব, **অভিকর্ষ বল একটি সংরক্ষণশীল বল**।
>
> ---
>
> $\Rightarrow$ **২. ঘর্ষণ বল অসংরক্ষণশীল বল:**
>
> একটি অমসৃণ তলে বস্তুকে $A$ হতে $B$-তে $s$ দূরত্ব নিতে ঘর্ষণ বল ($F$) গতির বিপরীতে ($\theta = 180^\circ$) কাজ করে:
>
> $$
> W_{AB} = Fs\cos 180^\circ = -Fs
> $$
>
> আবার $B$ হতে $A$-তে ফিরিয়ে আনার সময়ও ঘর্ষণ বল গতির বিপরীতেই ($\theta = 180^\circ$) কাজ করে:
>
> $$
> W_{BA} = Fs\cos 180^\circ = -Fs
> $$
>
> সুতরাং পূর্ণ চক্রে মোট কৃতকাজ,
>
> $$
> \Sigma W = W_{AB} + W_{BA} = -Fs - Fs = -2Fs \neq 0
> $$
>
> অতএব, **ঘর্ষণ বল একটি অসংরক্ষণশীল বল**।

---

## সরল দোলকের ববের সরণে কৃতকাজ

একটি $l$ কার্যকর দৈর্ঘ্যবিশিষ্ট সরল দোলকের $m$ ভরের ববকে সাম্যাবস্থা হতে সরালে কৃতকাজ (বা সঞ্চিত বিভবশক্তি) তিনটি ভিন্ন উপায়ে নির্ণয় করা যায়:

| প্রদত্ত রাশি | ববের উলম্ব উচ্চতা ($h$) | কৃতকাজ / বিভবশক্তি ($W = E_p$) |
| :--- | :--- | :--- |
| $m$ ও $h$ দেওয়া থাকলে | $$h$$ | $$W = mgh$$ |
| $m, l$ ও অনুভূমিক সরণ $x$ দেওয়া থাকলে | $$h = l - \sqrt{l^2 - x^2}$$ | $$W = mg\left(l - \sqrt{l^2 - x^2}\right)$$ |
| $m, l$ ও কৌণিক বিস্তার $\theta$ দেওয়া থাকলে | $$h = l - l\cos\theta = l(1 - \cos\theta)$$ | $$W = mgl(1 - \cos\theta)$$ |

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Ceiling support
  \fill[gray!25] (2.4, 5.0) rectangle (4.6, 5.25);
  \draw[very thick] (2.4, 5.0) -- (4.6, 5.0);

  % Equilibrium vertical string (l = 4.0)
  \draw[thick] (3.5, 5.0) -- (3.5, 1.0);
  \fill[blue!25] (3.5, 1.0) circle (0.28);
  \draw[thick, blue] (3.5, 1.0) circle (0.28);
  \node[below] at (3.5, 0.65) {$B$};

  % Displaced string (angle 36 deg, l = 4.0 -> dx = 2.35, dy = 3.24 -> pos (5.85, 1.76))
  \draw[very thick, blue] (3.5, 5.0) -- (5.85, 1.76);
  \fill[red!30] (5.85, 1.76) circle (0.28);
  \draw[thick, red] (5.85, 1.76) circle (0.28);
  \node[right, red] at (6.18, 1.76) {$A\ (m)$};
  \node[above right, blue] at (4.7, 3.45) {$l$};

  % Arc path
  \draw[dashed, thick, gray] (3.5, 1.0) arc (270:306:4.0);

  % Angle theta
  \draw[thick, red] (3.5, 4.1) arc (270:306:0.9);
  \node[red] at (3.82, 3.85) {$\theta$};

  % Horizontal line x and right angle
  \draw[dashed, thick, teal] (3.5, 1.76) -- (5.57, 1.76);
  \node[above, teal] at (4.65, 1.78) {$x$};
  \draw[thick] (3.5, 2.02) -- (3.76, 2.02) -- (3.76, 1.76);

  % Vertical reference line at bottom
  \draw[thick, gray] (2.0, 0.72) -- (6.8, 0.72);

  % Vertical component l cos theta / sqrt(l^2 - x^2)
  \draw[<->, thick, teal] (2.8, 1.76) -- (2.8, 5.0);
  \node[left, teal] at (2.75, 3.38) {$l\cos\theta = \sqrt{l^2 - x^2}$};

  % Total length l
  \draw[<->, thick] (0.5, 1.0) -- (0.5, 5.0);
  \node[left] at (0.45, 3.0) {$l$};

  % Height rise h
  \draw[<->, thick, red] (5.85, 0.72) -- (5.85, 1.48);
  \node[right, red] at (5.92, 1.1) {$h$};
\end{tikzpicture}
\end{document}
```

---

> [!important] 30: একটি সরল দোলকের ববের ভর $0.5\,kg$ এবং কার্যকর দৈর্ঘ্য $1.7\,m$। ববটিকে উলম্বরেখা হতে অনুভূমিকভাবে $0.6\,m$ দূরে সরিয়ে ছেড়ে দিলে—  
> (i) সর্বোচ্চ বিন্দুতে স্থিতিশক্তির মান কত হবে?  
> (ii) সাম্যাবস্থা অতিক্রমকালে ববের গতিশক্তি ও বেগ কত হবে?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > ববের ভর, $m = 0.5\,kg$  
> > কার্যকর দৈর্ঘ্য, $l = 1.7\,m$  
> > অনুভূমিক সরণ, $x = 0.6\,m$
> >
> > ---
> >
> > $\Rightarrow$ **(i) সর্বোচ্চ বিন্দুতে ($A$) স্থিতিশক্তি ($E_p$):**
> >
> > আমরা জানি,
> >
> > $$
> > E_p = mgh = mg\left(l - \sqrt{l^2 - x^2}\right)
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > E_p = 0.5 \times 9.8 \times \left(1.7 - \sqrt{(1.7)^2 - (0.6)^2}\right)
> > $$
> >
> > $$
> > = 4.9 \times \left(1.7 - \sqrt{2.89 - 0.36}\right)
> > $$
> >
> > $$
> > = 4.9 \times \left(1.7 - \sqrt{2.53}\right)
> > $$
> >
> > $$
> > = 4.9 \times (1.7 - 1.5906)
> > $$
> >
> > $$
> > = 4.9 \times 0.1094
> > $$
> >
> > $$
> > = \boxed{\enspace 0.536\,J \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ii) সাম্যাবস্থা ($B$) অতিক্রমকালে গতিশক্তি ও বেগ:**
> >
> > শক্তির নিত্যতা সূত্র অনুসারে, সর্বোচ্চ বিন্দু $A$-তে মোট শক্তি = সাম্যাবস্থা $B$-তে মোট শক্তি।
> >
> > $$
> > E_A = E_B
> > $$
> >
> > $$
> > \Rightarrow E_{pA} + 0 = 0 + E_{kB}
> > $$
> >
> > $$
> > \Rightarrow E_{kB} = \boxed{\enspace 0.536\,J \enspace}
> > $$
> >
> > আবার, সাম্যাবস্থায় বেগ $v$ হলে,
> >
> > $$
> > \frac{1}{2}mv^2 = 0.536
> > $$
> >
> > $$
> > \Rightarrow \frac{1}{2} \times 0.5 \times v^2 = 0.536
> > $$
> >
> > $$
> > \Rightarrow 0.25 v^2 = 0.536
> > $$
> >
> > $$
> > \Rightarrow v^2 = \frac{0.536}{0.25} = 2.144
> > $$
> >
> > $$
> > \Rightarrow v = \sqrt{2.144}
> > $$
> >
> > $$
> > = \boxed{\enspace 1.464\,m\,s^{-1} \enspace}
> > $$

---

## হাতুড়ি ও পেরেক সংক্রান্ত সমস্যা

> [!note] মৌলিক শর্তাবলি
> - হাতুড়ি ও পেরেকের অঙ্কে সাধারণত **পেরেকের ভর নগণ্য** ধরা হয় (হিসাবে নেওয়া হয় না)।
> - প্রশ্নে দেয়ালের অবস্থান (উলম্ব নাকি অনুভূমিক) উল্লেখ না থাকলে সর্বদা **উলম্ব দেয়াল (Type 01)** ধরে হিসাব করতে হবে।

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % TYPE 01: Vertical Wall
  \fill[gray!20] (0.4, 1.2) rectangle (1.3, 4.2);
  \draw[very thick] (1.3, 1.2) -- (1.3, 4.2);
  % Nail
  \draw[very thick, black] (0.7, 2.7) -- (1.3, 2.7);
  % Hammer
  \fill[blue!25] (1.3, 2.4) rectangle (2.1, 3.0);
  \draw[thick, blue] (1.3, 2.4) rectangle (2.1, 3.0);
  \draw[->, very thick, red] (1.7, 2.4) -- (1.7, 1.5) node[below, red] {$mg$};
  \draw[->, very thick, teal] (1.3, 3.4) -- (0.7, 3.4) node[above, teal] {$x$};
  \draw[->, very thick, orange] (0.6, 2.15) -- (1.25, 2.15) node[below left, orange] {$F$};
  \node at (1.3, 0.5) {$\mathrm{Type\ 1:\ Vertical}$};

  % TYPE 02: Horizontal Floor
  \fill[gray!20] (3.4, 1.2) rectangle (6.2, 2.1);
  \draw[very thick] (3.4, 2.1) -- (6.2, 2.1);
  % Nail
  \draw[very thick, black] (4.8, 1.5) -- (4.8, 2.1);
  % Hammer
  \fill[blue!25] (4.45, 2.1) rectangle (5.15, 2.8);
  \draw[thick, blue] (4.45, 2.1) rectangle (5.15, 2.8);
  \draw[->, very thick, red] (4.8, 2.8) -- (4.8, 3.7) node[above, red] {$F$};
  \draw[->, very thick, teal] (5.55, 2.2) -- (5.55, 1.5) node[right, teal] {$x$};
  \draw[->, very thick, orange] (4.1, 2.7) -- (4.1, 1.7) node[left, orange] {$mg$};
  \node at (4.8, 0.5) {$\mathrm{Type\ 2:\ Floor}$};

  % TYPE 03: Horizontal Ceiling
  \fill[gray!20] (7.0, 3.3) rectangle (9.8, 4.2);
  \draw[very thick] (7.0, 3.3) -- (9.8, 3.3);
  % Nail
  \draw[very thick, black] (8.4, 3.3) -- (8.4, 3.9);
  % Hammer
  \fill[blue!25] (8.05, 2.6) rectangle (8.75, 3.3);
  \draw[thick, blue] (8.05, 2.6) rectangle (8.75, 3.3);
  \draw[->, very thick, teal] (9.15, 3.2) -- (9.15, 3.9) node[right, teal] {$x$};
  \draw[->, very thick, red] (8.4, 2.6) -- (8.4, 1.65) node[below, red] {$mg$};
  \draw[->, very thick, orange] (7.65, 3.2) -- (7.65, 2.25) node[left, orange] {$F$};
  \node at (8.4, 0.5) {$\mathrm{Type\ 3:\ Ceiling}$};
\end{tikzpicture}
\end{document}
```

### Type 01: দেয়াল যখন উলম্ব তলে

$$\boxed{\enspace Fx = \frac{1}{2}mv^2 \enspace}$$

> [!tip]- Proof (Type 01)
> $\Rightarrow$ **কাজ-শক্তি উপপাদ্য:**
>
> দেয়াল উলম্ব হওয়ায় পেরেকের সরণ ($x$) আনুভূমিক বরাবর ঘটে। এক্ষেত্রে ওজন ($mg$) সরণের সাথে $90^\circ$ কোণে এবং বাধাদানকারী বল ($F$) সরণের বিপরীতে $180^\circ$ কোণে ক্রিয়া করে। পেরেক ঢোকার পর শেষবেগ $v' = 0$।
>
> $$
> Fx\cos 180^\circ + mgx\cos 90^\circ = \frac{1}{2}m(v')^2 - \frac{1}{2}mv^2
> $$
>
> $$
> \Rightarrow -Fx + 0 = 0 - \frac{1}{2}mv^2
> $$
>
> $$
> \Rightarrow \boxed{\enspace Fx = \frac{1}{2}mv^2 \enspace}
> $$
>
> *(শক্তির নিত্যতা অনুসারে: আনুভূমিক সরণে বিভবশক্তি অপরিবর্তিত থাকে। তাই হাতুড়ির সম্পূর্ণ গতিশক্তি $\frac{1}{2}mv^2$ বাধাদানকারী বলের বিরুদ্ধে কাজ $Fx$ করতে ব্যয় হয়।)*

---

### Type 02: দেয়াল যখন অনুভূমিক (মেঝে বা মাটি)

$$\boxed{\enspace Fx = \frac{1}{2}mv^2 + mgx \enspace}$$

বিশেষ ক্ষেত্র ($h$ উচ্চতা হতে মুক্তভাবে পড়ন্ত বস্তুর ক্ষেত্রে, $v^2 = 2gh$):

$$\boxed{\enspace Fx = mg(h + x) \enspace}$$

> [!tip]- Proof (Type 02)
> $\Rightarrow$ **কাজ-শক্তি উপপাদ্য:**
>
> মেঝেতে পেরেক নিচের দিকে $x$ দূরত্ব প্রবেশ করে। ফলে ওজন ($mg$) সরণের দিকেই ($\theta = 0^\circ$) এবং বাধাদানকারী বল ($F$) সরণের বিপরীতে ($\theta = 180^\circ$) ক্রিয়া করে।
>
> $$
> Fx\cos 180^\circ + mgx\cos 0^\circ = 0 - \frac{1}{2}mv^2
> $$
>
> $$
> \Rightarrow -Fx + mgx = -\frac{1}{2}mv^2
> $$
>
> $$
> \Rightarrow \boxed{\enspace Fx = \frac{1}{2}mv^2 + mgx \enspace}
> $$
>
> যদি হাতুড়ি বা বস্তুটি $h$ উচ্চতা থেকে স্থিরাবস্থা ($u = 0$) হতে মুক্তভাবে পেরেকের ওপর পড়ে, তবে আঘাতের মুহূর্তে $v^2 = 2gh$। মান বসিয়ে পাই,
>
> $$
> Fx = \frac{1}{2}m(2gh) + mgx
> $$
>
> $$
> = mgh + mgx
> $$
>
> $$
> \Rightarrow \boxed{\enspace Fx = mg(h + x) \enspace}
> $$

---

### Type 03: দেয়াল যখন অনুভূমিকভাবে ছাদে (উপরে)

$$\boxed{\enspace Fx = \frac{1}{2}mv^2 - mgx \enspace}$$

> [!tip]- Proof (Type 03)
> $\Rightarrow$ **কাজ-শক্তি উপপাদ্য:**
>
> ছাদে পেরেক উপরের দিকে $x$ দূরত্ব প্রবেশ করে। ফলে বাধাদানকারী বল ($F$) এবং ওজন ($mg$) উভয়ই নিচের দিকে অর্থাৎ সরণের বিপরীতে ($\theta = 180^\circ$) ক্রিয়া করে।
>
> $$
> Fx\cos 180^\circ + mgx\cos 180^\circ = 0 - \frac{1}{2}mv^2
> $$
>
> $$
> \Rightarrow -Fx - mgx = -\frac{1}{2}mv^2
> $$
>
> $$
> \Rightarrow \boxed{\enspace Fx = \frac{1}{2}mv^2 - mgx \enspace}
> $$
>
> ---
>
> $\Rightarrow$ **শক্তির নিত্যতা সূত্র:**
>
> ছাদের উচ্চতা $h$ হলে আঘাতের শুরুতে মোট শক্তি $= \frac{1}{2}mv^2 + mgh$ এবং পেরেক $x$ দূরত্ব ঢোকার পর শেষ মোট শক্তি $= 0 + mg(h + x) = mgh + mgx$।
>
> শুরুর শক্তি থেকে শেষের শক্তির পার্থক্যই বাধাদানকারী বলের বিরুদ্ধে ব্যয় হয়েছে:
>
> $$
> Fx = \left(\frac{1}{2}mv^2 + mgh\right) - (mgh + mgx)
> $$
>
> $$
> \Rightarrow \boxed{\enspace Fx = \frac{1}{2}mv^2 - mgx \enspace}
> $$

---

> [!important] 31: $5\,kg$ ভরের কোনো হাতুড়ি দিয়ে একটি পেরেকে $2\,m\,s^{-1}$ বেগে আঘাত করায় পেরেকটি $10\,cm$ ঢুকে গেল। দেয়ালের বাধাদানকারী বল কত?
>
> > [!tip]- Solution
> >
> > যেহেতু দেয়ালের অবস্থান উল্লেখ নেই, তাই উলম্ব দেয়াল (Type 01) ধরে হিসাব করতে হবে।
> >
> > দেওয়া আছে,  
> > হাতুড়ির ভর, $m = 5\,kg$  
> > আঘাতের বেগ, $v = 2\,m\,s^{-1}$  
> > প্রবেশের গভীরতা, $x = 10\,cm = 0.1\,m$
> >
> > আমরা জানি,
> >
> > $$
> > Fx = \frac{1}{2}mv^2
> > $$
> >
> > $$
> > \Rightarrow F = \frac{\frac{1}{2}mv^2}{x}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > F = \frac{\frac{1}{2} \times 5 \times 2^2}{0.1}
> > $$
> >
> > $$
> > = \frac{10}{0.1}
> > $$
> >
> > $$
> > = \boxed{\enspace 100\,N \enspace}
> > $$

> [!important] 32: $5\,kg$ ভরের একটি বস্তু $5\,m$ উচ্চতা হতে কোনো পেরেকের উপর পড়ায় পেরেকটি মাটির মধ্যে $10\,cm$ প্রবেশ করল। মাটির গড় প্রতিরোধী বল কত?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > বস্তুর ভর, $m = 5\,kg$  
> > পতনের উচ্চতা, $h = 5\,m$  
> > প্রবেশের গভীরতা, $x = 10\,cm = 0.1\,m$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ১ (সাধারণ সূত্র):**
> >
> > পেরেকের উপর আঘাতের মুহূর্তে বস্তুটির বেগের বর্গ,
> >
> > $$
> > v^2 = u^2 + 2gh
> > $$
> >
> > $$
> > = 0 + 2 \times 9.8 \times 5 = 98\,m^2\,s^{-2}
> > $$
> >
> > আনুভূমিক মেঝের (Type 02) সূত্রানুসারে,
> >
> > $$
> > Fx = \frac{1}{2}mv^2 + mgx
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > F \times 0.1 = \frac{1}{2} \times 5 \times 98 + 5 \times 9.8 \times 0.1
> > $$
> >
> > $$
> > \Rightarrow 0.1F = 245 + 4.9
> > $$
> >
> > $$
> > \Rightarrow 0.1F = 249.9
> > $$
> >
> > $$
> > \Rightarrow F = \frac{249.9}{0.1}
> > $$
> >
> > $$
> > = \boxed{\enspace 2499\,N \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ২ (শর্টকাট সূত্র):**
> >
> > $$
> > Fx = mg(h + x)
> > $$
> >
> > $$
> > \Rightarrow F = \frac{mg(h + x)}{x}
> > $$
> >
> > $$
> > = \frac{5 \times 9.8 \times (5 + 0.1)}{0.1}
> > $$
> >
> > $$
> > = \frac{49 \times 5.1}{0.1}
> > $$
> >
> > $$
> > = \boxed{\enspace 2499\,N \enspace}
> > $$
