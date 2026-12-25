# গতিবিদ্যা
---

## প্রসঙ্গ কাঠামো (Reference Frame)

> যে কাঠামোর ওপর ভিত্তি করে কোনো গতিশীল বস্তুর গতির বর্ণনা করা হয় এবং এর অবস্থান, সরণ, বেগ, ত্বরণ ইত্যাদি নির্ণয় করা হয়, তাকে **প্রসঙ্গ কাঠামো (Reference Frame)** বলে।

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % 3D Cartesian axes
  \draw[->, very thick] (2.8, 2.0) -- (6.8, 2.0) node[right] {$X$};
  \draw[->, very thick] (2.8, 2.0) -- (2.8, 5.2) node[above] {$Y$};
  \draw[->, very thick] (2.8, 2.0) -- (1.0, 0.7) node[below left] {$Z$};
  \node[below right] at (2.8, 1.95) {$O\ (0,0,0)$};

  % Object P and position vector
  \fill[blue] (5.4, 4.1) circle (0.12);
  \node[above right, blue] at (5.45, 4.15) {$P(x, y, z)$};
  \draw[->, very thick, red] (2.8, 2.0) -- (5.32, 4.02);
  \node[above left, red] at (4.1, 3.1) {$\vec{r}$};

  % Dashed coordinate projections
  \draw[dashed, gray] (5.4, 4.1) -- (5.4, 2.0);
  \draw[dashed, gray] (5.4, 4.1) -- (2.8, 4.1);
  \node[below, gray] at (5.4, 1.95) {$x$};
  \node[left, gray] at (2.75, 4.1) {$y$};
\end{tikzpicture}
\end{document}
```

---

## দূরত্ব ও সরণ

### দূরত্ব (Distance)

> যেকোনো দিকে কোনো বস্তু যতটুকু পথ অতিক্রম করে, ঐ অতিক্রান্ত মোট পথের দৈর্ঘ্যকে উদ্দিষ্ট বস্তুর **দূরত্ব** বলে।

### সরণ (Displacement)

> নির্দিষ্ট দিকে কোনো বস্তুর অতিক্রান্ত দূরত্ব (অর্থাৎ আদি অবস্থান থেকে শেষ অবস্থানের মধ্যবর্তী সরলরৈখিক দূরত্ব)-কে তার **সরণ** বলে।

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Left Panel: General curved path vs straight displacement
  \fill[blue] (0.8, 1.8) circle (0.11);
  \node[left] at (0.7, 1.8) {$A$};
  \fill[blue] (4.4, 2.8) circle (0.11);
  \node[right] at (4.5, 2.8) {$B$};

  % Curved distance path
  \draw[very thick, teal] (0.8, 1.8) .. controls (1.6, 4.1) and (3.2, 0.5) .. (4.4, 2.8);
  \node[above, teal] at (2.1, 3.15) {$\mathrm{Distance}$};

  % Straight displacement vector
  \draw[->, very thick, red] (0.9, 1.83) -- (4.3, 2.77);
  \node[below right, red] at (2.4, 2.15) {$\mathrm{Displacement}$};

  \node at (2.6, 0.4) {$\mathrm{(a)\ General\ Path}$};

  % Right Panel: Numerical example (8 m east, then 4 m north)
  \draw[->, very thick, teal] (6.2, 1.4) -- (9.2, 1.4);
  \node[below, teal] at (7.7, 1.32) {$8\,\mathrm{m}$};
  \draw[->, very thick, teal] (9.2, 1.4) -- (9.2, 3.2);
  \node[right, teal] at (9.25, 2.3) {$4\,\mathrm{m}$};

  \draw[->, very thick, red] (6.2, 1.4) -- (9.12, 3.15);
  \node[above left, red] at (7.65, 2.45) {$s = \sqrt{8^2 + 4^2}$};

  \fill[blue] (6.2, 1.4) circle (0.09);
  \node[below left] at (6.2, 1.35) {$A$};
  \fill[blue] (9.2, 3.2) circle (0.09);
  \node[above right] at (9.2, 3.25) {$B$};

  \node at (7.8, 0.4) {$\mathrm{(b)\ Distance} = 12\,\mathrm{m}$};
\end{tikzpicture}
\end{document}
```

> [!note] দূরত্ব ও সরণের মূল পার্থক্য
> - **দূরত্ব** একটি **স্কেলার রাশি**; এর কেবল মান আছে, কোনো নির্দিষ্ট দিক নেই। দূরত্ব কখনো ঋণাত্মক হয় না।
> - **সরণ** একটি **ভেক্টর রাশি**; এর মান ও নির্দিষ্ট দিক (আদি অবস্থান হতে শেষ অবস্থানের দিকে) উভয়ই আছে। সরণ ধনাত্মক, ঋণাত্মক বা শূন্য হতে পারে।
> - যেকোনো গতির ক্ষেত্রে: $\text{দূরত্ব} \ge |\text{সরণ}|$।

---

## দ্রুতি ও বেগ (Speed & Velocity)

সময়ের সাপেক্ষে দূরত্বের পরিবর্তনের হারকে **দ্রুতি** এবং সরণের পরিবর্তনের হারকে **বেগ** বলে।

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Left column: Distance -> Speed
  \fill[blue!15] (0.4, 3.6) rectangle (2.6, 4.3);
  \draw[thick, blue] (0.4, 3.6) rectangle (2.6, 4.3);
  \node at (1.5, 3.95) {$\mathrm{Distance}$};

  \draw[->, very thick, blue] (1.5, 3.6) -- (1.5, 2.65);
  \node[right, gray] at (1.55, 3.12) {$\mathrm{Rate\ of\ change}$};

  \fill[teal!15] (0.4, 1.95) rectangle (2.6, 2.65);
  \draw[thick, teal] (0.4, 1.95) rectangle (2.6, 2.65);
  \node at (1.5, 2.3) {$\mathrm{Speed}$};

  \draw[->, thick] (1.1, 1.95) -- (0.7, 1.25);
  \draw[->, thick] (1.9, 1.95) -- (2.7, 1.25);

  \fill[gray!12] (0.0, 0.45) rectangle (1.7, 1.25);
  \draw[thick] (0.0, 0.45) rectangle (1.7, 1.25);
  \node at (0.85, 0.85) {$\mathrm{Avg.\ Speed}$};

  \fill[gray!12] (1.9, 0.45) rectangle (3.7, 1.25);
  \draw[thick] (1.9, 0.45) rectangle (3.7, 1.25);
  \node at (2.8, 0.85) {$\mathrm{Inst.\ Speed}$};

  % Right column: Displacement -> Velocity
  \fill[red!15] (6.1, 3.6) rectangle (8.7, 4.3);
  \draw[thick, red] (6.1, 3.6) rectangle (8.7, 4.3);
  \node at (7.4, 3.95) {$\mathrm{Displacement}$};

  \draw[->, very thick, red] (7.4, 3.6) -- (7.4, 2.65);
  \node[right, gray] at (7.45, 3.12) {$\mathrm{Rate\ of\ change}$};

  \fill[orange!15] (6.2, 1.95) rectangle (8.6, 2.65);
  \draw[thick, orange] (6.2, 1.95) rectangle (8.6, 2.65);
  \node at (7.4, 2.3) {$\mathrm{Velocity}$};

  \draw[->, thick] (7.0, 1.95) -- (6.3, 1.25);
  \draw[->, thick] (7.8, 1.95) -- (8.5, 1.25);

  \fill[gray!12] (5.3, 0.45) rectangle (7.3, 1.25);
  \draw[thick] (5.3, 0.45) rectangle (7.3, 1.25);
  \node at (6.3, 0.85) {$\mathrm{Avg.\ Velocity}$};

  \fill[gray!12] (7.5, 0.45) rectangle (9.6, 1.25);
  \draw[thick] (7.5, 0.45) rectangle (9.6, 1.25);
  \node at (8.55, 0.85) {$\mathrm{Inst.\ Velocity}$};
\end{tikzpicture}
\end{document}
```

---

### গড় দ্রুতি (Average Speed)

> কোনো সময় ব্যবধানে কোনো বস্তুর মোট অতিক্রান্ত দূরত্বকে মোট সময় দিয়ে ভাগ করলে যা পাওয়া যায়, তাকে **গড় দ্রুতি** বলে।

$$\boxed{\enspace \overline{v} = \frac{\text{মোট দূরত্ব}}{\text{মোট সময়}} = \frac{s}{t} = \frac{\Delta s}{\Delta t} \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Dhaka to Rajshahi curved road
  \fill[blue] (1.0, 1.8) circle (0.14);
  \node[below] at (1.0, 1.55) {$\mathrm{Dhaka}$};

  \fill[red] (7.8, 1.8) circle (0.14);
  \node[below] at (7.8, 1.55) {$\mathrm{Rajshahi}$};

  \draw[very thick, teal] (1.0, 1.8) .. controls (2.5, 3.1) and (3.8, 0.7) .. (5.0, 2.1) .. controls (6.0, 3.1) and (7.0, 1.1) .. (7.8, 1.8);
  \node[above, teal] at (4.4, 2.8) {$\mathrm{Total\ Distance} = s,\quad \mathrm{Total\ Time} = t$};
\end{tikzpicture}
\end{document}
```

> [!note] উদাহরণ
> ধরি, ঢাকা থেকে রাজশাহীর মোট দূরত্ব $s = 500\,\text{km}$ এবং অতিক্রম করতে মোট সময় $t = 5\,\text{h}$। তাহলে গাড়িটির গড় দ্রুতি:
> $$\overline{v} = \frac{s}{t} = \frac{500\,\text{km}}{5\,\text{h}} = 100\,\text{km\,h}^{-1}$$

---

### তাৎক্ষণিক দ্রুতি (Instantaneous Speed)

> সময় ব্যবধান শূন্যের কাছাকাছি ($\Delta t \to 0$) হলে গড় দ্রুতির সীমান্তিক মানকে **তাৎক্ষণিক দ্রুতি** বলে।

$$\boxed{\enspace v = \lim_{\Delta t \to 0} \frac{\Delta s}{\Delta t} = \frac{ds}{dt} \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Time axis / path showing t and t+dt
  \draw[->, very thick, blue] (0.8, 1.8) -- (8.2, 1.8);

  \fill[black] (1.5, 1.8) circle (0.1);
  \node[below] at (1.5, 1.65) {$t = 0$};

  \fill[red] (5.0, 1.8) circle (0.1);
  \node[below, red] at (5.0, 1.65) {$t$};

  \fill[teal] (5.8, 1.8) circle (0.1);
  \node[below, teal] at (6.15, 1.65) {$(t + dt)$};

  \draw[<->, thick, red] (5.0, 2.3) -- (5.8, 2.3);
  \node[above, red] at (5.4, 2.35) {$ds\ (dt \to 0)$};
\end{tikzpicture}
\end{document}
```

---

### গড় বেগ (Average Velocity)

> যেকোনো সময় ব্যবধানে কোনো বস্তুর মোট সরণকে মোট সময় দিয়ে ভাগ করলে যা পাওয়া যায়, তাকে **গড় বেগ** বলে।

$$\boxed{\enspace \overline{v} = \frac{s - 0}{t - 0} = \frac{\Delta s}{\Delta t} \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Straight line displacement from Dhaka to Rajshahi
  \draw[->, very thick, blue] (1.4, 2.0) -- (7.6, 2.0);
  \fill[blue] (1.4, 2.0) circle (0.12);
  \fill[red] (7.6, 2.0) circle (0.12);

  \node[above] at (1.4, 2.2) {$\mathrm{Dhaka}$};
  \node[below] at (1.4, 1.75) {$t = 0,\ s = 0$};

  \node[above] at (7.6, 2.2) {$\mathrm{Rajshahi}$};
  \node[below] at (7.6, 1.75) {$t = t,\ s = s$};

  \node[above, teal] at (4.5, 2.15) {$\Delta s = s - 0$};
\end{tikzpicture}
\end{document}
```

---

### তাৎক্ষণিক বেগ (Instantaneous Velocity)

> সময় ব্যবধান শূন্যের কাছাকাছি ($\Delta t \to 0$) হলে গড় বেগের সীমান্তিক মানকে **তাৎক্ষণিক বেগ** বলে।

$$\boxed{\enspace v = \lim_{\Delta t \to 0} \frac{\Delta s}{\Delta t} = \frac{ds}{dt} = \tan\theta \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]

  % Left Panel: Non-uniform velocity (curved s-t graph with tangent)
  \draw[->, thick] (0.6, 1.0) -- (4.6, 1.0) node[right] {$t$};
  \draw[->, thick] (0.6, 1.0) -- (0.6, 4.6) node[above] {$s$};

  % Curve s = 0.25 * (t)^2
  \draw[very thick, blue] plot[domain=0:3.4, samples=80] ({0.6 + \x}, {1.0 + 0.26*\x*\x});

  % Two close points at x=2.3 and x=2.6
  \fill[red] (2.9, 2.38) circle (0.09);
  \fill[red] (3.2, 2.76) circle (0.09);

  % Tangent line near x=2.45 (slope ~ 1.27)
  \draw[thick, teal] (2.0, 1.25) -- (4.1, 3.92);

  % Dashed vertical lines
  \draw[dashed, gray] (2.9, 2.38) -- (2.9, 1.0);
  \draw[dashed, gray] (3.2, 2.76) -- (3.2, 1.0);
  \node[below] at (2.8, 0.95) {$t$};
  \node[below] at (3.75, 0.95) {$(t+dt)$};
  \node[above, red] at (3.05, 1.02) {$dt \to 0$};

  % Dashed horizontal projection
  \draw[dashed, gray] (0.6, 2.38) -- (2.9, 2.38);
  \node[left] at (0.55, 2.38) {$s$};

  \node at (2.6, 0.1) {(a) Non-uniform Velocity};

  % Right Panel: Uniform velocity (straight line s-t graph with constant angle theta)
  \draw[->, thick] (6.2, 1.0) -- (10.0, 1.0) node[right] {$t$};
  \draw[->, thick] (6.2, 1.0) -- (6.2, 4.6) node[above] {$s$};

  % Straight line through origin
  \draw[very thick, blue] (6.2, 1.0) -- (9.4, 4.0);

  % Angle at origin
  \draw[thick, red] (6.9, 1.0) arc (0:43:0.7);
  \node[red] at (7.15, 1.32) {$\theta$};

  % Three points along line showing identical slope angle theta
  \fill[black] (7.2, 1.94) circle (0.08);
  \draw[thin, gray] (7.2, 1.94) -- (8.0, 1.94);
  \draw[thin, red] (7.6, 1.94) arc (0:43:0.4);

  \fill[black] (7.9, 2.59) circle (0.08);
  \draw[thin, gray] (7.9, 2.59) -- (8.7, 2.59);
  \draw[thin, red] (8.3, 2.59) arc (0:43:0.4);

  \fill[black] (8.6, 3.25) circle (0.08);
  \draw[thin, gray] (8.6, 3.25) -- (9.4, 3.25);
  \draw[thin, red] (9.0, 3.25) arc (0:43:0.4);

  % Projections for s and t
  \draw[dashed, gray] (9.1, 3.72) -- (9.1, 1.0);
  \draw[dashed, gray] (6.2, 3.72) -- (9.1, 3.72);
  \node[left] at (6.15, 3.72) {$s$};
  \node[below] at (9.1, 0.95) {$t$};

  \node[above left, teal] at (8.5, 3.65) {$\tan\theta = \frac{s}{t}$};
  \node at (8.1, 0.1) {(b) Uniform Velocity};

\end{tikzpicture}
\end{document}
```

> [!note] লেখচিত্র থেকে তাৎক্ষণিক বেগের তাৎপর্য
> - $s$-$t$ লেখচিত্রের যেকোনো বিন্দুতে অঙ্কিত **স্পর্শকের ঢাল** ($\tan\theta = \frac{ds}{dt}$) ঐ মুহূর্তের **তাৎক্ষণিক বেগ** নির্দেশ করে।
> - অসমবেগের ক্ষেত্রে ($s$-$t$ বক্ররেখা) প্রতি বিন্দুতে ঢাল পরিবর্তিত হয়, কিন্তু **সমবেগের ক্ষেত্রে** ($s$-$t$ সরলরেখা) প্রতিটি বিন্দুতে নতি কোণ $\theta$ সমান থাকায় ঢাল $\tan\theta = \frac{s}{t}$ সর্বদা ধ্রুব থাকে।

---

## গতির সমীকরণসমূহ (বীজগাণিতিক পদ্ধতি)

### ১. সমবেগের গতির সূত্র

> কোনো বস্তু নির্দিষ্ট দিকে সমান সময়ে সমান দূরত্ব অতিক্রম করলে তার বেগকে **সমবেগ** বলে।

$$\boxed{\enspace s = vt \enspace}$$

---

### ২. সমত্বরণের গতির সূত্রসমূহ

ধরি, কোনো বস্তু $t = 0$ সময়ে $s = 0$ অবস্থান হতে $u$ আদিবেগে যাত্রা শুরু করে $a$ **সমত্বরণে** ($a = \text{ধ্রুবক}$) চলে $t$ সময় পর $s$ সরণ অতিক্রম করে $v$ শেষবেগ প্রাপ্ত হয়।

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Motion track
  \draw[->, very thick, blue] (1.0, 2.0) -- (8.5, 2.0);

  % Initial state
  \fill[blue!25] (1.4, 2.0) rectangle (2.2, 2.7);
  \draw[thick, blue] (1.4, 2.0) rectangle (2.2, 2.7);
  \node[above] at (1.8, 2.8) {$u$};
  \node[below] at (1.8, 1.85) {$t = 0,\ s = 0$};

  % Constant acceleration arrow
  \draw[->, very thick, red] (4.0, 2.85) -- (5.8, 2.85);
  \node[above, red] at (4.9, 2.9) {$a = \mathrm{constant}$};

  % Final state
  \fill[teal!25] (7.0, 2.0) rectangle (7.8, 2.7);
  \draw[thick, teal] (7.0, 2.0) rectangle (7.8, 2.7);
  \node[above] at (7.4, 2.8) {$v$};
  \node[below] at (7.4, 1.85) {$t = t,\ s = s$};

  % Displacement s
  \draw[<->, thick] (1.8, 1.0) -- (7.4, 1.0);
  \node[below] at (4.6, 0.95) {$s$};
\end{tikzpicture}
\end{document}
```

#### (ক) প্রথম সূত্র: $v = u + at$
#### (খ) দ্বিতীয় সূত্র: $s = \left(\frac{u + v}{2}\right)t$

#### (গ) তৃতীয় সূত্র: $s = ut + \frac{1}{2}at^2$

#### (ঘ) চতুর্থ সূত্র: $v^2 = u^2 + 2as$

---

## গড়বেগ এবং গড়দ্রুতির বিশেষ ক্ষেত্রসমূহ

> [!warning] গুরুত্বপূর্ণ সতর্কতা
> সকল ক্ষেত্রে $\overline{v} = \frac{v_1 + v_2}{2}$ সূত্রটি কার্যকর নয়! এই সূত্রটি কেবল তখনই প্রযোজ্য যখন বস্তুটি **সমান সময় ব্যবধানে** ($t_1 = t_2 = t$) ভিন্ন বেগে চলে অথবা **সমত্বরণে** গতিশীল থাকে।

> [!important] 01: একজন বালক $3\,\text{m}$ ব্যাসার্ধবিশিষ্ট একটি বৃত্তাকার পথের অর্ধবৃত্ত অতিক্রম করে $A$ বিন্দু থেকে $B$ বিন্দুতে পৌঁছাতে $3\,\text{min}$ সময় নেয়। বালকের গড়দ্রুতি ও গড়বেগ নির্ণয় কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Full circle dashed, semicircle path solid
>   \draw[dashed, thick, gray] (4.0, 2.2) circle (1.6);
>   \draw[very thick, blue] (4.0, 0.6) arc (270:90:1.6);
>
>   % Center and radius
>   \fill[black] (4.0, 2.2) circle (0.08);
>   \draw[thick, red] (4.0, 2.2) -- (5.6, 2.2);
>   \node[above, red] at (4.8, 2.25) {$r = 3\,\mathrm{m}$};
>
>   % Diameter AB (Displacement)
>   \draw[->, very thick, teal] (4.0, 0.6) -- (4.0, 3.72);
>   \node[right, teal] at (4.05, 1.4) {$s = 2r$};
>
>   % Points A and B
>   \fill[blue] (4.0, 0.6) circle (0.11);
>   \node[below] at (4.0, 0.45) {$A$};
>   \fill[blue] (4.0, 3.8) circle (0.11);
>   \node[above] at (4.0, 3.92) {$B$};
>
>   % Path length label
>   \node[left, blue] at (2.25, 2.2) {$d = \pi r$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > বৃত্তাকার পথের ব্যাসার্ধ, $r = 3\,\text{m}$  
> > মোট সময়, $t = 3\,\text{min}$
> >
> > ---
> >
> > $\Rightarrow$ **বালকের গড়দ্রুতি নির্ণয়:**
> >
> > $A$ থেকে $B$-তে অর্ধবৃত্তাকার পথে অতিক্রান্ত মোট দূরত্ব (অর্ধপরিধি),
> >
> > $$
> > d = \frac{2\pi r}{2} = \pi r
> > $$
> >
> > আমরা জানি,
> >
> > $$
> > \text{গড়দ্রুতি} = \frac{\text{মোট দূরত্ব }(d)}{\text{মোট সময় }(t)}
> > $$
> >
> > $$
> > = \frac{\pi r}{t}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > \text{গড়দ্রুতি} = \frac{3.1416 \times 3\,\text{m}}{3\,\text{min}}
> > $$
> >
> > $$
> > = \boxed{\enspace 3.1416\,\text{m\,min}^{-1} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **বালকের গড়বেগ নির্ণয়:**
> >
> > $A$ থেকে $B$-এর মধ্যবর্তী সরলরৈখিক দূরত্ব (সরণ) হলো বৃত্তের ব্যাস,
> >
> > $$
> > s = 2r
> > $$
> >
> > আমরা জানি,
> >
> > $$
> > \text{গড়বেগ} = \frac{\text{মোট সরণ }(s)}{\text{মোট সময় }(t)}
> > $$
> >
> > $$
> > = \frac{2r}{t}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > \text{গড়বেগ} = \frac{2 \times 3\,\text{m}}{3\,\text{min}}
> > $$
> >
> > $$
> > = \boxed{\enspace 2\,\text{m\,min}^{-1} \enspace}
> > $$

---

### Case 1: সমান দূরত্ব ($s_1 = s_2 = s$) ভিন্ন বেগে ($v_1, v_2$) অতিক্রম করলে

$$\boxed{\enspace \overline{v} = \frac{2v_1 v_2}{v_1 + v_2} \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Equal distance segments s and s
  \draw[very thick, blue] (1.0, 2.0) -- (4.5, 2.0);
  \draw[very thick, teal] (4.5, 2.0) -- (8.0, 2.0);

  \fill[black] (1.0, 2.0) circle (0.1);
  \fill[black] (4.5, 2.0) circle (0.1);
  \fill[black] (8.0, 2.0) circle (0.1);

  \node[above, blue] at (2.75, 2.15) {$v_1,\ t_1$};
  \node[below, blue] at (2.75, 1.8) {$s_1 = s$};

  \node[above, teal] at (6.25, 2.15) {$v_2,\ t_2$};
  \node[below, teal] at (6.25, 1.8) {$s_2 = s$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof: Case 1 ($\overline{v} = \frac{2v_1 v_2}{v_1 + v_2}$)
> ধরি, কোনো বস্তু প্রথম $s$ দূরত্ব $v_1$ বেগে $t_1$ সময়ে এবং পরবর্তী সমান $s$ দূরত্ব $v_2$ বেগে $t_2$ সময়ে অতিক্রম করে।
>
> এখানে $s_1 = s_2 = s$।
>
> সুতরাং প্রথম অংশের সময় $t_1 = \frac{s}{v_1}$ এবং দ্বিতীয় অংশের সময় $t_2 = \frac{s}{v_2}$।
>
> আমরা জানি, গড়দ্রুতি,
>
> $$
> \overline{v} = \frac{\text{মোট দূরত্ব}}{\text{মোট সময়}}
> $$
>
> $$
> = \frac{s_1 + s_2}{t_1 + t_2}
> $$
>
> $$
> = \frac{s + s}{\frac{s}{v_1} + \frac{s}{v_2}}
> $$
>
> $$
> = \frac{2s}{s\left(\frac{1}{v_1} + \frac{1}{v_2}\right)}
> $$
>
> $$
> = \frac{2s}{s\left(\frac{v_1 + v_2}{v_1 v_2}\right)}
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace \overline{v} = \frac{2v_1 v_2}{v_1 + v_2} \enspace}
> $$

---

### Case 2: সমান সময়ে ($t_1 = t_2 = t$) ভিন্ন বেগে ($v_1, v_2$) অতিক্রম করলে

$$\boxed{\enspace \overline{v} = \frac{v_1 + v_2}{2} \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Equal time segments t and t
  \draw[very thick, blue] (1.0, 2.0) -- (4.2, 2.0);
  \draw[very thick, red] (4.2, 2.0) -- (8.2, 2.0);

  \fill[black] (1.0, 2.0) circle (0.1);
  \fill[black] (4.2, 2.0) circle (0.1);
  \fill[black] (8.2, 2.0) circle (0.1);

  \node[above, blue] at (2.6, 2.15) {$v_1,\ s_1 = v_1 t$};
  \node[below, blue] at (2.6, 1.8) {$t_1 = t$};

  \node[above, red] at (6.2, 2.15) {$v_2,\ s_2 = v_2 t$};
  \node[below, red] at (6.2, 1.8) {$t_2 = t$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof: Case 2 ($\overline{v} = \frac{v_1 + v_2}{2}$)
> ধরি, কোনো বস্তু প্রথম $t$ সময়ে $v_1$ বেগে $s_1$ দূরত্ব এবং পরবর্তী সমান $t$ সময়ে $v_2$ বেগে $s_2$ দূরত্ব অতিক্রম করে।
>
> এখানে, $s_1 = v_1 t$ এবং $s_2 = v_2 t$।
>
> আমরা জানি, গড়দ্রুতি,
>
> $$
> \overline{v} = \frac{\text{মোট দূরত্ব}}{\text{মোট সময়}}
> $$
>
> $$
> = \frac{s_1 + s_2}{t + t}
> $$
>
> $$
> = \frac{v_1 t + v_2 t}{2t}
> $$
>
> $$
> = \frac{t(v_1 + v_2)}{2t}
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace \overline{v} = \frac{v_1 + v_2}{2} \enspace}
> $$

> [!note] সরলরৈখিক একই দিকে গতির ক্ষেত্রে
> বস্তুটি একই সরলরেখা বরাবর একই দিকে চললে মোট সরণ ও মোট দূরত্ব সমান হয় ($s = d$)। তাই Case 1 এবং Case 2 উভয় ক্ষেত্রেই গড়বেগের সূত্র গড়দ্রুতির সূত্রের অনুরূপ হবে।

---

### Case 3: ভিন্ন দূরত্ব ($s_1, s_2$) ও ভিন্ন সময় ($t_1, t_2$) হলে (সাধারণ ক্ষেত্র)

$$\boxed{\enspace \overline{v} = \frac{s_1 + s_2}{t_1 + t_2} \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % General unequal segments
  \draw[very thick, blue] (1.0, 2.0) -- (4.0, 2.0);
  \draw[very thick, orange] (4.0, 2.0) -- (8.2, 2.0);

  \fill[black] (1.0, 2.0) circle (0.1);
  \fill[black] (4.0, 2.0) circle (0.1);
  \fill[black] (8.2, 2.0) circle (0.1);

  \node[above, blue] at (2.5, 2.15) {$v_1,\ t_1$};
  \node[below, blue] at (2.5, 1.8) {$s_1$};

  \node[above, orange] at (6.1, 2.15) {$v_2,\ t_2$};
  \node[below, orange] at (6.1, 1.8) {$s_2$};
\end{tikzpicture}
\end{document}
```

### গড়দ্রুতির সূত্রের সারসংক্ষেপ

| ক্ষেত্র | শর্ত | গড়দ্রুতির সূত্র ($\overline{v}$) |
| :--- | :--- | :--- |
| Case 1 | দূরত্ব সমান ($s_1 = s_2 = s$) | $$\overline{v} = \frac{2v_1 v_2}{v_1 + v_2}$$ |
| Case 2 | সময় সমান ($t_1 = t_2 = t$) | $$\overline{v} = \frac{v_1 + v_2}{2}$$ |
| Case 3 | দূরত্ব ও সময় উভয়ই ভিন্ন | $$\overline{v} = \frac{s_1 + s_2}{t_1 + t_2}$$ |

---

> [!important] 02: একটি গাড়ি তার যাত্রাপথের অর্ধেক দূরত্ব $40\,\text{km\,h}^{-1}$ এবং বাকি অর্ধেক দূরত্ব $60\,\text{km\,h}^{-1}$ বেগে সরলরৈখিক পথে অতিক্রম করে। গাড়িটির গড়বেগ কত?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   \draw[very thick, blue] (1.0, 1.6) -- (4.6, 1.6);
>   \draw[very thick, teal] (4.6, 1.6) -- (8.2, 1.6);
>   \fill[black] (1.0, 1.6) circle (0.09);
>   \fill[black] (4.6, 1.6) circle (0.09);
>   \fill[black] (8.2, 1.6) circle (0.09);
>
>   \node[above, blue] at (2.8, 1.75) {$v_1 = 40\,\mathrm{km\,h^{-1}}$};
>   \node[below, blue] at (2.8, 1.45) {$s$};
>
>   \node[above, teal] at (6.4, 1.75) {$v_2 = 60\,\mathrm{km\,h^{-1}}$};
>   \node[below, teal] at (6.4, 1.45) {$s$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > প্রথম অর্ধেক দূরত্ব ($s$) অতিক্রমের বেগ, $v_1 = 40\,\text{km\,h}^{-1}$  
> > বাকি অর্ধেক দূরত্ব ($s$) অতিক্রমের বেগ, $v_2 = 60\,\text{km\,h}^{-1}$
> >
> > যেহেতু গাড়িটি একই দিকে সরলরৈখিক পথে সমান দুটি দূরত্ব অতিক্রম করেছে, তাই গড়বেগ,
> >
> > $$
> > \overline{v} = \frac{2v_1 v_2}{v_1 + v_2}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > \overline{v} = \frac{2 \times 40 \times 60}{40 + 60}
> > $$
> >
> > $$
> > = \frac{4800}{100}
> > $$
> >
> > $$
> > = \boxed{\enspace 48\,\text{km\,h}^{-1} \enspace}
> > $$

> [!important] 03: একজন বালক সাইকেল চালিয়ে বাড়ি থেকে $5\,\text{m\,s}^{-1}$ বেগে স্কুলে যায় এবং স্কুল থেকে $6\,\text{m\,s}^{-1}$ বেগে বাড়িতে ফিরে আসে। তার গড়দ্রুতি ও গড়বেগ হিসাব কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Home and School nodes
>   \fill[blue!20] (0.8, 1.3) rectangle (2.2, 2.2);
>   \draw[thick, blue] (0.8, 1.3) rectangle (2.2, 2.2);
>   \node at (1.5, 1.75) {$\mathrm{Home}$};
>
>   \fill[teal!20] (7.2, 1.3) rectangle (8.8, 2.2);
>   \draw[thick, teal] (7.2, 1.3) rectangle (8.8, 2.2);
>   \node at (8.0, 1.75) {$\mathrm{School}$};
>
>   % Going arrow
>   \draw[->, very thick, blue] (2.3, 2.0) -- (7.1, 2.0);
>   \node[above, blue] at (4.7, 2.05) {$v_1 = 5\,\mathrm{m\,s^{-1}}\ (s)$};
>
>   % Returning arrow
>   \draw[->, very thick, red] (7.1, 1.5) -- (2.3, 1.5);
>   \node[below, red] at (4.7, 1.42) {$v_2 = 6\,\mathrm{m\,s^{-1}}\ (s)$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > স্কুলে যাওয়ার বেগ, $v_1 = 5\,\text{m\,s}^{-1}$  
> > বাড়ি ফেরার বেগ, $v_2 = 6\,\text{m\,s}^{-1}$
> >
> > ---
> >
> > $\Rightarrow$ **গড়দ্রুতি নির্ণয়:**
> >
> > যেহেতু যাওয়ার দূরত্ব এবং ফিরে আসার দূরত্ব সমান ($s$), তাই গড়দ্রুতি,
> >
> > $$
> > \overline{v}_{\text{speed}} = \frac{2v_1 v_2}{v_1 + v_2}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > \overline{v}_{\text{speed}} = \frac{2 \times 5 \times 6}{5 + 6}
> > $$
> >
> > $$
> > = \boxed{\enspace \frac{60}{11}\,\text{m\,s}^{-1} \approx 5.45\,\text{m\,s}^{-1} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **গড়বেগ নির্ণয়:**
> >
> > বালকটি বাড়ি থেকে স্কুলে গিয়ে পুনরায় বাড়িতে ফিরে আসায় আদি অবস্থান ও শেষ অবস্থান একই বিন্দুতে। সুতরাং মোট সরণ $= 0$।
> >
> > $$
> > \overline{v}_{\text{vel}} = \frac{\text{মোট সরণ}}{\text{মোট সময়}}
> > $$
> >
> > $$
> > = \frac{0}{t}
> > $$
> >
> > $$
> > = \boxed{\enspace 0 \enspace}
> > $$

---



> [!note] গ্রাফের সাহায্যে গাণিতিক সমস্যা সমাধানের মূলনীতি
> 1. $x$-অক্ষ বরাবর সর্বদা **সময় ($t$)** নেব।
> 2. $y$-অক্ষ বরাবর **বেগ ($v$)** নেব।
> 3. $v$-$t$ লেখচিত্রের নিচের **ক্ষেত্রফল = সরণ ($s$)**।
> 4. $v$-$t$ লেখচিত্রের **ঢাল = ত্বরণ ($a$)**।

---

## গাণিতিক সমস্যাবলি

> [!important] 04: একটি গাড়ি কোনো বিন্দু $10\,\text{m\,s}^{-1}$ বেগে অতিক্রমের পর $2\,\text{m\,s}^{-2}$ ত্বরণ নিয়ে $5\,\text{s}$ চলল। গাড়ির সরণ এবং $5\,\text{s}$ পর বেগ নির্ণয় কর।
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > আদিবেগ, $u = 10\,\text{m\,s}^{-1}$  
> > ত্বরণ, $a = 2\,\text{m\,s}^{-2}$  
> > সময়, $t = 5\,\text{s}$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ১ (গতির সমীকরণ ব্যবহার করে):**
> >
> > $5\,\text{s}$ পর বেগ,
> >
> > $$
> > v = u + at
> > $$
> >
> > $$
> > = 10 + 2 \times 5
> > $$
> >
> > $$
> > = 10 + 10
> > $$
> >
> > $$
> > = \boxed{\enspace 20\,\text{m\,s}^{-1} \enspace}
> > $$
> >
> > $5\,\text{s}$-এ অতিক্রান্ত সরণ,
> >
> > $$
> > s = ut + \frac{1}{2}at^2
> > $$
> >
> > $$
> > = 10 \times 5 + \frac{1}{2} \times 2 \times 5^2
> > $$
> >
> > $$
> > = 50 + 25
> > $$
> >
> > $$
> > = \boxed{\enspace 75\,\text{m} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ২ (বিকল্প — $v$-$t$ গ্রাফের সাহায্যে):**
> >
> > ```tikz
> > \begin{document}
> > \begin{tikzpicture}[>=stealth]
> >   % Shaded rectangle and triangle
> >   \fill[blue!15] (1.0, 0.8) rectangle (5.5, 2.3);
> >   \fill[teal!15] (1.0, 2.3) -- (5.5, 2.3) -- (5.5, 3.8) -- cycle;
> >
> >   % Axes
> >   \draw[->, thick] (1.0, 0.8) -- (6.8, 0.8) node[right] {$t\,(\mathrm{s})$};
> >   \draw[->, thick] (1.0, 0.8) -- (1.0, 4.5) node[above] {$v\,(\mathrm{m\,s^{-1}})$};
> >
> >   % Plot
> >   \draw[very thick, blue] (1.0, 2.3) -- (5.5, 3.8);
> >   \draw[dashed, gray] (1.0, 2.3) -- (5.5, 2.3);
> >   \draw[thick, gray] (5.5, 0.8) -- (5.5, 3.8);
> >
> >   % Labels
> >   \node[below] at (1.0, 0.72) {$0$};
> >   \node[below] at (5.5, 0.72) {$5$};
> >   \node[left] at (0.95, 2.3) {$10$};
> >   \node[left] at (0.95, 3.8) {$20$};
> >   \draw[dashed, gray] (1.0, 3.8) -- (5.5, 3.8);
> >
> >   % Slope rise annotation
> >   \draw[<->, thick, red] (5.9, 2.3) -- (5.9, 3.8);
> >   \node[right, red] at (5.95, 3.05) {$\Delta v = 10$};
> > \end{tikzpicture}
> > \end{document}
> > ```
> >
> > আমরা জানি, $v$-$t$ লেখচিত্রের ঢাল = ত্বরণ ($a = 2\,\text{m\,s}^{-2}$)।
> >
> > ধরি, $5\,\text{s}$-এ বেগের বৃদ্ধি $= \Delta v$। তাহলে,
> >
> > $$
> > a = \frac{\Delta v}{t}
> > $$
> >
> > $$
> > \Rightarrow 2 = \frac{\Delta v}{5}
> > $$
> >
> > $$
> > \Rightarrow \Delta v = 10\,\text{m\,s}^{-1}
> > $$
> >
> > সুতরাং, $5\,\text{s}$ পর মোট বেগ,
> >
> > $$
> > v = u + \Delta v = 10 + 10 = \boxed{\enspace 20\,\text{m\,s}^{-1} \enspace}
> > $$
> >
> > এবং $v$-$t$ লেখচিত্রের ক্ষেত্রফল হতে মোট সরণ,
> >
> > $$
> > s = \text{আয়তক্ষেত্রের ক্ষেত্রফল} + \text{ত্রিভুজের ক্ষেত্রফল}
> > $$
> >
> > $$
> > = (10 \times 5) + \frac{1}{2} \times 5 \times 10
> > $$
> >
> > $$
> > = 50 + 25
> > $$
> >
> > $$
> > = \boxed{\enspace 75\,\text{m} \enspace}
> > $$

> [!important] 05: $50\,\text{kg}$ ভরের একজন চালক $950\,\text{kg}$ ভরের একটি গাড়ি স্থিরাবস্থান থেকে $10\,\text{s}$ সমত্বরণে চালালো। অতঃপর $10\,\text{min}$ সমবেগে চালানোর পরে $5\,\text{s}$ সময়ের মধ্যে গাড়িটিকে ব্রেক প্রয়োগে থামালো। যাত্রা শুরুর $2\,\text{s}$-এ অর্জিত বেগ $4\,\text{m\,s}^{-1}$ হলে, গাড়ির মোট অতিক্রান্ত দূরত্ব কত?
>
> > [!tip]- Solution
> >
> > ```tikz
> > \begin{document}
> > \begin{tikzpicture}[>=stealth]
> >   % Shaded trapezoid regions s1, s2, s3
> >   \fill[blue!15] (0.8, 0.8) -- (2.8, 3.6) -- (2.8, 0.8) -- cycle;
> >   \fill[teal!15] (2.8, 0.8) rectangle (7.0, 3.6);
> >   \fill[red!15] (7.0, 0.8) -- (7.0, 3.6) -- (8.4, 0.8) -- cycle;
> >
> >   % Axes
> >   \draw[->, thick] (0.8, 0.8) -- (9.4, 0.8) node[right] {$t\,(\mathrm{s})$};
> >   \draw[->, thick] (0.8, 0.8) -- (0.8, 4.5) node[above] {$v\,(\mathrm{m\,s^{-1}})$};
> >
> >   % Plot outline
> >   \draw[very thick, blue] (0.8, 0.8) -- (2.8, 3.6) -- (7.0, 3.6) -- (8.4, 0.8);
> >   \draw[dashed, gray] (2.8, 3.6) -- (2.8, 0.8);
> >   \draw[dashed, gray] (7.0, 3.6) -- (7.0, 0.8);
> >   \draw[dashed, gray] (0.8, 3.6) -- (2.8, 3.6);
> >
> >   % Intermediate point (t=2, v=4)
> >   \fill[red] (1.4, 1.64) circle (0.08);
> >   \draw[dashed, red] (1.4, 1.64) -- (1.4, 0.8);
> >   \draw[dashed, red] (0.8, 1.64) -- (1.4, 1.64);
> >   \node[left, red] at (0.75, 1.64) {$4$};
> >   \node[below, red] at (1.4, 0.75) {$2$};
> >
> >   % Main labels
> >   \node[left] at (0.75, 3.6) {$20$};
> >   \node[below] at (0.8, 0.72) {$0$};
> >   \node[below] at (2.8, 0.72) {$10$};
> >   \node[below] at (4.9, 0.72) {$\Delta t_2 = 600\,\mathrm{s}$};
> >   \node[below] at (7.7, 0.72) {$\Delta t_3 = 5\,\mathrm{s}$};
> >
> >   % Region names
> >   \node[blue] at (2.15, 1.55) {$s_1$};
> >   \node[teal] at (4.9, 2.2) {$s_2$};
> >   \node[red] at (7.45, 1.55) {$s_3$};
> > \end{tikzpicture}
> > \end{document}
> > ```
> >
> > *(দ্রষ্টব্য: দূরত্ব নির্ণয়ে চালক ও গাড়ির ভরের প্রয়োজন নেই।)*
> >
> > প্রথম অংশে গাড়িটি স্থিরাবস্থা ($u = 0$) থেকে সমত্বরণে চলে $2\,\text{s}$-এ $4\,\text{m\,s}^{-1}$ বেগ অর্জন করে।
> >
> > সুতরাং প্রথম অংশের ঢাল বা সমত্বরণ,
> >
> > $$
> > a = \frac{4 - 0}{2 - 0} = 2\,\text{m\,s}^{-2}
> > $$
> >
> > $10\,\text{s}$ শেষে অর্জিত সর্বোচ্চ বেগ $v$ হলে,
> >
> > $$
> > a = \frac{v}{10}
> > $$
> >
> > $$
> > \Rightarrow 2 = \frac{v}{10}
> > $$
> >
> > $$
> > \Rightarrow v = 20\,\text{m\,s}^{-1}
> > $$
> >
> > এখানে তিনটি অংশের সময় ব্যবধান:  
> > সমত্বরণের সময়, $t_1 = 10\,\text{s}$  
> > সমবেগের সময়, $t_2 = 10\,\text{min} = 10 \times 60\,\text{s} = 600\,\text{s}$  
> > সমমন্দনের সময়, $t_3 = 5\,\text{s}$
> >
> > $v$-$t$ লেখচিত্রের নিচের মোট ক্ষেত্রফল হতে গাড়ির মোট অতিক্রান্ত দূরত্ব,
> >
> > $$
> > s = s_1 + s_2 + s_3
> > $$
> >
> > $$
> > = \left(\frac{1}{2} \times 10 \times 20\right) + (600 \times 20) + \left(\frac{1}{2} \times 5 \times 20\right)
> > $$
> >
> > $$
> > = 100 + 12000 + 50
> > $$
> >
> > $$
> > = \boxed{\enspace 12150\,\text{m} \enspace}
> > $$

> [!important] 06: একটি গাড়ি $A$ স্টেশন হতে স্থিরাবস্থায় যাত্রা শুরু করে সমত্বরণে চলে $B$ স্টেশনে পৌঁছায়। অতঃপর সমমন্দনে চলে $C$ স্টেশনে গিয়ে থামে। যাত্রাপথে সর্বোচ্চ বেগ $60\,\text{km\,h}^{-1}$ এবং যাত্রাকালের মোট সময় $2\,\text{h}$ হলে, মোট অতিক্রান্ত দূরত্ব কত?
>
> > [!tip]- Solution
> >
> > ```tikz
> > \begin{document}
> > \begin{tikzpicture}[>=stealth]
> >   % Shaded triangle ABC
> >   \fill[blue!15] (1.0, 0.8) -- (4.4, 3.8) -- (7.2, 0.8) -- cycle;
> >
> >   % Axes
> >   \draw[->, thick] (1.0, 0.8) -- (8.4, 0.8) node[right] {$t\,(\mathrm{h})$};
> >   \draw[->, thick] (1.0, 0.8) -- (1.0, 4.5) node[above] {$v\,(\mathrm{km\,h^{-1}})$};
> >
> >   % Triangle lines
> >   \draw[very thick, blue] (1.0, 0.8) -- (4.4, 3.8) -- (7.2, 0.8);
> >   \draw[dashed, gray] (4.4, 3.8) -- (4.4, 0.8);
> >   \draw[dashed, gray] (1.0, 3.8) -- (4.4, 3.8);
> >
> >   % Labels
> >   \node[below left] at (1.0, 0.78) {$A\ (t = 0)$};
> >   \node[above] at (4.4, 3.88) {$B$};
> >   \node[below] at (7.2, 0.75) {$C\ (t = 2\,\mathrm{h})$};
> >   \node[left] at (0.95, 3.8) {$60$};
> >
> >   \draw[<->, thick, red] (1.0, 0.2) -- (7.2, 0.2);
> >   \node[below, red] at (4.1, 0.15) {$2\,\mathrm{h}$};
> > \end{tikzpicture}
> > \end{document}
> > ```
> >
> > দেওয়া আছে,  
> > সর্বোচ্চ বেগ (ত্রিভুজের উচ্চতা), $v_{\max} = 60\,\text{km\,h}^{-1}$  
> > মোট সময় (ত্রিভুজের ভূমি), $t = 2\,\text{h}$
> >
> > $v$-$t$ লেখচিত্রের নিচে গঠিত ত্রিভুজটির ক্ষেত্রফলই গাড়িটির মোট অতিক্রান্ত দূরত্ব নির্দেশ করে।
> >
> > সুতরাং, মোট অতিক্রান্ত দূরত্ব,
> >
> > $$
> > s = \frac{1}{2} \times \text{ভূমি} \times \text{উচ্চতা}
> > $$
> >
> > $$
> > = \frac{1}{2} \times 2 \times 60
> > $$
> >
> > $$
> > = \boxed{\enspace 60\,\text{km} \enspace}
> > $$

> [!important] 07: একটি গাড়ি প্রথম $2\,\text{s}$-এ $100\,\text{m}$ এবং পরবর্তী $4\,\text{s}$-এ $104\,\text{m}$ দূরত্ব অতিক্রম করে। গাড়িটির আদিবেগ এবং ত্বরণ নির্ণয় কর। ত্বরণ অপরিবর্তিত থাকলে গাড়িটি পরবর্তী $4\,\text{s}$-এ কত দূরত্ব অতিক্রম করবে?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Timeline path
>   \draw[->, very thick, blue] (0.6, 2.0) -- (9.2, 2.0);
>
>   \fill[black] (1.0, 2.0) circle (0.1);
>   \fill[black] (3.4, 2.0) circle (0.1);
>   \fill[black] (6.2, 2.0) circle (0.1);
>   \fill[black] (8.8, 2.0) circle (0.1);
>
>   % Time labels above
>   \node[above] at (1.0, 2.15) {$t = 0$};
>   \node[above, teal] at (2.2, 2.15) {$2\,\mathrm{s}$};
>   \node[above, teal] at (4.8, 2.15) {$4\,\mathrm{s}$};
>   \node[above, red] at (7.5, 2.15) {$4\,\mathrm{s}$};
>
>   % Distance labels below
>   \draw[<->, thick] (1.0, 1.35) -- (3.4, 1.35);
>   \node[below] at (2.2, 1.3) {$100\,\mathrm{m}$};
>
>   \draw[<->, thick] (3.4, 1.35) -- (6.2, 1.35);
>   \node[below] at (4.8, 1.3) {$104\,\mathrm{m}$};
>
>   \draw[<->, thick, red] (6.2, 1.35) -- (8.8, 1.35);
>   \node[below, red] at (7.5, 1.3) {$s = ?$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > ধরি, গাড়িটির আদিবেগ $= u$ এবং সমত্বরণ $= a$।
> >
> > ---
> >
> > $\Rightarrow$ **১ম ক্ষেত্রে ($t_1 = 2\,\text{s}$-এ অতিক্রান্ত সরণ $s_1 = 100\,\text{m}$):**
> >
> > আমরা জানি,
> >
> > $$
> > s = ut + \frac{1}{2}at^2
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > 100 = 2u + \frac{1}{2}a(2)^2
> > $$
> >
> > $$
> > \Rightarrow 100 = 2u + 2a
> > $$
> >
> > উভয় পক্ষকে $2$ দ্বারা ভাগ করে পাই,
> >
> > $$
> > u + a = 50 \qquad \dots\enspace (i)
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **২য় ক্ষেত্রে (শুরু থেকে মোট $t_2 = (2 + 4) = 6\,\text{s}$-এ মোট সরণ $s_2 = (100 + 104) = 204\,\text{m}$):**
> >
> > $$
> > (100 + 104) = u(2 + 4) + \frac{1}{2}a(6)^2
> > $$
> >
> > $$
> > \Rightarrow 204 = 6u + 18a
> > $$
> >
> > উভয় পক্ষকে $6$ দ্বারা ভাগ করে পাই,
> >
> > $$
> > u + 3a = 34 \qquad \dots\enspace (ii)
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **আদিবেগ ($u$) ও ত্বরণ ($a$) নির্ণয়:**
> >
> > সমীকরণ $(ii)$ হতে সমীকরণ $(i)$ বিয়োগ করে পাই,
> >
> > $$
> > (u + 3a) - (u + a) = 34 - 50
> > $$
> >
> > $$
> > \Rightarrow 2a = -16
> > $$
> >
> > $$
> > \Rightarrow a = \boxed{\enspace -8\,\text{m\,s}^{-2} \enspace}
> > $$
> >
> > সমীকরণ $(i)$-এ $a = -8\,\text{m\,s}^{-2}$ বসিয়ে পাই,
> >
> > $$
> > u + (-8) = 50
> > $$
> >
> > $$
> > \Rightarrow u = 50 + 8
> > $$
> >
> > $$
> > = \boxed{\enspace 58\,\text{m\,s}^{-1} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **পরবর্তী $4\,\text{s}$-এ অতিক্রান্ত সরণ নির্ণয়:**
> >
> > শুরু থেকে মোট $(2 + 4 + 4) = 10\,\text{s}$-এ অতিক্রান্ত সরণ,
> >
> > $$
> > s_{10} = ut + \frac{1}{2}at^2
> > $$
> >
> > $$
> > = 58 \times 10 + \frac{1}{2} \times (-8) \times (10)^2
> > $$
> >
> > $$
> > = 580 - 400
> > $$
> >
> > $$
> > = 180\,\text{m}
> > $$
> >
> > অতএব, পরবর্তী $4\,\text{s}$-এ (অর্থাৎ $t = 6\,\text{s}$ থেকে $t = 10\,\text{s}$ পর্যন্ত) অতিক্রান্ত সরণ,
> >
> > $$
> > s = 180 - 100 - 104
> > $$
> >
> > $$
> > = \boxed{\enspace -24\,\text{m} \enspace}
> > $$
> >
> > *(কনসেপ্ট নোট: এখানে ঋণাত্মক চিহ্ন নির্দেশ করে যে, ত্বরণ $a = -8\,\text{m\,s}^{-2}$ অপরিবর্তিত থাকায় গাড়িটি $t = \frac{58}{8} = 7.25\,\text{s}$ সময়ে থেমে গিয়ে বিপরীত দিকে ফিরতে শুরু করেছে; ফলে শেষ $4\,\text{s}$-এ নিট সরণ বিপরীত দিকে $24\,\text{m}$।)*

> [!important] 08: দুইটি গাড়ি যথাক্রমে $10\,\text{m\,s}^{-1}$ এবং $5\,\text{m\,s}^{-1}$ বেগ নিয়ে প্রতিযোগিতায় অংশ নেয়। গাড়িদ্বয়ের ত্বরণ যথাক্রমে $2\,\text{m\,s}^{-2}$ এবং $3\,\text{m\,s}^{-2}$। গাড়ি দুইটি যদি একই সময়ে শেষ প্রান্তে পৌঁছায়, তবে কতক্ষণ ধরে গাড়িদ্বয় প্রতিযোগিতায় অংশ নিয়েছিল?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Start and finish lines
>   \draw[dashed, thick, gray] (1.2, 0.5) -- (1.2, 3.5);
>   \draw[dashed, thick, red] (8.0, 0.5) -- (8.0, 3.5);
>   \node[above, gray] at (1.2, 3.55) {$\mathrm{Start}$};
>   \node[above, red] at (8.0, 3.55) {$\mathrm{Finish}$};
>
>   % Car 1 track
>   \fill[blue!25] (1.2, 2.45) rectangle (2.2, 2.95);
>   \draw[thick, blue] (1.2, 2.45) rectangle (2.2, 2.95);
>   \draw[->, very thick, blue] (2.25, 2.7) -- (7.9, 2.7);
>   \node[above, blue] at (4.9, 2.75) {$u_1 = 10\,\mathrm{m\,s^{-1}},\ a_1 = 2\,\mathrm{m\,s^{-2}}$};
>
>   % Car 2 track
>   \fill[teal!25] (1.2, 1.15) rectangle (2.2, 1.65);
>   \draw[thick, teal] (1.2, 1.15) rectangle (2.2, 1.65);
>   \draw[->, very thick, teal] (2.25, 1.4) -- (7.9, 1.4);
>   \node[above, teal] at (4.9, 1.45) {$u_2 = 5\,\mathrm{m\,s^{-1}},\ a_2 = 3\,\mathrm{m\,s^{-2}}$};
>
>   % Common distance s
>   \draw[<->, thick] (1.2, 0.55) -- (8.0, 0.55);
>   \node[below] at (4.6, 0.5) {$s\ (\mathrm{in\ same\ time\ } t)$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > ১ম গাড়ির আদিবেগ, $u_1 = 10\,\text{m\,s}^{-1}$  
> > ১ম গাড়ির ত্বরণ, $a_1 = 2\,\text{m\,s}^{-2}$  
> > ২য় গাড়ির আদিবেগ, $u_2 = 5\,\text{m\,s}^{-1}$  
> > ২য় গাড়ির ত্বরণ, $a_2 = 3\,\text{m\,s}^{-2}$
> >
> > ধরি, গাড়িদ্বয় $t$ সময় ধরে প্রতিযোগিতায় অংশ নিয়ে একই দূরত্ব $s$ অতিক্রম করে।
> >
> > ১ম গাড়ির ক্ষেত্রে,
> >
> > $$
> > s = u_1 t + \frac{1}{2}a_1 t^2 \qquad \dots\enspace (i)
> > $$
> >
> > ২য় গাড়ির ক্ষেত্রে,
> >
> > $$
> > s = u_2 t + \frac{1}{2}a_2 t^2 \qquad \dots\enspace (ii)
> > $$
> >
> > সমীকরণ $(i)$ ও $(ii)$ হতে পাই,
> >
> > $$
> > u_1 t + \frac{1}{2}a_1 t^2 = u_2 t + \frac{1}{2}a_2 t^2
> > $$
> >
> > $$
> > \Rightarrow (u_1 - u_2)t = \frac{1}{2}t^2(a_2 - a_1)
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > (10 - 5)t = \frac{1}{2}t^2(3 - 2)
> > $$
> >
> > $$
> > \Rightarrow 5t = \frac{1}{2}t^2
> > $$
> >
> > $$
> > \Rightarrow t^2 = 10t
> > $$
> >
> > $$
> > \Rightarrow t^2 - 10t = 0
> > $$
> >
> > $$
> > \Rightarrow t(t - 10) = 0
> > $$
> >
> > সুতরাং, $t = 0$ অথবা $t = 10\,\text{s}$।
> >
> > যেহেতু $t = 0$ যাত্রার প্রারম্ভিক মুহূর্ত নির্দেশ করে (গ্রহণযোগ্য নয়), অতএব প্রতিযোগিতার মোট সময়,
> >
> > $$
> > t = \boxed{\enspace 10\,\text{s} \enspace}
> > $$

> [!important] 09: ঘণ্টায় $108\,\text{km}$ বেগে চলমান একটি গাড়ির চালক তার $100\,\text{m}$ সামনে একটি বালককে দেখতে পেলেন। সাথে সাথে ব্রেক প্রয়োগ করায় গাড়িটি বালকের $10\,\text{m}$ সামনে এসে থেমে গেল। গাড়িতে প্রযুক্ত মন্দন কত এবং গাড়িটি থামতে কত সময় লেগেছিল?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Road
>   \draw[very thick] (0.5, 1.4) -- (9.2, 1.4);
>
>   % Car at initial position
>   \fill[blue!25] (0.9, 1.55) rectangle (2.3, 2.2);
>   \draw[thick, blue] (0.9, 1.55) rectangle (2.3, 2.2);
>   \fill[black] (1.25, 1.52) circle (0.12);
>   \fill[black] (1.95, 1.52) circle (0.12);
>   \draw[->, very thick, blue] (2.35, 1.9) -- (3.35, 1.9);
>   \node[above, blue] at (1.8, 2.28) {$u = 30\,\mathrm{m\,s^{-1}}$};
>
>   % Car stops position
>   \draw[dashed, thick, teal] (7.2, 1.4) -- (7.2, 2.5);
>   \node[above, teal] at (7.2, 2.55) {$v = 0$};
>
>   % Boy at 100 m
>   \draw[thick, red] (8.5, 1.4) -- (8.5, 2.05);
>   \fill[red!30] (8.5, 2.2) circle (0.16);
>   \draw[thick, red] (8.5, 2.2) circle (0.16);
>   \node[above, red] at (8.5, 2.42) {$\mathrm{Boy}$};
>
>   % Distance annotations
>   \draw[<->, thick, teal] (2.3, 0.95) -- (7.2, 0.95);
>   \node[below, teal] at (4.75, 0.9) {$s = 90\,\mathrm{m}$};
>
>   \draw[<->, thick, red] (7.2, 0.95) -- (8.5, 0.95);
>   \node[below, red] at (7.85, 0.9) {$10\,\mathrm{m}$};
>
>   \draw[<->, thick] (2.3, 0.25) -- (8.5, 0.25);
>   \node[below] at (5.4, 0.2) {$100\,\mathrm{m}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > গাড়ির আদিবেগ, $u = 108\,\text{km\,h}^{-1} = \frac{108 \times 1000}{3600}\,\text{m\,s}^{-1} = 30\,\text{m\,s}^{-1}$  
> > শেষবেগ, $v = 0$  
> > অতিক্রান্ত দূরত্ব, $s = (100 - 10)\,\text{m} = 90\,\text{m}$
> >
> > ---
> >
> > $\Rightarrow$ **গাড়িতে প্রযুক্ত মন্দন ($a$) নির্ণয়:**
> >
> > আমরা জানি,
> >
> > $$
> > v^2 = u^2 - 2as
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > 0^2 = (30)^2 - 2 \times a \times 90
> > $$
> >
> > $$
> > \Rightarrow 180a = 900
> > $$
> >
> > $$
> > \Rightarrow a = \frac{900}{180}
> > $$
> >
> > $$
> > = \boxed{\enspace 5\,\text{m\,s}^{-2} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **গাড়িটি থামতে প্রয়োজনীয় সময় ($t$) নির্ণয়:**
> >
> > আমরা জানি,
> >
> > $$
> > v = u - at
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > 0 = 30 - 5t
> > $$
> >
> > $$
> > \Rightarrow 5t = 30
> > $$
> >
> > $$
> > \Rightarrow t = \frac{30}{5}
> > $$
> >
> > $$
> > = \boxed{\enspace 6\,\text{s} \enspace}
> > $$
## গাণিতিক সমস্যাবলি (চলমান)

> [!important] 10: একটি গুলি কোনো দেয়ালের মধ্যে $0.12\,\text{m}$ প্রবেশের পর এর বেগ অর্ধেক হ্রাস পায়। গুলিটি ঐ দেয়ালের মধ্যে আর কতদূর প্রবেশ করবে?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Wall block
>   \fill[gray!15] (2.0, 0.8) rectangle (8.2, 3.2);
>   \draw[very thick] (2.0, 0.8) rectangle (8.2, 3.2);
>
>   % Bullet trajectory inside wall
>   \draw[->, very thick, blue] (0.5, 2.0) -- (2.0, 2.0);
>   \draw[very thick, red] (2.0, 2.0) -- (5.8, 2.0);
>   \draw[very thick, teal] (5.8, 2.0) -- (7.2, 2.0);
>
>   % Key positions
>   \fill[blue] (2.0, 2.0) circle (0.1);
>   \fill[red] (5.8, 2.0) circle (0.1);
>   \fill[teal] (7.2, 2.0) circle (0.1);
>
>   % Velocity labels above
>   \node[above, blue] at (1.3, 2.15) {$u$};
>   \node[above, red] at (5.8, 2.15) {$\frac{u}{2}$};
>   \node[above, teal] at (7.3, 2.15) {$v = 0$};
>
>   % Distance annotations below
>   \draw[<->, thick, red] (2.0, 1.35) -- (5.8, 1.35);
>   \node[below, red] at (3.9, 1.3) {$s_1 = 0.12\,\mathrm{m}$};
>
>   \draw[<->, thick, teal] (5.8, 1.35) -- (7.2, 1.35);
>   \node[below, teal] at (6.5, 1.3) {$s_2 = ?$};
>
>   \node at (5.1, 3.55) {$\mathrm{Uniform\ Retardation} = a$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > ধরি, গুলির আদিবেগ $= u$, দেয়ালের মধ্যে সুষম মন্দন $= a$, প্রথম প্রবেশকৃত দূরত্ব $s_1 = 0.12\,\text{m}$ এবং পরবর্তী প্রবেশকৃত দূরত্ব $= s_2$।
> >
> > ---
> >
> > $\Rightarrow$ **১ম ক্ষেত্রে (বেগ $u$ হতে কমে $\frac{u}{2}$ হওয়া পর্যন্ত):**
> >
> > আমরা জানি,
> >
> > $$
> > v^2 = u^2 - 2as_1
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > \left(\frac{u}{2}\right)^2 = u^2 - 2as_1
> > $$
> >
> > $$
> > \Rightarrow 2as_1 = u^2 - \frac{u^2}{4}
> > $$
> >
> > $$
> > \Rightarrow 2as_1 = \frac{3u^2}{4}
> > $$
> >
> > $$
> > \Rightarrow a = \frac{3u^2}{4 \times 2s_1}
> > $$
> >
> > $$
> > \Rightarrow a = \frac{3u^2}{8s_1} \qquad \dots\enspace (i)
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **২য় ক্ষেত্রে (বেগ $\frac{u}{2}$ হতে কমে $0$ হওয়া পর্যন্ত):**
> >
> > আমরা জানি,
> >
> > $$
> > v^2 = u'^2 - 2as_2
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > 0^2 = \left(\frac{u}{2}\right)^2 - 2as_2
> > $$
> >
> > $$
> > \Rightarrow 2as_2 = \frac{u^2}{4}
> > $$
> >
> > $$
> > \Rightarrow s_2 = \frac{u^2}{8a}
> > $$
> >
> > সমীকরণ $(i)$ হতে $a$-এর মান বসিয়ে পাই,
> >
> > $$
> > s_2 = \frac{u^2}{8 \times \frac{3u^2}{8s_1}}
> > $$
> >
> > $$
> > \Rightarrow s_2 = \frac{s_1}{3}
> > $$
> >
> > $$
> > \Rightarrow s_2 = \frac{0.12}{3}
> > $$
> >
> > $$
> > = \boxed{\enspace 0.04\,\text{m} \enspace}
> > $$

> [!note] MCQ শর্টকাট (গুলির দেয়াল/তক্তা ভেদের মূল সূত্র)
> কোনো গুলি দেয়াল বা তক্তার মধ্যে $s_1$ দূরত্ব প্রবেশের পর এর বেগ কমে আদিবেগের $\frac{1}{n}$ অংশ **অবশিষ্ট** থাকলে, গুলিটি থামার পূর্বে আরও যে দূরত্ব ($s_2$) প্রবেশ করবে:
>
> $$\boxed{\enspace s_2 = \frac{s_1}{n^2 - 1} \enspace}$$
>
> - এখানে $\frac{1}{n} = \text{বেগের অবশিষ্টাংশ}$।
> - বেগ **অর্ধেক** হলে ($\frac{1}{n} = \frac{1}{2} \Rightarrow n = 2$): $s_2 = \frac{s_1}{2^2 - 1} = \frac{s_1}{3}$।
> - বেগ $\frac{3}{4}$ অংশ হ্রাস পেলে অর্থাৎ $\frac{1}{4}$ অংশ অবশিষ্ট থাকলে ($n = 4$): $s_2 = \frac{s_1}{4^2 - 1} = \frac{s_1}{15}$।

> [!important] 11: একটি বিমানবন্দরের রানওয়ের দৈর্ঘ্য $100\,\text{m}$। রানওয়ে থেকে একটি বিমান উড়তে হলে $216\,\text{km\,h}^{-1}$ বেগ প্রাপ্ত হতে হয়। $15\,\text{m\,s}^{-2}$ ত্বরণে ত্বরান্বিত কোনো বিমান উক্ত রানওয়ে থেকে উড়তে সক্ষম হবে কি? উড়তে হলে রানওয়ের দৈর্ঘ্য ন্যূনতম কত হতে হবে?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > রানওয়ের দৈর্ঘ্য, $L = 100\,\text{m}$  
> > বিমানের আদিবেগ, $u = 0\,\text{m\,s}^{-1}$  
> > বিমানের ত্বরণ, $a = 15\,\text{m\,s}^{-2}$  
> > উড্ডয়নের জন্য প্রয়োজনীয় শেষবেগ, $v = 216\,\text{km\,h}^{-1} = \frac{216 \times 1000}{3600}\,\text{m\,s}^{-1} = 60\,\text{m\,s}^{-1}$
> >
> > ধরি, $60\,\text{m\,s}^{-1}$ বেগ অর্জন করতে বিমানটির প্রয়োজনীয় দূরত্ব $= s$।
> >
> > আমরা জানি,
> >
> > $$
> > v^2 = u^2 + 2as
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > (60)^2 = 0^2 + 2 \times 15 \times s
> > $$
> >
> > $$
> > \Rightarrow 3600 = 30s
> > $$
> >
> > $$
> > \Rightarrow s = \frac{3600}{30}
> > $$
> >
> > $$
> > \Rightarrow s = 120\,\text{m}
> > $$
> >
> > যেহেতু প্রয়োজনীয় দূরত্ব $120\,\text{m} > 100\,\text{m}$ (রানওয়ের দৈর্ঘ্য), তাই **বিমানটি উক্ত রানওয়ে থেকে উড়তে সক্ষম হবে না।**
> >
> > এবং বিমানটি উড়তে হলে রানওয়ের ন্যূনতম দৈর্ঘ্য হতে হবে $\boxed{\enspace 120\,\text{m} \enspace}$।

---

## অনুশীলনী ও অতিরিক্ত গাণিতিক সমস্যাবলি (HW)

> [!important] 12: একটি গাড়ি স্থিরাবস্থা থেকে প্রথম $2\,\text{min}$ সমত্বরণে চলে $10\,\text{m\,s}^{-1}$ বেগ অর্জন করে। অতঃপর পরবর্তী $6\,\text{min}$ ($2\,\text{min}$ হতে $8\,\text{min}$ পর্যন্ত) $10\,\text{m\,s}^{-1}$ সমবেগে চলে এবং শেষ $2\,\text{min}$ ($8\,\text{min}$ হতে $10\,\text{min}$ পর্যন্ত) পুনরায় সমত্বরণে চলে $20\,\text{m\,s}^{-1}$ বেগ প্রাপ্ত হয়।  
> (ক) প্রথম $4\,\text{min}$-এ গাড়িটির গড়বেগ নির্ণয় কর।  
> (খ) গাড়িটি $10\,\text{min}$-এ মোট $6\,\text{km}$ ($6000\,\text{m}$) দূরত্ব অতিক্রম করে — গাণিতিকভাবে যাচাই কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Shaded areas s1, s2, s3
>   \fill[blue!15] (1.0, 0.8) -- (2.4, 2.3) -- (2.4, 0.8) -- cycle;
>   \fill[teal!15] (2.4, 0.8) rectangle (6.6, 2.3);
>   \fill[orange!15] (6.6, 0.8) -- (6.6, 2.3) -- (8.0, 3.8) -- (8.0, 0.8) -- cycle;
>
>   % Axes
>   \draw[->, thick] (1.0, 0.8) -- (9.0, 0.8) node[right] {$t\,(\mathrm{min})$};
>   \draw[->, thick] (1.0, 0.8) -- (1.0, 4.4) node[above] {$v\,(\mathrm{m\,s^{-1}})$};
>
>   % Velocity curve
>   \draw[very thick, blue] (1.0, 0.8) -- (2.4, 2.3) -- (6.6, 2.3) -- (8.0, 3.8);
>
>   % Guide lines
>   \draw[dashed, gray] (2.4, 2.3) -- (2.4, 0.8);
>   \draw[dashed, gray] (6.6, 2.3) -- (6.6, 0.8);
>   \draw[dashed, gray] (8.0, 3.8) -- (8.0, 0.8);
>   \draw[dashed, gray] (1.0, 2.3) -- (2.4, 2.3);
>   \draw[dashed, gray] (6.6, 2.3) -- (8.0, 2.3);
>   \draw[dashed, gray] (1.0, 3.8) -- (8.0, 3.8);
>
>   % Axis ticks & labels
>   \node[below] at (1.0, 0.72) {$0$};
>   \node[below] at (2.4, 0.72) {$2$};
>   \node[below] at (6.6, 0.72) {$8$};
>   \node[below] at (8.0, 0.72) {$10$};
>   \node[left] at (0.95, 2.3) {$10$};
>   \node[left] at (0.95, 3.8) {$20$};
>
>   % Region labels
>   \node[blue] at (1.95, 1.3) {$s_1$};
>   \node[teal] at (4.5, 1.55) {$s_2$};
>   \node[orange] at (7.3, 1.55) {$s_3$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > $\Rightarrow$ **(ক) প্রথম $4\,\text{min}$-এ গড়বেগ নির্ণয়:**
> >
> > প্রথম $2\,\text{min}$-এ:  
> > সময়, $t_1 = 2\,\text{min} = 2 \times 60\,\text{s} = 120\,\text{s}$  
> > আদিবেগ, $u = 0\,\text{m\,s}^{-1}$  
> > শেষবেগ, $v = 10\,\text{m\,s}^{-1}$
> >
> > সুতরাং প্রথম $2\,\text{min}$-এ অতিক্রান্ত দূরত্ব,
> >
> > $$
> > s_1 = \left(\frac{u + v}{2}\right)t_1
> > $$
> >
> > $$
> > = \left(\frac{0 + 10}{2}\right) \times 120
> > $$
> >
> > $$
> > = 5 \times 120 = 600\,\text{m}
> > $$
> >
> > পরবর্তী $2\,\text{min}$-এ ($2\,\text{min}$ হতে $4\,\text{min}$ পর্যন্ত):  
> > সময়, $t_2 = 2\,\text{min} = 120\,\text{s}$  
> > সমবেগ, $v = 10\,\text{m\,s}^{-1}$
> >
> > সুতরাং ২য় $2\,\text{min}$-এ অতিক্রান্ত দূরত্ব,
> >
> > $$
> > s_2' = v t_2
> > $$
> >
> > $$
> > = 10 \times 120 = 1200\,\text{m}
> > $$
> >
> > অতএব, প্রথম $4\,\text{min}$-এ গড়বেগ,
> >
> > $$
> > \overline{v} = \frac{s_1 + s_2'}{t_1 + t_2}
> > $$
> >
> > $$
> > = \frac{600 + 1200}{120 + 120}
> > $$
> >
> > $$
> > = \frac{1800}{240}
> > $$
> >
> > $$
> > = \boxed{\enspace 7.5\,\text{m\,s}^{-1} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(খ) $10\,\text{min}$-এ মোট অতিক্রান্ত দূরত্ব যাচাই:**
> >
> > **পদ্ধতি ১ (প্রতিটি অংশের গতির সূত্র ব্যবহার করে):**
> >
> > $0\,\text{min}$ থেকে $2\,\text{min}$ সময়ে অতিক্রান্ত দূরত্ব,
> >
> > $$
> > s_1 = \left(\frac{0 + 10}{2}\right) \times (2 \times 60) = 600\,\text{m}
> > $$
> >
> > $2\,\text{min}$ থেকে $8\,\text{min}$ সময়ে ($6\,\text{min} = 360\,\text{s}$) অতিক্রান্ত দূরত্ব,
> >
> > $$
> > s_2 = v t_2 = 10 \times (8 - 2) \times 60 = 3600\,\text{m}
> > $$
> >
> > $8\,\text{min}$ থেকে $10\,\text{min}$ সময়ে ($2\,\text{min} = 120\,\text{s}$) অতিক্রান্ত দূরত্ব,
> >
> > $$
> > s_3 = \left(\frac{10 + 20}{2}\right) \times (2 \times 60) = 15 \times 120 = 1800\,\text{m}
> > $$
> >
> > মোট অতিক্রান্ত দূরত্ব,
> >
> > $$
> > s = s_1 + s_2 + s_3
> > $$
> >
> > $$
> > = 600 + 3600 + 1800
> > $$
> >
> > $$
> > = \boxed{\enspace 6000\,\text{m} = 6\,\text{km} \enspace}
> > $$
> >
> > **পদ্ধতি ২ (গ্রাফের ক্ষেত্রফল ব্যবহার করে):**
> >
> > $$
> > s = \left\{\frac{1}{2} \times (2 \times 60) \times 10\right\} + \left\{10 \times (6 \times 60)\right\} + \left\{(2 \times 60 \times 10) + \frac{1}{2} \times (2 \times 60) \times 10\right\}
> > $$
> >
> > $$
> > = 600 + 3600 + (1200 + 600)
> > $$
> >
> > $$
> > = 6000\,\text{m}
> > $$
> >
> > সুতরাং, **উক্তিটি যথার্থ।**

> [!important] 13: নিচের বেগ-সময় ($v$-$t$) লেখচিত্র হতে বস্তুটির মোট অতিক্রান্ত দূরত্ব নির্ণয় কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Shaded regions s1, s2, s3, s4
>   \fill[blue!15] (1.0, 0.8) -- (3.1, 3.05) -- (3.1, 0.8) -- cycle;
>   \fill[teal!15] (3.1, 0.8) rectangle (4.5, 3.05);
>   \fill[orange!15] (4.5, 0.8) -- (4.5, 3.05) -- (5.9, 3.8) -- (5.9, 0.8) -- cycle;
>   \fill[red!15] (5.9, 0.8) -- (5.9, 3.8) -- (8.0, 0.8) -- cycle;
>
>   % Axes
>   \draw[->, thick] (1.0, 0.8) -- (9.0, 0.8) node[right] {$t\,(\mathrm{s})$};
>   \draw[->, thick] (1.0, 0.8) -- (1.0, 4.4) node[above] {$v\,(\mathrm{m\,s^{-1}})$};
>
>   % Velocity path
>   \draw[very thick, blue] (1.0, 0.8) -- (3.1, 3.05) -- (4.5, 3.05) -- (5.9, 3.8) -- (8.0, 0.8);
>
>   % Dashed guides
>   \draw[dashed, gray] (3.1, 3.05) -- (3.1, 0.8);
>   \draw[dashed, gray] (4.5, 3.05) -- (4.5, 0.8);
>   \draw[dashed, gray] (5.9, 3.8) -- (5.9, 0.8);
>   \draw[dashed, gray] (1.0, 3.05) -- (5.9, 3.05);
>   \draw[dashed, gray] (1.0, 3.8) -- (5.9, 3.8);
>
>   % Ticks
>   \node[below] at (1.0, 0.72) {$0$};
>   \node[below] at (3.1, 0.72) {$3$};
>   \node[below] at (4.5, 0.72) {$5$};
>   \node[below] at (5.9, 0.72) {$7$};
>   \node[below] at (8.0, 0.72) {$10$};
>
>   \node[left] at (0.95, 3.05) {$30$};
>   \node[left] at (0.95, 3.8) {$40$};
>
>   % Region labels
>   \node[blue] at (2.4, 1.55) {$s_1$};
>   \node[teal] at (3.8, 1.9) {$s_2$};
>   \node[orange] at (5.2, 1.9) {$s_3$};
>   \node[red] at (6.65, 1.7) {$s_4$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > $v$-$t$ লেখচিত্রের নিচের মোট ক্ষেত্রফলই বস্তুটির মোট অতিক্রান্ত দূরত্ব নির্দেশ করে।
> >
> > এখানে,
> >
> > $$
> > s = s_1 + s_2 + s_3 + s_4
> > $$
> >
> > $$
> > = \left(\frac{1}{2} \times 3 \times 30\right) + \left\{(5 - 3) \times 30\right\} + \left\{(2 \times 30) + \frac{1}{2} \times 2 \times (40 - 30)\right\} + \left(\frac{1}{2} \times 3 \times 40\right)
> > $$
> >
> > $$
> > = 45 + 60 + (60 + 10) + 60
> > $$
> >
> > $$
> > = 45 + 60 + 70 + 60
> > $$
> >
> > $$
> > = \boxed{\enspace 235\,\text{m} \enspace}
> > $$

> [!important] 14: প্রদত্ত বেগ-সময় ($v$-$t$) লেখচিত্র হতে:  
> (ক) $OA$ অংশে বস্তুটির ত্বরণ নির্ণয় কর।  
> (খ) $OA$ এবং $AB$ অংশে অতিক্রান্ত দূরত্ব সমান কিনা তা গাণিতিকভাবে যাচাই কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Shaded regions
>   \fill[blue!15] (1.2, 0.8) -- (3.8, 3.2) -- (3.8, 0.8) -- cycle;
>   \fill[teal!15] (3.8, 0.8) rectangle (6.4, 3.2);
>
>   % Axes
>   \draw[->, thick] (1.2, 0.8) -- (7.6, 0.8) node[right] {$t\,(\mathrm{s})$};
>   \draw[->, thick] (1.2, 0.8) -- (1.2, 4.0) node[above] {$v\,(\mathrm{m\,s^{-1}})$};
>
>   % Velocity lines
>   \draw[very thick, blue] (1.2, 0.8) -- (3.8, 3.2) -- (6.4, 3.2);
>   \draw[dashed, gray] (3.8, 3.2) -- (3.8, 0.8);
>   \draw[dashed, gray] (6.4, 3.2) -- (6.4, 0.8);
>   \draw[dashed, gray] (1.2, 3.2) -- (3.8, 3.2);
>
>   % Labels
>   \node[below left] at (1.2, 0.78) {$O\ (0)$};
>   \node[above] at (3.8, 3.28) {$A$};
>   \node[above] at (6.4, 3.28) {$B$};
>   \node[below] at (3.8, 0.72) {$2$};
>   \node[below] at (6.4, 0.72) {$4$};
>   \node[left] at (1.15, 3.2) {$3$};
>
>   \node[blue] at (2.95, 1.5) {$s_1$};
>   \node[teal] at (5.1, 2.0) {$s_2$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > $\Rightarrow$ **(ক) $OA$ অংশে ত্বরণ নির্ণয়:**
> >
> > চিত্রানুসারে $OA$ অংশে,  
> > সময়, $t_1 = 2\,\text{s}$  
> > আদিবেগ, $u = 0\,\text{m\,s}^{-1}$  
> > শেষবেগ, $v = 3\,\text{m\,s}^{-1}$
> >
> > সুতরাং ত্বরণ,
> >
> > $$
> > a = \frac{v - u}{t_1}
> > $$
> >
> > $$
> > = \frac{3 - 0}{2}
> > $$
> >
> > $$
> > = \boxed{\enspace 1.5\,\text{m\,s}^{-2} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(খ) $OA$ ও $AB$ অংশে অতিক্রান্ত দূরত্বের তুলনা:**
> >
> > $OA$ অংশে ($a = 1.5\,\text{m\,s}^{-2}$, 'ক' হতে প্রাপ্ত), অতিক্রান্ত দূরত্ব,
> >
> > $$
> > s_1 = ut_1 + \frac{1}{2}at_1^2
> > $$
> >
> > $$
> > = 0 \times 2 + \frac{1}{2} \times 1.5 \times 2^2
> > $$
> >
> > $$
> > = 3\,\text{m}
> > $$
> >
> > আবার, $AB$ অংশে বস্তুটি $v = 3\,\text{m\,s}^{-1}$ সমবেগে চলে। এখানে সময় ব্যবধান $t_2 = (4 - 2)\,\text{s} = 2\,\text{s}$।
> >
> > সুতরাং $AB$ অংশে অতিক্রান্ত দূরত্ব,
> >
> > $$
> > s_2 = vt_2
> > $$
> >
> > $$
> > = 3 \times (4 - 2)
> > $$
> >
> > $$
> > = 6\,\text{m}
> > $$
> >
> > যেহেতু $s_1 \neq s_2$ ($3\,\text{m} \neq 6\,\text{m}$), অতএব **$OA$ ও $AB$ অংশে অতিক্রান্ত দূরত্ব এক নয়।**

> [!important] 15: একটি গুলি কোনো দেয়ালের মধ্যে $0.06\,\text{m}$ প্রবেশের পর এর বেগ $\frac{3}{4}$ অংশ হ্রাস পায় (অর্থাৎ আদিবেগের $\frac{1}{4}$ অংশ অবশিষ্ট থাকে)। গুলিটি ঐ দেয়ালের মধ্যে আর কতদূর প্রবেশ করবে?
>
> > [!tip]- Solution
> >
> > ধরি, গুলির আদিবেগ $= u$, দেয়ালের সুষম মন্দন $= a$, ১ম প্রবেশকৃত দূরত্ব $s_1 = 0.06\,\text{m}$ এবং পরবর্তী প্রবেশকৃত দূরত্ব $= s_2$।
> >
> > ---
> >
> > $\Rightarrow$ **১ম ক্ষেত্রে (বেগ $u$ হতে $\frac{u}{4}$ হওয়া পর্যন্ত):**
> >
> > $$
> > v^2 = u^2 - 2as_1
> > $$
> >
> > $$
> > \Rightarrow \left(\frac{u}{4}\right)^2 = u^2 - 2as_1
> > $$
> >
> > $$
> > \Rightarrow 2as_1 = u^2 - \frac{u^2}{16}
> > $$
> >
> > $$
> > \Rightarrow 2as_1 = \frac{15u^2}{16}
> > $$
> >
> > $$
> > \Rightarrow a = \frac{15u^2}{32s_1} \qquad \dots\enspace (i)
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **২য় ক্ষেত্রে (বেগ $\frac{u}{4}$ হতে $0$ হওয়া পর্যন্ত):**
> >
> > $$
> > 0^2 = \left(\frac{u}{4}\right)^2 - 2as_2
> > $$
> >
> > $$
> > \Rightarrow 2as_2 = \frac{u^2}{16}
> > $$
> >
> > $$
> > \Rightarrow s_2 = \frac{u^2}{32a}
> > $$
> >
> > সমীকরণ $(i)$ হতে $a$-এর মান বসিয়ে পাই,
> >
> > $$
> > s_2 = \frac{u^2}{32 \times \frac{15u^2}{32s_1}}
> > $$
> >
> > $$
> > \Rightarrow s_2 = \frac{u^2 s_1}{15u^2}
> > $$
> >
> > $$
> > \Rightarrow s_2 = \frac{s_1}{15}
> > $$
> >
> > $$
> > = \frac{0.06}{15}
> > $$
> >
> > $$
> > = \boxed{\enspace 0.004\,\text{m} \enspace}
> > $$

> [!important] 16: একজন বোলার স্থিরাবস্থা থেকে $1.2\,\text{m\,s}^{-2}$ সমত্বরণে দৌড়ে $20\,\text{km\,h}^{-1}$ বেগ অর্জন করে বল ডেলিভারি করতে চায়। তার নির্ধারিত রানআপের দূরত্ব $10\,\text{m}$ হলে সে কি বৈধভাবে বল করতে পারবে?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > আদিবেগ, $u = 0\,\text{m\,s}^{-1}$  
> > ত্বরণ, $a = 1.2\,\text{m\,s}^{-2}$  
> > শেষবেগ, $v = 20\,\text{km\,h}^{-1} = \frac{20 \times 1000}{3600}\,\text{m\,s}^{-1} = 5.556\,\text{m\,s}^{-1}$  
> > রানআপের নির্ধারিত দূরত্ব $= 10\,\text{m}$
> >
> > ধরি, $5.556\,\text{m\,s}^{-1}$ বেগ অর্জন করতে বোলারের প্রয়োজনীয় রানআপের দূরত্ব $= s$।
> >
> > আমরা জানি,
> >
> > $$
> > v^2 = u^2 + 2as
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > (5.556)^2 = 0 + 2 \times 1.2 \times s
> > $$
> >
> > $$
> > \Rightarrow 30.86 = 2.4s
> > $$
> >
> > $$
> > \Rightarrow s = \frac{30.86}{2.4}
> > $$
> >
> > $$
> > \Rightarrow s \approx 12.86\,\text{m}
> > $$
> >
> > যেহেতু নির্ধারিত রানআপের দূরত্ব $10\,\text{m}$, কিন্তু কাঙ্ক্ষিত বেগে বল করার জন্য বোলারকে $12.86\,\text{m}$ দৌড়ে আসতে হবে (যা $10\,\text{m}$ অতিক্রম করে ফেলবে), তাই **বোলারটি একটিও বৈধ বল করতে পারবে না; সবগুলো বলই নো-বল হবে।**

> [!important] 17: একটি বাঘ তার থেকে $8\,\text{m}$ সামনে থাকা একটি হরিণকে ধরার জন্য স্থিরাবস্থা থেকে $1\,\text{m\,s}^{-2}$ সমত্বরণে দৌড়াতে শুরু করল। একই মুহূর্তে হরিণটি $3\,\text{m\,s}^{-1}$ সমবেগে দৌড়াতে শুরু করলে কত সময় পর বাঘটি হরিণটিকে ধরতে পারবে?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Ground track
>   \draw[very thick] (0.6, 1.4) -- (9.2, 1.4);
>
>   % Tiger initial position
>   \fill[orange!30] (1.0, 1.55) rectangle (2.1, 2.2);
>   \draw[thick, orange] (1.0, 1.55) rectangle (2.1, 2.2);
>   \node at (1.55, 1.88) {$\mathrm{Tiger}$};
>   \node[above, orange] at (1.55, 2.28) {$u = 0,\ a = 1\,\mathrm{m\,s^{-2}}$};
>
>   % Deer initial position
>   \fill[teal!25] (3.8, 1.55) rectangle (4.9, 2.2);
>   \draw[thick, teal] (3.8, 1.55) rectangle (4.9, 2.2);
>   \node at (4.35, 1.88) {$\mathrm{Deer}$};
>   \node[above, teal] at (4.35, 2.28) {$v = 3\,\mathrm{m\,s^{-1}}$};
>
>   % Catching point
>   \draw[dashed, thick, red] (8.5, 1.4) -- (8.5, 2.6);
>   \node[above, red] at (8.5, 2.65) {$\mathrm{Catch\ Point}$};
>
>   % Distances
>   \draw[<->, thick, blue] (1.55, 0.9) -- (4.35, 0.9);
>   \node[below, blue] at (2.95, 0.85) {$8\,\mathrm{m}$};
>
>   \draw[<->, thick, teal] (4.35, 0.9) -- (8.5, 0.9);
>   \node[below, teal] at (6.42, 0.85) {$s = 3t$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > ধরি, $t$ সময় পর হরিণটি $s$ দূরত্ব অতিক্রম করার মুহূর্তে বাঘটি তাকে ধরতে পারে।
> >
> > হরিণের ক্ষেত্রে (সমবেগ $v = 3\,\text{m\,s}^{-1}$),
> >
> > $$
> > s = vt
> > $$
> >
> > $$
> > \Rightarrow s = 3t \qquad \dots\enspace (i)
> > $$
> >
> > বাঘের ক্ষেত্রে (আদিবেগ $u = 0$, ত্বরণ $a = 1\,\text{m\,s}^{-2}$, মোট অতিক্রান্ত দূরত্ব $= 8 + s$),
> >
> > $$
> > 8 + s = ut + \frac{1}{2}at^2
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > 8 + 3t = 0 + \frac{1}{2} \times 1 \times t^2
> > $$
> >
> > $$
> > \Rightarrow 0.5t^2 - 3t - 8 = 0
> > $$
> >
> > উভয় পক্ষকে $2$ দ্বারা গুণ করে পাই,
> >
> > $$
> > t^2 - 6t - 16 = 0
> > $$
> >
> > $$
> > \Rightarrow t^2 - 8t + 2t - 16 = 0
> > $$
> >
> > $$
> > \Rightarrow t(t - 8) + 2(t - 8) = 0
> > $$
> >
> > $$
> > \Rightarrow (t - 8)(t + 2) = 0
> > $$
> >
> > সুতরাং, $t = 8\,\text{s}$ অথবা $t = -2\,\text{s}$।
> >
> > যেহেতু সময় ঋণাত্মক হতে পারে না ($t \neq -2\,\text{s}$), অতএব বাঘটি হরিণটিকে ধরবে,
> >
> > $$
> > t = \boxed{\enspace 8\,\text{s} \enspace}
> > $$

> [!important] 18: একটি গুলি $50\,\text{m\,s}^{-1}$ বেগে একটি তক্তায় আঘাত করে $0.25\,\text{m}$ প্রবেশের পর থেমে যায়। গুলিটি $0.09\,\text{m}$ প্রবেশের পর এর বেগ কত ছিল?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > গুলির আদিবেগ, $u = 50\,\text{m\,s}^{-1}$  
> > থামার পূর্বে প্রবেশকৃত দূরত্ব, $s_1 = 0.25\,\text{m}$  
> > শেষবেগ, $v_1 = 0$
> >
> > ---
> >
> > $\Rightarrow$ **১ম ক্ষেত্রে (তক্তার সুষম মন্দন $a$ নির্ণয়):**
> >
> > $$
> > v_1^2 = u^2 - 2as_1
> > $$
> >
> > $$
> > \Rightarrow 0^2 = (50)^2 - 2 \times a \times 0.25
> > $$
> >
> > $$
> > \Rightarrow 0.5a = 2500
> > $$
> >
> > $$
> > \Rightarrow a = \frac{2500}{0.5}
> > $$
> >
> > $$
> > \Rightarrow a = 5000\,\text{m\,s}^{-2}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **২য় ক্ষেত্রে ($s_2 = 0.09\,\text{m}$ প্রবেশের পর বেগ $v$ নির্ণয়):**
> >
> > $$
> > v^2 = u^2 - 2as_2
> > $$
> >
> > $$
> > \Rightarrow v^2 = (50)^2 - 2 \times 5000 \times 0.09
> > $$
> >
> > $$
> > \Rightarrow v^2 = 2500 - 900
> > $$
> >
> > $$
> > \Rightarrow v^2 = 1600
> > $$
> >
> > $$
> > \Rightarrow v = \sqrt{1600}
> > $$
> >
> > $$
> > = \boxed{\enspace 40\,\text{m\,s}^{-1} \enspace}
> > $$

> [!important] 19: $400\,\text{m}$ দৈর্ঘ্যের দুটি ট্রেন পরস্পর সমান্তরাল লাইনে একই দিকে $36\,\text{km\,h}^{-1}$ সমবেগে গতিশীল। পেছনের ট্রেনটির চালক সামনের ট্রেনটিকে অতিক্রম করার জন্য $1\,\text{m\,s}^{-2}$ ত্বরণ প্রয়োগ করল। যদি $50\,\text{s}$ পর পেছনের ট্রেনটি সামনের ট্রেনটিকে সম্পূর্ণ অতিক্রম করে, তবে শুরুতে ট্রেন দুটির মধ্যবর্তী দূরত্ব কত ছিল?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Tracks
>   \draw[thick, gray] (0.4, 2.2) -- (9.2, 2.2);
>   \draw[thick, gray] (0.4, 1.2) -- (9.2, 1.2);
>
>   % Rear train (bottom track)
>   \fill[blue!25] (0.8, 1.25) rectangle (3.2, 1.75);
>   \draw[thick, blue] (0.8, 1.25) rectangle (3.2, 1.75);
>   \node at (2.0, 1.5) {$400\,\mathrm{m}$};
>   \draw[->, very thick, blue] (3.25, 1.5) -- (4.2, 1.5);
>   \node[below, blue] at (2.0, 1.15) {$u = 10\,\mathrm{m\,s^{-1}},\ a = 1\,\mathrm{m\,s^{-2}}$};
>
>   % Front train (top track)
>   \fill[teal!25] (6.2, 2.25) rectangle (8.6, 2.75);
>   \draw[thick, teal] (6.2, 2.25) rectangle (8.6, 2.75);
>   \node at (7.4, 2.5) {$400\,\mathrm{m}$};
>   \draw[->, very thick, teal] (8.65, 2.5) -- (9.4, 2.5);
>   \node[above, teal] at (7.4, 2.8) {$u = 10\,\mathrm{m\,s^{-1}}$};
>
>   % Gap between trains
>   \draw[dashed, gray] (3.2, 1.75) -- (3.2, 3.1);
>   \draw[dashed, gray] (6.2, 2.75) -- (6.2, 3.1);
>   \draw[<->, thick, red] (3.2, 3.0) -- (6.2, 3.0);
>   \node[above, red] at (4.7, 3.05) {$d = ?$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > প্রতিটি ট্রেনের দৈর্ঘ্য, $L = 400\,\text{m}$  
> > উভয় ট্রেনের আদিবেগ $= 36\,\text{km\,h}^{-1} = 10\,\text{m\,s}^{-1}$  
> > পেছনের ট্রেনের ত্বরণ, $a = 1\,\text{m\,s}^{-2}$  
> > অতিক্রম করতে সময়, $t = 50\,\text{s}$
> >
> > যেহেতু দুটি ট্রেন পরস্পর সমান্তরালে একই দিকে একই বেগে গতিশীল, তাই একটির সাপেক্ষে অপরটির আদি আপেক্ষিক বেগ,
> >
> > $$
> > u_{\text{rel}} = 36 - 36 = 0\,\text{m\,s}^{-1}
> > $$
> >
> > $50\,\text{s}$ সময়ে পেছনের ট্রেনটির আপেক্ষিক অতিক্রান্ত মোট দূরত্ব,
> >
> > $$
> > s_{\text{rel}} = u_{\text{rel}}t + \frac{1}{2}at^2
> > $$
> >
> > $$
> > = 0 + \frac{1}{2} \times 1 \times (50)^2
> > $$
> >
> > $$
> > = \frac{2500}{2}
> > $$
> >
> > $$
> > = 1250\,\text{m}
> > $$
> >
> > যেহেতু সম্পূর্ণ অতিক্রম করার জন্য পেছনের ট্রেনটিকে মধ্যবর্তী দূরত্ব ছাড়াও উভয় ট্রেনের নিজ নিজ দৈর্ঘ্য ($400 + 400 = 800\,\text{m}$) অতিক্রম করতে হয়েছে, তাই শুরুতে ট্রেন দুটির মধ্যবর্তী প্রকৃত দূরত্ব,
> >
> > $$
> > d = 1250 - (400 \times 2)
> > $$
> >
> > $$
> > = 1250 - 800
> > $$
> >
> > $$
> > = \boxed{\enspace 450\,\text{m} \enspace}
> > $$

> [!important] 20: একটি নির্দিষ্ট আদিবেগবিশিষ্ট গুলি $5\,\text{cm}$ পুরুত্বের পাশাপাশি রাখা দুটি তক্তা ভেদ করে থেমে যায়। আবার ঐ একই বেগে গুলিটি একটি দেয়ালের মধ্যে $0.2\,\text{m}$ প্রবেশ করে থেমে যায়। যদি দেয়ালের সামনে ঐরূপ একটি তক্তা রাখা হয়, তবে গুলিটি দেয়ালের মধ্যে কতদূর প্রবেশ করবে?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Plank of thickness 0.05 m
>   \fill[orange!25] (2.2, 0.8) rectangle (3.3, 3.2);
>   \draw[thick, orange] (2.2, 0.8) rectangle (3.3, 3.2);
>   \node[above, orange] at (2.75, 3.25) {$\mathrm{Plank}$};
>
>   % Wall attached right behind plank
>   \fill[gray!20] (3.3, 0.8) rectangle (8.2, 3.2);
>   \draw[very thick] (3.3, 0.8) rectangle (8.2, 3.2);
>   \node[above] at (5.75, 3.25) {$\mathrm{Wall}$};
>
>   % Bullet path
>   \draw[->, very thick, blue] (0.5, 2.0) -- (2.2, 2.0);
>   \draw[very thick, red] (2.2, 2.0) -- (3.3, 2.0);
>   \draw[very thick, teal] (3.3, 2.0) -- (6.2, 2.0);
>
>   \fill[blue] (2.2, 2.0) circle (0.09);
>   \fill[red] (3.3, 2.0) circle (0.09);
>   \fill[teal] (6.2, 2.0) circle (0.09);
>
>   \node[above, blue] at (1.3, 2.12) {$u$};
>   \node[above, red] at (3.65, 2.12) {$v$};
>   \node[above, teal] at (6.45, 2.12) {$v_f = 0$};
>
>   % Thickness labels
>   \draw[<->, thick, orange] (2.2, 0.4) -- (3.3, 0.4);
>   \node[below, orange] at (2.75, 0.35) {$0.05\,\mathrm{m}$};
>
>   \draw[<->, thick, teal] (3.3, 0.4) -- (6.2, 0.4);
>   \node[below, teal] at (4.75, 0.35) {$s = ?$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > ধরি, গুলির আদিবেগ $= u$, তক্তার মধ্যে মন্দন $= a_1$ এবং দেয়ালের মধ্যে মন্দন $= a_2$।
> >
> > ---
> >
> > $\Rightarrow$ **তক্তার জন্য (দুটি তক্তার মোট পুরুত্ব $s_1 = (5 + 5)\,\text{cm} = 10 \times 10^{-2}\,\text{m} = 0.1\,\text{m}$):**
> >
> > $$
> > v^2 = u^2 - 2a_1 s_1
> > $$
> >
> > $$
> > \Rightarrow 0^2 = u^2 - 2 \times a_1 \times 0.1
> > $$
> >
> > $$
> > \Rightarrow 0.2a_1 = u^2
> > $$
> >
> > $$
> > \Rightarrow a_1 = \frac{u^2}{0.2}\,\text{m\,s}^{-2} \qquad \dots\enspace (i)
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **দেয়ালের জন্য (প্রবেশকৃত দূরত্ব $s_2 = 0.2\,\text{m}$):**
> >
> > $$
> > v^2 = u^2 - 2a_2 s_2
> > $$
> >
> > $$
> > \Rightarrow 0^2 = u^2 - 2 \times a_2 \times 0.2
> > $$
> >
> > $$
> > \Rightarrow 0.4a_2 = u^2
> > $$
> >
> > $$
> > \Rightarrow a_2 = \frac{u^2}{0.4}\,\text{m\,s}^{-2} \qquad \dots\enspace (ii)
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **দেয়ালের সামনে একটি তক্তা ($0.05\,\text{m}$) থাকলে:**
> >
> > প্রথমে একটি তক্তা ভেদ করে বের হওয়ার সময় বেগ $v$ হলে,
> >
> > $$
> > v^2 = u^2 - 2a_1 \times 0.05
> > $$
> >
> > সমীকরণ $(i)$ হতে $a_1$-এর মান বসিয়ে পাই,
> >
> > $$
> > v^2 = u^2 - 2 \times \frac{u^2}{0.2} \times 0.05
> > $$
> >
> > $$
> > \Rightarrow v^2 = u^2 - \frac{u^2}{2}
> > $$
> >
> > $$
> > \Rightarrow v^2 = \frac{u^2}{2}
> > $$
> >
> > এখন এই বেগ নিয়ে গুলিটি দেয়ালের মধ্যে $s$ দূরত্ব প্রবেশ করে থেমে গেলে,
> >
> > $$
> > 0^2 = v^2 - 2a_2 s
> > $$
> >
> > $$
> > \Rightarrow 0 = \frac{u^2}{2} - 2a_2 s
> > $$
> >
> > $$
> > \Rightarrow 2a_2 s = \frac{u^2}{2}
> > $$
> >
> > $$
> > \Rightarrow s = \frac{u^2}{4a_2}
> > $$
> >
> > সমীকরণ $(ii)$ হতে $a_2$-এর মান বসিয়ে পাই,
> >
> > $$
> > s = \frac{u^2}{4 \times \frac{u^2}{0.4}}
> > $$
> >
> > $$
> > = \frac{u^2 \times 0.4}{4u^2}
> > $$
> >
> > $$
> > = \boxed{\enspace 0.1\,\text{m} \enspace}
> > $$

> [!important] 21: একটি জাহাজ স্থিরাবস্থা থেকে $6\,\text{m\,s}^{-2}$ সমত্বরণে যাত্রা শুরু করে কিছু সময় পর একটি স্থির নৌকাকে অতিক্রম করে। নৌকাকে অতিক্রমের পর পরবর্তী $20\,\text{s}$-এ জাহাজটি $3\,\text{km}$ দূরত্ব অতিক্রম করে। স্থির নৌকাটিকে অতিক্রমের সময় জাহাজটির বেগ কত ছিল?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Water line
>   \draw[very thick, blue] (0.5, 1.8) -- (9.2, 1.8);
>
>   % Ship start
>   \fill[blue!25] (0.8, 1.8) -- (2.0, 1.8) -- (1.8, 2.3) -- (1.0, 2.3) -- cycle;
>   \draw[thick, blue] (0.8, 1.8) -- (2.0, 1.8) -- (1.8, 2.3) -- (1.0, 2.3) -- cycle;
>   \node[above, blue] at (1.4, 2.38) {$u_1 = 0$};
>   \node[below] at (1.4, 1.65) {$\mathrm{Start}$};
>
>   % Stationary Boat
>   \fill[red!25] (3.8, 1.8) -- (4.8, 1.8) -- (4.6, 2.2) -- (4.0, 2.2) -- cycle;
>   \draw[thick, red] (3.8, 1.8) -- (4.8, 1.8) -- (4.6, 2.2) -- (4.0, 2.2) -- cycle;
>   \node[above, red] at (4.3, 2.28) {$v = 6t_1$};
>   \node[below, red] at (4.3, 1.65) {$\mathrm{Boat}$};
>
>   % Final position after 20 s
>   \draw[dashed, thick, teal] (8.6, 1.8) -- (8.6, 2.8);
>   \node[above, teal] at (8.6, 2.85) {$t_2 = 20\,\mathrm{s}$};
>
>   % Arrows for segments
>   \draw[<->, thick, blue] (1.4, 1.0) -- (4.3, 1.0);
>   \node[below, blue] at (2.85, 0.95) {$t_1 = ?,\ a = 6\,\mathrm{m\,s^{-2}}$};
>
>   \draw[<->, thick, teal] (4.3, 1.0) -- (8.6, 1.0);
>   \node[below, teal] at (6.45, 0.95) {$s = 3\,\mathrm{km} = 3000\,\mathrm{m}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > ধরি, যাত্রা শুরুর $t_1$ সময় পর জাহাজটি স্থির নৌকাটিকে অতিক্রম করে।
> >
> > ---
> >
> > $\Rightarrow$ **১ম ক্ষেত্রে (স্থিরাবস্থা হতে নৌকাকে অতিক্রম পর্যন্ত):**
> >
> > আদিবেগ, $u_1 = 0\,\text{m\,s}^{-1}$  
> > সুষম ত্বরণ, $a = 6\,\text{m\,s}^{-2}$
> >
> > নৌকাকে অতিক্রমের সময় জাহাজের বেগ $v$ হলে,
> >
> > $$
> > v = u_1 + at_1
> > $$
> >
> > $$
> > = 0 + 6t_1
> > $$
> >
> > $$
> > = 6t_1\,\text{m\,s}^{-1}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **২য় ক্ষেত্রে (নৌকাকে অতিক্রমের পরবর্তী $20\,\text{s}$-এ):**
> >
> > জাহাজের আদিবেগ, $u_2 = v = 6t_1$  
> > অতিক্রান্ত দূরত্ব, $s = 3\,\text{km} = 3000\,\text{m}$  
> > সময়, $t_2 = 20\,\text{s}$  
> > ত্বরণ, $a = 6\,\text{m\,s}^{-2}$
> >
> > আমরা জানি,
> >
> > $$
> > s = u_2 t_2 + \frac{1}{2}a t_2^2
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > 3000 = (6t_1) \times 20 + \frac{1}{2} \times 6 \times (20)^2
> > $$
> >
> > $$
> > \Rightarrow 3000 = 120t_1 + 1200
> > $$
> >
> > $$
> > \Rightarrow 120t_1 = 3000 - 1200
> > $$
> >
> > $$
> > \Rightarrow 120t_1 = 1800
> > $$
> >
> > $$
> > \Rightarrow t_1 = \frac{1800}{120}
> > $$
> >
> > $$
> > \Rightarrow t_1 = 15\,\text{s}
> > $$
> >
> > অতএব, নৌকাকে অতিক্রমের সময় জাহাজের বেগ ছিল,
> >
> > $$
> > v = 6t_1 = 6 \times 15
> > $$
> >
> > $$
> > = \boxed{\enspace 90\,\text{m\,s}^{-1} \enspace}
> > $$

> [!important] 22: সমমন্দনে চলমান একটি গাড়ি প্রথম $20\,\text{s}$-এ $\frac{1}{4}\,\text{km}$ এবং পরবর্তী $30\,\text{s}$-এ আরও $\frac{1}{4}\,\text{km}$ দূরত্ব অতিক্রম করে। সম্পূর্ণ থামার পূর্বে গাড়িটি আরও কত দূরত্ব অতিক্রম করবে?
>
> > [!tip]- Solution
> >
> > ধরি, গাড়িটির আদিবেগ $= u$ এবং ত্বরণ $= a$।
> >
> > ---
> >
> > $\Rightarrow$ **১ম $20\,\text{s}$-এ (অতিক্রান্ত দূরত্ব $s_1 = \frac{1}{4}\,\text{km} = 250\,\text{m}$):**
> >
> > আমরা জানি,
> >
> > $$
> > s_1 = ut_1 + \frac{1}{2}at_1^2
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > 250 = u \times 20 + \frac{1}{2} \times a \times (20)^2
> > $$
> >
> > $$
> > \Rightarrow 20u + 200a = 250
> > $$
> >
> > উভয় পক্ষকে $10$ দ্বারা ভাগ করে পাই,
> >
> > $$
> > 2u + 20a = 25 \qquad \dots\enspace (i)
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **প্রথম $(20 + 30) = 50\,\text{s}$-এ (মোট অতিক্রান্ত দূরত্ব $s_2 = 250 \times 2 = 500\,\text{m}$):**
> >
> > $$
> > 500 = u \times 50 + \frac{1}{2} \times a \times (50)^2
> > $$
> >
> > $$
> > \Rightarrow 50u + 1250a = 500
> > $$
> >
> > উভয় পক্ষকে $25$ দ্বারা ভাগ করে পাই,
> >
> > $$
> > 2u + 50a = 20 \qquad \dots\enspace (ii)
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **আদিবেগ ($u$) ও ত্বরণ ($a$) নির্ণয়:**
> >
> > সমীকরণ $(ii)$ হতে সমীকরণ $(i)$ বিয়োগ করে পাই,
> >
> > $$
> > (2u + 50a) - (2u + 20a) = 20 - 25
> > $$
> >
> > $$
> > \Rightarrow 30a = -5
> > $$
> >
> > $$
> > \Rightarrow a = -\frac{5}{30} = -\frac{1}{6}\,\text{m\,s}^{-2}
> > $$
> >
> > সমীকরণ $(i)$-এ $a$-এর মান বসিয়ে পাই,
> >
> > $$
> > 2u + 20\left(-\frac{1}{6}\right) = 25
> > $$
> >
> > $$
> > \Rightarrow 2u = 25 + \frac{10}{3} = \frac{85}{3}
> > $$
> >
> > $$
> > \Rightarrow u = \frac{85}{6}\,\text{m\,s}^{-1} \approx 14.17\,\text{m\,s}^{-1}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **থামার পূর্বে আরও অতিক্রান্ত দূরত্ব নির্ণয়:**
> >
> > গাড়িটি থেমে গেলে শেষবেগ $v = 0$। ধরি, শুরু থেকে থামা পর্যন্ত মোট অতিক্রান্ত দূরত্ব $= s$।
> >
> > $$
> > v^2 = u^2 + 2as
> > $$
> >
> > $$
> > \Rightarrow 0^2 = \left(\frac{85}{6}\right)^2 + 2\left(-\frac{1}{6}\right)s
> > $$
> >
> > $$
> > \Rightarrow \frac{s}{3} = \frac{7225}{36}
> > $$
> >
> > $$
> > \Rightarrow s = \frac{7225 \times 3}{36} = \frac{7225}{12}
> > $$
> >
> > $$
> > \Rightarrow s = 602.08\,\text{m}
> > $$
> >
> > অতএব, গাড়িটি থামার পূর্বে আরও দূরত্ব অতিক্রম করবে,
> >
> > $$
> > \Delta s = 602.08 - (250 \times 2)
> > $$
> >
> > $$
> > = 602.08 - 500
> > $$
> >
> > $$
> > = \boxed{\enspace 102.08\,\text{m} \enspace}
> > $$

> [!important] 23: একটি বাস স্থিরাবস্থা থেকে $2.5\,\text{m\,s}^{-2}$ সমত্বরণে চলতে শুরু করে। বাসটির পেছনে $x$ দূরত্ব হতে একজন লোক $8\,\text{m\,s}^{-1}$ সমবেগে দৌড়ে বাসটি ধরার চেষ্টা করছে। লোকটি সর্বোচ্চ কত দূরত্ব পেছন থেকে বাসটি ধরতে পারবে? (যদি $x > 12.8\,\text{m}$ হয়, তবে সে কি বাসটি ধরতে পারবে?)
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Road
>   \draw[very thick] (0.5, 1.2) -- (9.2, 1.2);
>
>   % Person
>   \draw[thick, blue] (1.2, 1.2) -- (1.2, 1.9);
>   \fill[blue!30] (1.2, 2.08) circle (0.16);
>   \draw[thick, blue] (1.2, 2.08) circle (0.16);
>   \draw[->, thick, blue] (1.45, 1.75) -- (2.25, 1.75);
>   \node[above, blue] at (1.5, 2.3) {$v = 8\,\mathrm{m\,s^{-1}}$};
>
>   % Bus at start
>   \fill[teal!20] (3.4, 1.45) rectangle (5.2, 2.35);
>   \draw[thick, teal] (3.4, 1.45) rectangle (5.2, 2.35);
>   \fill[black] (3.8, 1.35) circle (0.13);
>   \fill[black] (4.8, 1.35) circle (0.13);
>   \node[above, teal] at (4.3, 2.42) {$u = 0,\ a = 2.5\,\mathrm{m\,s^{-2}}$};
>
>   % Bus after time t
>   \fill[gray!15] (7.2, 1.45) rectangle (9.0, 2.35);
>   \draw[dashed, thick, teal] (7.2, 1.45) rectangle (9.0, 2.35);
>   \fill[black] (7.6, 1.35) circle (0.13);
>   \fill[black] (8.6, 1.35) circle (0.13);
>
>   % Distance annotations
>   \draw[<->, thick, red] (1.2, 0.7) -- (3.4, 0.7);
>   \node[below, red] at (2.3, 0.65) {$x$};
>
>   \draw[<->, thick, teal] (3.4, 0.7) -- (7.2, 0.7);
>   \node[below, teal] at (5.3, 0.65) {$s$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > ধরি, লোকটি বাসের পেছন হতে $x$ দূরত্বে আছে এবং $t$ সময়ে বাসটি $s$ দূরত্ব অতিক্রম করার পর লোকটি বাসটিকে ধরতে পারবে।
> >
> > বাসের ক্ষেত্রে ($u = 0, \, a = 2.5\,\text{m\,s}^{-2}$),
> >
> > $$
> > s = ut + \frac{1}{2}at^2
> > $$
> >
> > $$
> > \Rightarrow s = 0 + \frac{1}{2} \times 2.5 \times t^2
> > $$
> >
> > $$
> > \Rightarrow s = 1.25t^2 \qquad \dots\enspace (i)
> > $$
> >
> > লোকের ক্ষেত্রে (সমবেগ $v = 8\,\text{m\,s}^{-1}$),
> >
> > $$
> > s + x = vt
> > $$
> >
> > $$
> > \Rightarrow 1.25t^2 + x = 8t
> > $$
> >
> > $$
> > \Rightarrow 1.25t^2 - 8t + x = 0
> > $$
> >
> > উভয় পক্ষকে $4$ দ্বারা গুণ করে পাই,
> >
> > $$
> > 5t^2 - 32t + 4x = 0
> > $$
> >
> > এটি $t$-এর একটি দ্বিঘাত সমীকরণ। এখানে $t$-এর মান বাস্তব হলেই লোকটি বাস ধরতে পারবে। $t$-এর মান বাস্তব হওয়ার শর্ত হলো, নিশ্চায়ক $D \ge 0$।
> >
> > $$
> > (-32)^2 - 4 \times 5 \times 4x \ge 0
> > $$
> >
> > $$
> > \Rightarrow 1024 - 80x \ge 0
> > $$
> >
> > $$
> > \Rightarrow 80x \le 1024
> > $$
> >
> > $$
> > \Rightarrow x \le \frac{1024}{80}
> > $$
> >
> > $$
> > \Rightarrow \boxed{\enspace x \le 12.8\,\text{m} \enspace}
> > $$
> >
> > অর্থাৎ লোকটি সর্বোচ্চ $12.8\,\text{m}$ পেছন থেকে বাসটি ধরতে পারবে। প্রদত্ত দূরত্ব $12.8\,\text{m}$-এর বেশি হওয়ায় **লোকটি বাসটি ধরতে পারবে না।**

> [!important] 24: একটি বাস স্থিরাবস্থা থেকে $2\,\text{m\,s}^{-2}$ সমত্বরণে চলতে শুরু করে। বাসের পেছনে $x$ দূরত্ব হতে একজন লোক $4\,\text{m\,s}^{-1}$ সমবেগে দৌড়ে বাসটি ধরার চেষ্টা করছে। লোকটি সর্বোচ্চ কত দূরত্ব থেকে বাসটি ধরতে পারবে? ($x > 4\,\text{m}$ হলে সে কি বাস ধরতে পারবে?)
>
> > [!tip]- Solution
> >
> > বাসের ক্ষেত্রে ($u = 0, \, a = 2\,\text{m\,s}^{-2}$),
> >
> > $$
> > s = ut + \frac{1}{2}at^2
> > $$
> >
> > $$
> > = 0 + \frac{1}{2} \times 2 \times t^2
> > $$
> >
> > $$
> > = t^2
> > $$
> >
> > লোকের ক্ষেত্রে (সমবেগ $v = 4\,\text{m\,s}^{-1}$),
> >
> > $$
> > s + x = vt
> > $$
> >
> > $$
> > \Rightarrow t^2 + x = 4t
> > $$
> >
> > $$
> > \Rightarrow t^2 - 4t + x = 0
> > $$
> >
> > $t$-এর বাস্তব মানের জন্য নিশ্চায়ক $D \ge 0$ হতে হবে।
> >
> > $$
> > (-4)^2 - 4 \times 1 \times x \ge 0
> > $$
> >
> > $$
> > \Rightarrow 16 - 4x \ge 0
> > $$
> >
> > $$
> > \Rightarrow 4x \le 16
> > $$
> >
> > $$
> > \Rightarrow \boxed{\enspace x \le 4\,\text{m} \enspace}
> > $$
> >
> > যেহেতু লোকটির দূরত্ব $x > 4\,\text{m}$, তাই **লোকটি বাসটি ধরতে পারবে না।**

> [!important] 25: একটি ক্রিকেট বল বাউন্ডারি লাইন থেকে $45\,\text{m}$ দূরে থাকাকালীন $72\,\text{km\,h}^{-1}$ বেগে এবং $2\,\text{m\,s}^{-2}$ সমমন্দনে বাউন্ডারির দিকে গড়িয়ে যাচ্ছে। একজন ফিল্ডার বলটির অবস্থান থেকে $20\,\text{m}$ পেছনে (বাউন্ডারি থেকে মোট $65\,\text{m}$ দূরে) অবস্থান করছেন। বলটি রওনা হওয়ার $2\,\text{s}$ পর ফিল্ডারটি $4.17\,\text{m\,s}^{-1}$ বেগে দৌড়ানো শুরু করলে তিনি কি সমবেগে দৌড়ে বাউন্ডারি বাঁচাতে পারবেন? না পারলে বলটিকে বাউন্ডারিতে পৌঁছানোর আগেই থামাতে তাঁকে ন্যূনতম কত ত্বরণে দৌড়াতে হবে?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Field ground
>   \draw[very thick, teal] (0.5, 1.4) -- (8.8, 1.4);
>
>   % Boundary line
>   \draw[very thick, red] (8.5, 1.0) -- (8.5, 2.9);
>   \node[above, red] at (8.5, 2.95) {$\mathrm{Boundary}$};
>
>   % Fielder
>   \draw[thick, blue] (1.2, 1.4) -- (1.2, 2.1);
>   \fill[blue!30] (1.2, 2.28) circle (0.15);
>   \draw[thick, blue] (1.2, 2.28) circle (0.15);
>   \node[above, blue] at (1.2, 2.5) {$\mathrm{Fielder}$};
>
>   % Ball
>   \fill[red] (3.4, 1.56) circle (0.13);
>   \draw[->, very thick, red] (3.6, 1.75) -- (5.0, 1.75);
>   \node[above, red] at (4.6, 1.85) {$u = 20\,\mathrm{m\,s^{-1}},\ a = -2\,\mathrm{m\,s^{-2}}$};
>
>   % Distances
>   \draw[<->, thick, blue] (1.2, 0.9) -- (3.4, 0.9);
>   \node[below, blue] at (2.3, 0.85) {$20\,\mathrm{m}$};
>
>   \draw[<->, thick, red] (3.4, 0.9) -- (8.5, 0.9);
>   \node[below, red] at (5.95, 0.85) {$45\,\mathrm{m}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > বলের আদিবেগ, $u = 72\,\text{km\,h}^{-1} = \frac{72 \times 1000}{3600}\,\text{m\,s}^{-1} = 20\,\text{m\,s}^{-1}$  
> > বলের মন্দন, $a_b = 2\,\text{m\,s}^{-2}$ (অর্থাৎ ত্বরণ $-2\,\text{m\,s}^{-2}$)  
> > বাউন্ডারি লাইনের দূরত্ব, $s_b = 45\,\text{m}$
> >
> > ---
> >
> > $\Rightarrow$ **বলটির বাউন্ডারি লাইনে পৌঁছাতে প্রয়োজনীয় সময় ($t$) নির্ণয়:**
> >
> > $$
> > s_b = ut - \frac{1}{2}a_b t^2
> > $$
> >
> > $$
> > \Rightarrow 45 = 20t - \frac{1}{2} \times 2 \times t^2
> > $$
> >
> > $$
> > \Rightarrow 45 = 20t - t^2
> > $$
> >
> > $$
> > \Rightarrow t^2 - 20t + 45 = 0
> > $$
> >
> > দ্বিঘাত সূত্র প্রয়োগ করে পাই,
> >
> > $$
> > t = \frac{-(-20) \pm \sqrt{(-20)^2 - 4 \times 1 \times 45}}{2 \times 1}
> > $$
> >
> > $$
> > = \frac{20 \pm \sqrt{400 - 180}}{2}
> > $$
> >
> > $$
> > = \frac{20 \pm \sqrt{220}}{2}
> > $$
> >
> > $$
> > = \frac{20 \pm 14.83}{2}
> > $$
> >
> > ঋণাত্মক ($-$) চিহ্ন নিয়ে পাই (যেহেতু প্রথমবার $45\,\text{m}$ অতিক্রমের সময় প্রযোজ্য; বড় মান $17.42\,\text{s}$ পরিত্যাজ্য কারণ বলটি $10\,\text{s}$-এই থেমে যাবে),
> >
> > $$
> > t = \frac{20 - 14.83}{2} = 2.58\,\text{s}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **ফিল্ডার সমবেগে দৌড়ে বলটি ধরতে পারবেন কি না:**
> >
> > ফিল্ডারের হাতে বাকি সময়,
> >
> > $$
> > t_p = (2.58 - 2)\,\text{s} = 0.58\,\text{s}
> > $$
> >
> > $4.17\,\text{m\,s}^{-1}$ সমবেগে $0.58\,\text{s}$-এ খেলোয়াড়ের অতিক্রান্ত দূরত্ব,
> >
> > $$
> > s_p = 4.17 \times 0.58 = 2.42\,\text{m}
> > $$
> >
> > যেহেতু $2.42\,\text{m} < 65\,\text{m}$ (ফিল্ডার হতে বাউন্ডারির দূরত্ব $= 20 + 45 = 65\,\text{m}$), তাই **ফিল্ডার সমবেগে দৌড়ে বলটি থামাতে পারবেন না।**
> >
> > ---
> >
> > $\Rightarrow$ **বলটি থামাতে প্রয়োজনীয় ত্বরণ ($a$) নির্ণয়:**
> >
> > $$
> > s = u_p t_p + \frac{1}{2}a t_p^2
> > $$
> >
> > $$
> > \Rightarrow 65 = (4.17 \times 0.58) + \frac{1}{2} \times a \times (0.58)^2
> > $$
> >
> > $$
> > \Rightarrow 65 = 2.42 + 0.1682a
> > $$
> >
> > $$
> > \Rightarrow 0.1682a = 65 - 2.42
> > $$
> >
> > $$
> > \Rightarrow 0.1682a = 62.58
> > $$
> >
> > $$
> > \Rightarrow a = \frac{62.58}{0.1682}
> > $$
> >
> > $$
> > = \boxed{\enspace 372.06\,\text{m\,s}^{-2} \enspace}
> > $$

> [!important] 26: একটি গুলি $100\,\text{m\,s}^{-1}$ বেগে $1\,\text{m}$ পুরু একটি বালির স্তূপ ভেদ করে $40\,\text{m\,s}^{-1}$ বেগে বের হয়ে আসে। একই আদিবেগ নিয়ে গুলিটি বালির স্তূপে প্রবেশ করলে সম্পূর্ণ থামার পূর্বে মোট কত পুরুত্বের বালি ভেদ করবে?
>
> > [!tip]- Solution
> >
> > $\Rightarrow$ **১ম ক্ষেত্রে (বালির স্তূপে গুলির মন্দন $a$ নির্ণয়):**
> >
> > দেওয়া আছে,  
> > গুলির আদিবেগ, $u = 100\,\text{m\,s}^{-1}$  
> > শেষবেগ, $v = 40\,\text{m\,s}^{-1}$  
> > বালির স্তূপের পুরুত্ব, $s_1 = 1\,\text{m}$
> >
> > আমরা জানি,
> >
> > $$
> > v^2 = u^2 - 2as_1
> > $$
> >
> > $$
> > \Rightarrow a = \frac{u^2 - v^2}{2s_1}
> > $$
> >
> > $$
> > = \frac{(100)^2 - (40)^2}{2 \times 1}
> > $$
> >
> > $$
> > = \frac{10000 - 1600}{2}
> > $$
> >
> > $$
> > = \frac{8400}{2} = 4200\,\text{m\,s}^{-2}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **২য় ক্ষেত্রে (থামার পূর্বে মোট ভেদকৃত দূরত্ব $s$ নির্ণয়):**
> >
> > এখানে,  
> > আদিবেগ, $u = 100\,\text{m\,s}^{-1}$  
> > শেষবেগ, $v_f = 0\,\text{m\,s}^{-1}$  
> > মন্দন, $a = 4200\,\text{m\,s}^{-2}$
> >
> > আমরা জানি,
> >
> > $$
> > v_f^2 = u^2 - 2as
> > $$
> >
> > $$
> > \Rightarrow s = \frac{u^2 - v_f^2}{2a}
> > $$
> >
> > $$
> > = \frac{(100)^2 - 0^2}{2 \times 4200}
> > $$
> >
> > $$
> > = \frac{10000}{8400}
> > $$
> >
> > $$
> > = \boxed{\enspace 1.1905\,\text{m} \enspace}
> > $$

---

## সুষম ত্বরণে চলমান বস্তুকণার $t$-তম সেকেন্ডে অতিক্রান্ত দূরত্ব

> কোনো সুষম ত্বরণে চলমান বস্তুকণা গতির শুরু থেকে $(t - 1)\,\text{s}$ এবং $t\,\text{s}$-এর মধ্যবর্তী একক সময়ে (অর্থাৎ ঠিক $t$-তম সেকেন্ডে) যে দূরত্ব অতিক্রম করে, তাকে **$t$-তম সেকেন্ডে অতিক্রান্ত দূরত্ব ($s_{\text{th}}$)** বলে।

$$\boxed{\enspace s_{\text{th}} = u + \frac{1}{2}a(2t - 1) \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Main timeline line
  \draw[->, very thick, blue] (0.6, 2.2) -- (9.2, 2.2);

  % Key time ticks
  \fill[black] (1.0, 2.2) circle (0.1);
  \node[above] at (1.0, 2.38) {$t = 0$};

  \fill[teal] (6.2, 2.2) circle (0.1);
  \node[above, teal] at (6.2, 2.38) {$(t - 1)\,\mathrm{s}$};

  \fill[red] (8.5, 2.2) circle (0.1);
  \node[above, red] at (8.5, 2.38) {$t\,\mathrm{s}$};

  % Distance brackets
  \draw[<->, thick, teal] (1.0, 1.55) -- (6.2, 1.55);
  \node[below, teal] at (3.6, 1.5) {$s_{t-1}$};

  \draw[<->, very thick, red] (6.2, 1.55) -- (8.5, 1.55);
  \node[below, red] at (7.35, 1.5) {$s_{\mathrm{th}} = s_t - s_{t-1}$};

  \draw[<->, thick, blue] (1.0, 0.55) -- (8.5, 0.55);
  \node[below, blue] at (4.75, 0.5) {$s_t$};
\end{tikzpicture}
\end{document}
```

> [!note] $t$-তম সেকেন্ডের ধারণা (উদাহরণ)
> যেমন: **৫ম সেকেন্ড ($5\text{th}$ second)** বলতে বোঝায় $t = 4\,\text{s}$ থেকে $t = 5\,\text{s}$ পর্যন্ত ঠিক $1\,\text{s}$ সময়ে অতিক্রান্ত দূরত্ব। অর্থাৎ,
> $$s_{5\text{th}} = s_5 - s_4$$

> [!tip]- Proof: $s_{\text{th}} = u + \frac{1}{2}a(2t - 1)$
> ধরি, একটি বস্তুকণা $u$ আদিবেগে এবং $a$ সুষম ত্বরণে গতিশীল।
>
> প্রথম $t$ সেকেন্ডে বস্তুটির মোট অতিক্রান্ত দূরত্ব,
>
> $$
> s_t = ut + \frac{1}{2}at^2 \qquad \dots\enspace (i)
> $$
>
> প্রথম $(t - 1)$ সেকেন্ডে বস্তুটির মোট অতিক্রান্ত দূরত্ব,
>
> $$
> s_{t-1} = u(t - 1) + \frac{1}{2}a(t - 1)^2 \qquad \dots\enspace (ii)
> $$
>
> সুতরাং, $t$-তম সেকেন্ডে অতিক্রান্ত দূরত্ব,
>
> $$
> s_{\text{th}} = s_t - s_{t-1}
> $$
>
> $$
> = ut + \frac{1}{2}at^2 - \left\{u(t - 1) + \frac{1}{2}a(t - 1)^2\right\}
> $$
>
> $$
> = ut + \frac{1}{2}at^2 - u(t - 1) - \frac{1}{2}a(t - 1)^2
> $$
>
> $$
> = ut + \frac{1}{2}at^2 - ut + u - \frac{1}{2}a\left(t^2 - 2t + 1\right)
> $$
>
> $$
> = ut + \frac{1}{2}at^2 - ut + u - \frac{1}{2}at^2 + \frac{1}{2}a \cdot 2t - \frac{1}{2}a
> $$
>
> $$
> = u + \frac{1}{2}a(2t - 1)
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace s_{\text{th}} = u + \frac{1}{2}a(2t - 1) \enspace}
> $$

---

> [!important] 27: একটি গাড়ি স্থিরাবস্থা হতে সুষম ত্বরণে চলে $2\,\text{s}$-এ $8\,\text{m}$ দূরত্ব অতিক্রম করে। গাড়িটি ৫ম সেকেন্ডে কতটুকু দূরত্ব অতিক্রম করবে?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > আদিবেগ, $u = 0\,\text{m\,s}^{-1}$  
> > প্রথম $t_1 = 2\,\text{s}$-এ অতিক্রান্ত দূরত্ব, $s = 8\,\text{m}$
> >
> > ---
> >
> > $\Rightarrow$ **গাড়ির সুষম ত্বরণ ($a$) নির্ণয়:**
> >
> > আমরা জানি,
> >
> > $$
> > s = ut_1 + \frac{1}{2}at_1^2
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > 8 = 0 + \frac{1}{2}a(2)^2
> > $$
> >
> > $$
> > \Rightarrow 8 = 2a
> > $$
> >
> > $$
> > \Rightarrow a = 4\,\text{m\,s}^{-2}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **৫ম সেকেন্ডে ($t = 5$) অতিক্রান্ত দূরত্ব নির্ণয়:**
> >
> > আমরা জানি,
> >
> > $$
> > s_{\text{th}} = u + \frac{1}{2}a(2t - 1)
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > s_{5\text{th}} = 0 + \frac{1}{2} \times 4 \times (2 \times 5 - 1)
> > $$
> >
> > $$
> > = 2 \times (10 - 1)
> > $$
> >
> > $$
> > = 2 \times 9
> > $$
> >
> > $$
> > = \boxed{\enspace 18\,\text{m} \enspace}
> > $$

> [!important] 28: একটি গাড়ি $9\text{th}$ সেকেন্ডে $30\,\text{m}$ এবং $19\text{th}$ সেকেন্ডে $50\,\text{m}$ দূরত্ব অতিক্রম করে। গাড়িটি প্রথম থেকে $8\,\text{s}$ সময়ে মোট কত দূরত্ব অতিক্রম করবে?
>
> > [!tip]- Solution
> >
> > ধরি, গাড়িটির আদিবেগ $= u$ এবং সুষম ত্বরণ $= a$।
> >
> > আমরা জানি, $t$-তম সেকেন্ডে অতিক্রান্ত দূরত্ব,
> >
> > $$
> > s_{\text{th}} = u + \frac{1}{2}a(2t - 1)
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **$9\text{th}$ সেকেন্ডের ক্ষেত্রে ($s_{9\text{th}} = 30\,\text{m}, \, t = 9$):**
> >
> > $$
> > 30 = u + \frac{1}{2}a(2 \times 9 - 1)
> > $$
> >
> > $$
> > \Rightarrow u + \frac{17}{2}a = 30 \qquad \dots\enspace (i)
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **$19\text{th}$ সেকেন্ডের ক্ষেত্রে ($s_{19\text{th}} = 50\,\text{m}, \, t = 19$):**
> >
> > $$
> > 50 = u + \frac{1}{2}a(2 \times 19 - 1)
> > $$
> >
> > $$
> > \Rightarrow u + \frac{37}{2}a = 50 \qquad \dots\enspace (ii)
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **আদিবেগ ($u$) ও ত্বরণ ($a$) নির্ণয়:**
> >
> > সমীকরণ $(ii)$ হতে সমীকরণ $(i)$ বিয়োগ করে পাই,
> >
> > $$
> > \left(u + \frac{37}{2}a\right) - \left(u + \frac{17}{2}a\right) = 50 - 30
> > $$
> >
> > $$
> > \Rightarrow \frac{20}{2}a = 20
> > $$
> >
> > $$
> > \Rightarrow 10a = 20
> > $$
> >
> > $$
> > \Rightarrow a = 2\,\text{m\,s}^{-2}
> > $$
> >
> > সমীকরণ $(i)$-এ $a = 2\,\text{m\,s}^{-2}$ বসিয়ে পাই,
> >
> > $$
> > u + \frac{17}{2} \times 2 = 30
> > $$
> >
> > $$
> > \Rightarrow u + 17 = 30
> > $$
> >
> > $$
> > \Rightarrow u = 13\,\text{m\,s}^{-1}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **প্রথম $8\,\text{s}$-এ মোট অতিক্রান্ত দূরত্ব নির্ণয়:**
> >
> > $$
> > s = ut + \frac{1}{2}at^2
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > s = 13 \times 8 + \frac{1}{2} \times 2 \times 8^2
> > $$
> >
> > $$
> > = 104 + 64
> > $$
> >
> > $$
> > = \boxed{\enspace 168\,\text{m} \enspace}
> > $$

---

## ক্যালকুলাসের মাধ্যমে গতির প্রকৃতি ও অসম ত্বরণ/মন্দন

সরণের সমীকরণে সময় $t$-এর সর্বোচ্চ ঘাত ($n$) দেখে গতির প্রকৃতি সহজেই শনাক্ত করা যায় এবং অন্তরীকরণ ($\frac{d}{dt}$) ও সমাকলন ($\int dt$)-এর মাধ্যমে সরণ, বেগ ও ত্বরণের মধ্যে রূপান্তর করা যায়।

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Three boxes: s, v, a
  \fill[blue!15] (0.5, 1.6) rectangle (2.6, 2.5);
  \draw[thick, blue] (0.5, 1.6) rectangle (2.6, 2.5);
  \node at (1.55, 2.05) {$\mathrm{Displacement}\ (s)$};

  \fill[teal!15] (3.9, 1.6) rectangle (6.0, 2.5);
  \draw[thick, teal] (3.9, 1.6) rectangle (6.0, 2.5);
  \node at (4.95, 2.05) {$\mathrm{Velocity}\ (v)$};

  \fill[red!15] (7.3, 1.6) rectangle (9.6, 2.5);
  \draw[thick, red] (7.3, 1.6) rectangle (9.6, 2.5);
  \node at (8.45, 2.05) {$\mathrm{Acceleration}\ (a)$};

  % Forward differentiation arrows (top)
  \draw[->, very thick, blue] (2.6, 2.3) .. controls (3.1, 2.95) and (3.4, 2.95) .. (3.9, 2.3);
  \node[above, blue] at (3.25, 2.85) {$\frac{d}{dt}$};

  \draw[->, very thick, teal] (6.0, 2.3) .. controls (6.5, 2.95) and (6.8, 2.95) .. (7.3, 2.3);
  \node[above, teal] at (6.65, 2.85) {$\frac{d}{dt}$};

  % Reverse integration arrows (bottom)
  \draw[->, very thick, red] (7.3, 1.8) .. controls (6.8, 1.15) and (6.5, 1.15) .. (6.0, 1.8);
  \node[below, red] at (6.65, 1.25) {$\int \dots\,dt$};

  \draw[->, very thick, orange] (3.9, 1.8) .. controls (3.4, 1.15) and (3.1, 1.15) .. (2.6, 1.8);
  \node[below, orange] at (3.25, 1.25) {$\int \dots\,dt$};
\end{tikzpicture}
\end{document}
```

### গতির প্রকারভেদ ও সমীকরণের তুলনা

| গতির প্রকৃতি | সরণ ও সময়ের সম্পর্ক | মূল সমীকরণসমূহ | ত্বরণের বৈশিষ্ট্য |
| :--- | :--- | :--- | :--- |
| **সমবেগ** | $$s \propto t^1$$ | $$s = vt$$ | $$a = 0$$ |
| **সমত্বরণ** | $$s \propto t^2 \quad (u = 0)$$ | $$v = u + at, \quad s = ut + \frac{1}{2}at^2, \quad v^2 = u^2 + 2as$$ | $$a = \text{ধ্রুবক } (+ve)$$ |
| **সমমন্দন** | $$s = ut - \frac{1}{2}at^2$$ | $$v = u - at, \quad v^2 = u^2 - 2as$$ | $$a = \text{ধ্রুবক } (-ve)$$ |
| **অসম ত্বরণ / মন্দন** | $$s \propto t^n \quad (n > 2)$$ | ক্যালকুলাস ($v = \frac{ds}{dt}, \; a = \frac{dv}{dt}$) প্রযোজ্য | $$a = f(t) \text{ (পরিবর্তনশীল)}$$ |

> [!tip]- Proof: অন্তরীকরণের মাধ্যমে সমবেগ, সমত্বরণ ও অসম ত্বরণ যাচাই
> $\Rightarrow$ **(১) সমবেগের ক্ষেত্রে ($s = vt$, যেখানে $v = \text{ধ্রুবক}$):**
>
> $$
> v = \frac{d}{dt}(s) = \frac{d}{dt}(vt) = v \cdot 1 = v \quad (\text{ধ্রুবক})
> $$
>
> $$
> a = \frac{d}{dt}(v) = \frac{d}{dt}(\text{ধ্রুবক}) = 0
> $$
>
> ---
>
> $\Rightarrow$ **(২) সমত্বরণের ক্ষেত্রে ($s = ut + \frac{1}{2}at^2$):**
>
> $$
> v = \frac{d}{dt}(s) = \frac{d}{dt}\left(ut + \frac{1}{2}at^2\right)
> $$
>
> $$
> = u + \frac{1}{2}a(2t) = u + at
> $$
>
> $$
> a = \frac{d}{dt}(v) = \frac{d}{dt}(u + at) = 0 + a \cdot 1 = a \quad (\text{ধ্রুবক})
> $$
>
> ---
>
> $\Rightarrow$ **(৩) অসম ত্বরণের ক্ষেত্রে (উদাহরণ: $s = 5t^4$):**
>
> $$
> v = \frac{d}{dt}(s) = \frac{d}{dt}\left(5t^4\right) = 5 \times 4t^3 = 20t^3
> $$
>
> $$
> a = \frac{d}{dt}(v) = \frac{d}{dt}\left(20t^3\right) = 20 \times 3t^2 = 60t^2
> $$
>
> এখানে ত্বরণ $a$ সময় $t$-এর উপর নির্ভরশীল (ধ্রুবক নয়), তাই গতিটি **অসম ত্বরণবিশিষ্ট**।

> [!warning] গতির সাধারণ সূত্রের সীমাবদ্ধতা
> $v = u + at$, $s = ut + \frac{1}{2}at^2$, $v^2 = u^2 + 2as$ — এই সমীকরণগুলো কেবল **সমত্বরণ বা সমমন্দনের** ক্ষেত্রেই প্রযোজ্য। অসম ত্বরণের ক্ষেত্রে ($s \propto t^n$, যেখানে $n > 2$) সর্বদা ক্যালকুলাস ($\frac{d}{dt}$ এবং $\int dt$) ব্যবহার করতে হবে।

---

### ক্যালকুলাসভিত্তিক গাণিতিক সমস্যাবলি

> [!important] 29: একটি কণার সরণের সমীকরণ $s = (3t^3 + 4t + 2)\,\text{m}$। কণাটির $t = 2\,\text{s}$ সময়ে বেগ এবং ত্বরণ নির্ণয় কর।
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > সরণের সমীকরণ, $s = 3t^3 + 4t + 2$
> >
> > ---
> >
> > $\Rightarrow$ **$t = 2\,\text{s}$ সময়ে বেগ নির্ণয়:**
> >
> > আমরা জানি,
> >
> > $$
> > v = \frac{ds}{dt}
> > $$
> >
> > $$
> > = \frac{d}{dt}\left(3t^3 + 4t + 2\right)
> > $$
> >
> > $$
> > = 3 \cdot 3t^2 + 4 + 0
> > $$
> >
> > $$
> > \Rightarrow v = 9t^2 + 4
> > $$
> >
> > $t = 2\,\text{s}$ সময়ে বেগ,
> >
> > $$
> > v = 9 \times (2)^2 + 4
> > $$
> >
> > $$
> > = 36 + 4
> > $$
> >
> > $$
> > = \boxed{\enspace 40\,\text{m\,s}^{-1} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **$t = 2\,\text{s}$ সময়ে ত্বরণ নির্ণয়:**
> >
> > আমরা জানি,
> >
> > $$
> > a = \frac{dv}{dt}
> > $$
> >
> > $$
> > = \frac{d}{dt}\left(9t^2 + 4\right)
> > $$
> >
> > $$
> > = 9 \cdot 2t + 0
> > $$
> >
> > $$
> > \Rightarrow a = 18t
> > $$
> >
> > $t = 2\,\text{s}$ সময়ে ত্বরণ,
> >
> > $$
> > a = 18 \times 2
> > $$
> >
> > $$
> > = \boxed{\enspace 36\,\text{m\,s}^{-2} \enspace}
> > $$

> [!important] 30: নিচের প্রতিটি বেগের সমীকরণের ক্ষেত্রে ত্বরণের প্রকৃতি নির্ণয় কর:  
> (i) $v = 3t$  
> (ii) $v = -3t$  
> (iii) $v = 9t^2$  
> (iv) $v = -9t^2$  
> (v) $v = 5$
>
> > [!tip]- Solution
> >
> > $\Rightarrow$ **(i) $v = 3t$:**
> >
> > $$
> > a = \frac{dv}{dt} = \frac{d}{dt}(3t) = +3 \quad (\text{ধ্রুবক ও ধনাত্মক})
> > $$
> >
> > সুতরাং, ত্বরণের প্রকৃতি: **সমত্বরণ**।
> >
> > ---
> >
> > $\Rightarrow$ **(ii) $v = -3t$:**
> >
> > $$
> > a = \frac{dv}{dt} = \frac{d}{dt}(-3t) = -3 \quad (\text{ধ্রুবক ও ঋণাত্মক})
> > $$
> >
> > সুতরাং, ত্বরণের প্রকৃতি: **সমমন্দন**।
> >
> > ---
> >
> > $\Rightarrow$ **(iii) $v = 9t^2$:**
> >
> > $$
> > a = \frac{dv}{dt} = \frac{d}{dt}\left(9t^2\right) = 9 \cdot 2t = +18t \quad (\text{সময়ের সাথে পরিবর্তনশীল})
> > $$
> >
> > সুতরাং, ত্বরণের প্রকৃতি: **অসম ত্বরণ**।
> >
> > ---
> >
> > $\Rightarrow$ **(iv) $v = -9t^2$:**
> >
> > $$
> > a = \frac{dv}{dt} = \frac{d}{dt}\left(-9t^2\right) = -18t \quad (\text{সময়ের সাথে পরিবর্তনশীল ও ঋণাত্মক})
> > $$
> >
> > সুতরাং, ত্বরণের প্রকৃতি: **অসম মন্দন**।
> >
> > ---
> >
> > $\Rightarrow$ **(v) $v = 5$:**
> >
> > $$
> > a = \frac{dv}{dt} = \frac{d}{dt}(5) = 0
> > $$
> >
> > সুতরাং, গতির প্রকৃতি: **সমবেগ** (ত্বরণ শূন্য)।

> [!important] 31: কোনো কণার ত্বরণের সমীকরণ $a = (2t^2 + 5)\,\text{m\,s}^{-2}$। কণাটি স্থিরাবস্থা থেকে যাত্রা শুরু করলে $t = 2\,\text{s}$ সময়ে কণার বেগ এবং অতিক্রান্ত দূরত্ব নির্ণয় কর।
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > ত্বরণের সমীকরণ, $a = 2t^2 + 5$  
> > সময়, $t = 2\,\text{s}$
> >
> > ---
> >
> > $\Rightarrow$ **$t = 2\,\text{s}$ সময়ে বেগ নির্ণয়:**
> >
> > আমরা জানি,
> >
> > $$
> > v = \int_{0}^{t} a\,dt
> > $$
> >
> > $$
> > = \int_{0}^{2} \left(2t^2 + 5\right)dt
> > $$
> >
> > $$
> > = \left[2 \cdot \frac{t^3}{3} + 5t\right]_{0}^{2}
> > $$
> >
> > $$
> > = \left(\frac{2}{3} \cdot 2^3 + 5 \times 2\right) - 0
> > $$
> >
> > $$
> > = \frac{16}{3} + 10
> > $$
> >
> > $$
> > = 5.33 + 10
> > $$
> >
> > $$
> > = \boxed{\enspace 15.33\,\text{m\,s}^{-1} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **$t = 2\,\text{s}$ সময়ে অতিক্রান্ত দূরত্ব নির্ণয়:**
> >
> > যেকোনো সময় $t$-এ কণাটির বেগের সমীকরণ,
> >
> > $$
> > v(t) = \frac{2}{3}t^3 + 5t
> > $$
> >
> > আমরা জানি, অতিক্রান্ত দূরত্ব,
> >
> > $$
> > s = \int_{0}^{2} v\,dt
> > $$
> >
> > $$
> > = \int_{0}^{2} \left(\frac{2}{3}t^3 + 5t\right)dt
> > $$
> >
> > $$
> > = \left[\frac{2}{3} \cdot \frac{t^4}{4} + \frac{5t^2}{2}\right]_{0}^{2}
> > $$
> >
> > $$
> > = \left(\frac{2}{3} \cdot \frac{2^4}{4} + 5 \cdot \frac{2^2}{2}\right) - 0
> > $$
> >
> > $$
> > = \frac{8}{3} + 10
> > $$
> >
> > $$
> > = 2.67 + 10
> > $$
> >
> > $$
> > = \boxed{\enspace 12.67\,\text{m} \enspace}
> > $$

---

## সৃজনশীল গাণিতিক সমস্যা (বাস ধরা সংক্রান্ত)

> [!important] 32: একটি বাস স্থিরাবস্থা হতে $2\,\text{m\,s}^{-2}$ সমত্বরণে চলতে শুরু করল। বাস মিস করায় সাদ বাসের পেছন দরজা হতে $25\,\text{m}$ এবং অনিক পেছন দরজা হতে $30\,\text{m}$ দূর হতে বাস ধরার জন্য $10\,\text{m\,s}^{-1}$ সমবেগে দৌড়াতে শুরু করল।  
> (i) সাদ কতক্ষণ পর বাসে উঠতে পারবে?  
> (ii) "সাদ বাস ধরতে পারলেও অনিক পারবে না" — গাণিতিকভাবে উক্তিটির সত্যতা যাচাই কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Ground road
>   \draw[very thick] (0.4, 1.2) -- (9.4, 1.2);
>
>   % Runner (Saad / Anik)
>   \draw[thick, blue] (1.0, 1.2) -- (1.0, 1.9);
>   \draw[thick, blue] (1.0, 1.75) -- (1.35, 1.85);
>   \fill[blue!30] (1.0, 2.08) circle (0.16);
>   \draw[thick, blue] (1.0, 2.08) circle (0.16);
>   \node[above, blue] at (1.1, 2.3) {$v = 10\,\mathrm{m\,s^{-1}}$};
>
>   % Bus at initial position
>   \fill[teal!20] (3.2, 1.48) rectangle (5.2, 2.48);
>   \draw[thick, teal] (3.2, 1.48) rectangle (5.2, 2.48);
>   \fill[white] (3.65, 1.36) circle (0.15);
>   \draw[thick, black] (3.65, 1.36) circle (0.15);
>   \fill[white] (4.75, 1.36) circle (0.15);
>   \draw[thick, black] (4.75, 1.36) circle (0.15);
>   \node[above, teal] at (4.2, 2.55) {$u = 0,\ a = 2\,\mathrm{m\,s^{-2}}$};
>
>   % Bus after time t
>   \fill[gray!15] (7.2, 1.48) rectangle (9.2, 2.48);
>   \draw[thick, teal] (7.2, 1.48) rectangle (9.2, 2.48);
>   \fill[white] (7.65, 1.36) circle (0.15);
>   \draw[thick, black] (7.65, 1.36) circle (0.15);
>   \fill[white] (8.75, 1.36) circle (0.15);
>   \draw[thick, black] (8.75, 1.36) circle (0.15);
>
>   % Distance x (behind rear door) and s (bus displacement)
>   \draw[<->, thick, red] (1.0, 0.72) -- (3.2, 0.72);
>   \node[below, red] at (2.1, 0.66) {$x$};
>
>   \draw[<->, thick, teal] (3.2, 0.72) -- (7.2, 0.72);
>   \node[below, teal] at (5.2, 0.66) {$s$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > $\Rightarrow$ **(i) সাদ কতক্ষণ পর বাসে উঠতে পারবে তা নির্ণয়:**
> >
> > ধরি, $t$ সময় পর বাসটি $s$ দূরত্ব অতিক্রম করার মুহূর্তে সাদ বাসটি ধরতে পারে।
> >
> > বাসের ক্ষেত্রে (আদিবেগ $u = 0$, ত্বরণ $a = 2\,\text{m\,s}^{-2}$),
> >
> > $$
> > s = ut + \frac{1}{2}at^2
> > $$
> >
> > $$
> > = 0 + \frac{1}{2} \times 2 \times t^2
> > $$
> >
> > $$
> > \Rightarrow s = t^2 \qquad \dots\enspace (i)
> > $$
> >
> > সাদের ক্ষেত্রে (সমবেগ $v = 10\,\text{m\,s}^{-1}$, প্রারম্ভিক দূরত্ব $= 25\,\text{m}$),
> >
> > $$
> > 25 + s = vt
> > $$
> >
> > সমীকরণ $(i)$ হতে $s$-এর মান বসিয়ে পাই,
> >
> > $$
> > 25 + t^2 = 10t
> > $$
> >
> > $$
> > \Rightarrow t^2 - 10t + 25 = 0
> > $$
> >
> > $$
> > \Rightarrow t^2 - 2 \cdot 5 \cdot t + 5^2 = 0
> > $$
> >
> > $$
> > \Rightarrow (t - 5)^2 = 0
> > $$
> >
> > $$
> > \Rightarrow t = \boxed{\enspace 5\,\text{s} \enspace}
> > $$
> >
> > অতএব, সাদ $5\,\text{s}$ পর বাসে উঠতে পারবে।
> >
> > ---
> >
> > $\Rightarrow$ **(ii) অনিক বাস ধরতে পারবে কি না — সত্যতা যাচাই:**
> >
> > **পদ্ধতি ১ (দ্বিঘাত সমীকরণের সাহায্যে):**
> >
> > অনিকের ক্ষেত্রে (প্রারম্ভিক দূরত্ব $= 30\,\text{m}$, সমবেগ $v = 10\,\text{m\,s}^{-1}$),
> >
> > $$
> > 30 + s = 10t
> > $$
> >
> > $$
> > \Rightarrow 30 + t^2 = 10t
> > $$
> >
> > $$
> > \Rightarrow t^2 - 10t + 30 = 0
> > $$
> >
> > দ্বিঘাত সমীকরণের সমাধান সূত্র প্রয়োগ করে পাই,
> >
> > $$
> > t = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
> > $$
> >
> > $$
> > = \frac{-(-10) \pm \sqrt{(-10)^2 - 4 \times 1 \times 30}}{2 \times 1}
> > $$
> >
> > $$
> > = \frac{10 \pm \sqrt{100 - 120}}{2}
> > $$
> >
> > $$
> > = \frac{10 \pm \sqrt{-20}}{2}
> > $$
> >
> > এখানে বর্গমূলের ভেতর ঋণাত্মক সংখ্যা ($\sqrt{-20}$) আসায় $t$-এর কোনো বাস্তব মান নেই (জটিল সংখ্যা, যা বাস্তবে সম্ভব নয়)। তাই অনিক বাসটি ধরতে পারবে না।
> >
> > **পদ্ধতি ২ (বিকল্প — নিশ্চায়ক ব্যবহার করে সর্বোচ্চ দূরত্ব নির্ণয়):**
> >
> > ধরি, অনিক বাসের পেছন দরজা থেকে $x\,\text{m}$ পেছনে আছে। তাহলে,
> >
> > $$
> > s + x = 10t
> > $$
> >
> > $$
> > \Rightarrow t^2 + x = 10t
> > $$
> >
> > $$
> > \Rightarrow t^2 - 10t + x = 0
> > $$
> >
> > $t$-এর মান বাস্তব হতে হলে নিশ্চায়ক $D \ge 0$ হতে হবে।
> >
> > $$
> > b^2 - 4ac \ge 0
> > $$
> >
> > $$
> > \Rightarrow (-10)^2 - 4 \times 1 \times x \ge 0
> > $$
> >
> > $$
> > \Rightarrow 100 - 4x \ge 0
> > $$
> >
> > $$
> > \Rightarrow 4x \le 100
> > $$
> >
> > $$
> > \Rightarrow \boxed{\enspace x \le 25\,\text{m} \enspace}
> > $$
> >
> > অর্থাৎ $10\,\text{m\,s}^{-1}$ সমবেগে দৌড়ে সর্বোচ্চ $25\,\text{m}$ পেছন থেকে বাসটি ধরা সম্ভব। যেহেতু সাদ $25\,\text{m}$ পেছনে ছিল তাই সে বাস ধরতে পারবে, কিন্তু অনিক $30\,\text{m}$ ($> 25\,\text{m}$) পেছনে থাকায় **অনিক বাসটি ধরতে পারবে না।** সুতরাং উক্তিটি সত্য।
## পড়ন্ত বস্তুর সূত্র (Laws of Falling Bodies)

### ১ম সূত্র

> স্থির অবস্থান হতে বিনা বাধায় পড়ন্ত সকল বস্তু সমান সময়ে সমান দূরত্ব অতিক্রম করে।

### ২য় সূত্র

> স্থির অবস্থান হতে বিনা বাধায় পড়ন্ত বস্তুর নির্দিষ্ট মুহূর্তের বেগ ঐ সময়ের সমানুপাতিক।

$$\boxed{\enspace v \propto t \enspace}$$

> [!tip]- Proof: ২য় সূত্র ($v \propto t$)
> আমরা জানি, অভিকর্ষের প্রভাবে নিচের দিকে পড়ন্ত বস্তুর বেগের সমীকরণ,
>
> $$
> v = u + gt
> $$
>
> বস্তুটি স্থির অবস্থান হতে পড়লে আদিবেগ $u = 0$। মান বসিয়ে পাই,
>
> $$
> v = 0 + gt
> $$
>
> $$
> \Rightarrow v = gt
> $$
>
> নির্দিষ্ট স্থানে অভিকর্ষজ ত্বরণ $g$ ধ্রুবক হওয়ায়,
>
> $$
> \boxed{\enspace v \propto t \enspace}
> $$

### ৩য় সূত্র

> স্থির অবস্থান হতে বিনা বাধায় পড়ন্ত বস্তুর অতিক্রান্ত দূরত্ব সময়ের বর্গের সমানুপাতিক।

$$\boxed{\enspace h \propto t^2 \enspace}$$

> [!tip]- Proof: ৩য় সূত্র ($h \propto t^2$)
> আমরা জানি, অভিকর্ষের প্রভাবে নিচের দিকে পড়ন্ত বস্তুর অতিক্রান্ত দূরত্ব,
>
> $$
> h = ut + \frac{1}{2}gt^2
> $$
>
> স্থির অবস্থান হতে পড়লে আদিবেগ $u = 0$। মান বসিয়ে পাই,
>
> $$
> h = 0 + \frac{1}{2}gt^2
> $$
>
> $$
> \Rightarrow h = \frac{1}{2}gt^2
> $$
>
> যেহেতু $\frac{1}{2}g$ একটি ধ্রুবক, তাই
>
> $$
> \boxed{\enspace h \propto t^2 \enspace}
> $$

---

## পড়ন্ত ও নিক্ষিপ্ত বস্তুর গতির সমীকরণ ও চিহ্ন প্রথা

অভিকর্ষের প্রভাবে উল্লম্ব গতির সাধারণ সমীকরণসমূহ:

$$v = u \pm gt, \qquad h = ut \pm \frac{1}{2}gt^2, \qquad v^2 = u^2 \pm 2gh$$

> [!note] চিহ্ন প্রথার সার্বজনীন নিয়ম (Sign Convention)
> নিক্ষেপ বিন্দুকে মূলবিন্দু ($h = 0$) ধরে **উপরের দিককে ধনাত্মক ($+$)** এবং **নিচের দিককে ঋণাত্মক ($-$)** ধরলে সকল সূত্র নির্ভুলভাবে প্রয়োগ করা যায়:
> - অভিকর্ষজ ত্বরণ $g$ সর্বদা নিচের দিকে ক্রিয়াশীল বলে এর চিহ্ন সর্বদা **$-g$**।
> - বেগ ($u, v$) উপরের দিকে হলে **$+$** এবং নিচের দিকে হলে **$-$**।
> - অবস্থান/সরণ ($h$) নিক্ষেপ বিন্দুর উপরে হলে **$+h$** এবং নিক্ষেপ বিন্দুর নিচে হলে **$-h$**।

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Type 1: Thrown downward
  \draw[thick] (0.5, 3.8) -- (1.8, 3.8);
  \draw[thick] (1.8, 3.8) -- (1.8, 1.0);
  \draw[thick] (0.5, 1.0) -- (2.8, 1.0);
  \fill[blue] (2.1, 3.8) circle (0.11);
  \draw[->, very thick, blue] (2.1, 3.65) -- (2.1, 2.75);
  \node[right, blue] at (2.15, 3.2) {$-u$};
  \draw[dashed, gray] (2.1, 2.75) -- (2.1, 1.0);
  \draw[<->, thick, teal] (1.2, 1.0) -- (1.2, 3.8);
  \node[left, teal] at (1.15, 2.4) {$-h$};
  \node at (1.65, 0.2) {$\mathrm{Type\ 1:\ Downward}$};

  % Type 2: Thrown vertically upward from ground
  \draw[thick] (3.9, 1.0) -- (6.3, 1.0);
  \fill[blue] (4.8, 1.12) circle (0.11);
  \draw[->, very thick, blue] (4.8, 1.25) -- (4.8, 2.25);
  \node[left, blue] at (4.72, 1.75) {$+u$};
  \draw[very thick, teal] (4.8, 2.25) -- (4.8, 3.65) arc (180:0:0.35) -- (5.5, 1.15);
  \fill[red] (5.15, 4.0) circle (0.09);
  \node[above, red] at (5.15, 4.08) {$v = 0$};
  \draw[->, thick, red] (5.5, 2.6) -- (5.5, 1.9);
  \node[right, red] at (5.55, 2.25) {$-v$};
  \node at (5.1, 0.2) {$\mathrm{Type\ 2:\ Upward}$};

  % Type 3: Thrown upward from height, lands below
  \draw[thick] (7.4, 2.6) -- (8.5, 2.6);
  \draw[thick] (8.5, 2.6) -- (8.5, 1.0);
  \draw[thick] (7.4, 1.0) -- (9.8, 1.0);
  \fill[blue] (8.8, 2.72) circle (0.11);
  \draw[->, very thick, blue] (8.8, 2.85) -- (8.8, 3.65);
  \node[left, blue] at (8.75, 3.3) {$+u$};
  \draw[very thick, orange] (8.8, 3.65) arc (180:0:0.35) -- (9.5, 1.05);
  \fill[red] (9.15, 4.0) circle (0.09);
  \node[above, red] at (9.15, 4.08) {$v = 0$};
  \draw[<->, thick, teal] (8.0, 1.0) -- (8.0, 2.6);
  \node[left, teal] at (7.95, 1.8) {$-h$};
  \node at (8.6, 0.2) {$\mathrm{Type\ 3:\ Below\ Start}$};
\end{tikzpicture}
\end{document}
```

### তিনটি ধরন ও প্রয়োজনীয় সমীকরণ

| ধরন (Type) | গতির বিবরণ | বেগের সমীকরণ | সরণের সমীকরণ |
| :--- | :--- | :--- | :--- |
| **Type 1** | উপর থেকে নিচে নিক্ষেপ | $$-v = -u - gt \implies v = u + gt$$ | $$-h = -ut - \frac{1}{2}gt^2 \implies h = ut + \frac{1}{2}gt^2$$ |
| **Type 2** | নিচ থেকে খাড়া উপরে নিক্ষেপ (সর্বোচ্চ উচ্চতার আগে ও পরে) | $$v = +u - gt$$ | $$h = +ut - \frac{1}{2}gt^2$$ |
| **Type 3** | নির্দিষ্ট উচ্চতা থেকে খাড়া উপরে নিক্ষেপ (নিক্ষেপ বিন্দুর নিচে পৌঁছাবে) | $$v = +u - gt$$ | $$-h = +ut - \frac{1}{2}gt^2$$ |

---

### খাড়া উপরে নিক্ষিপ্ত বস্তুর গুরুত্বপূর্ণ সূত্রসমূহ

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Ground
  \draw[very thick] (1.4, 1.0) -- (7.6, 1.0);

  % Ascent and descent path
  \fill[blue] (3.6, 1.12) circle (0.12);
  \draw[->, very thick, blue] (3.6, 1.25) -- (3.6, 3.9);
  \draw[very thick, blue] (3.6, 3.9) arc (180:0:0.75);
  \draw[->, very thick, red] (5.1, 3.9) -- (5.1, 1.18);

  % Highest point
  \fill[red] (4.35, 4.65) circle (0.11);
  \node[above, red] at (4.35, 4.78) {$\mathrm{Highest\ Point:}\ v = 0$};

  % Initial velocity
  \node[below, blue] at (3.6, 0.85) {$u\ (t = 0)$};
  \node[below, red] at (5.1, 0.85) {$t = T = \frac{2u}{g}$};

  % Ascent time and max height labels
  \node[left, blue] at (3.45, 2.6) {$t = \frac{u}{g}$};
  \draw[<->, thick, teal] (6.3, 1.0) -- (6.3, 4.65);
  \node[right, teal] at (6.4, 2.82) {$h_{\max} = \frac{u^2}{2g}$};
  \draw[dashed, gray] (4.35, 4.65) -- (6.5, 4.65);
\end{tikzpicture}
\end{document}
```

#### ১. সর্বোচ্চ উচ্চতা ($h_{\max}$)

$$\boxed{\enspace h_{\max} = \frac{u^2}{2g} \enspace}$$

> [!tip]- Proof: সর্বোচ্চ উচ্চতা ($h_{\max} = \frac{u^2}{2g}$)
> কোনো বস্তুকে $u$ আদিবেগে খাড়া উপরের দিকে নিক্ষেপ করলে সর্বোচ্চ উচ্চতায় এর শেষবেগ $v = 0$ হয়।
>
> আমরা জানি,
>
> $$
> v^2 = u^2 - 2gh_{\max}
> $$
>
> মান বসিয়ে পাই,
>
> $$
> 0^2 = u^2 - 2gh_{\max}
> $$
>
> $$
> \Rightarrow 2gh_{\max} = u^2
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace h_{\max} = \frac{u^2}{2g} \enspace}
> $$

#### ২. সর্বোচ্চ উচ্চতায় উঠতে প্রয়োজনীয় সময় ($t$)

$$\boxed{\enspace t = \frac{u}{g} \enspace}$$

> [!tip]- Proof: উত্থানকাল ($t = \frac{u}{g}$)
> সর্বোচ্চ উচ্চতায় বস্তুটির শেষবেগ $v = 0$।
>
> আমরা জানি,
>
> $$
> v = u - gt
> $$
>
> মান বসিয়ে পাই,
>
> $$
> 0 = u - gt
> $$
>
> $$
> \Rightarrow gt = u
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace t = \frac{u}{g} \enspace}
> $$

#### ৩. উড্ডয়নকাল বা বিচরণকাল ($T$)

> খাড়া উপরের দিকে নিক্ষিপ্ত কোনো বস্তু শূন্যে বিচরণ করে পুনরায় নিক্ষেপ বিন্দুতে (ভূমিতে) ফিরে আসতে মোট যে সময় নেয়, তাকে **উড্ডয়নকাল বা বিচরণকাল ($T$)** বলে।

$$\boxed{\enspace T = \frac{2u}{g} \enspace}$$

> [!tip]- Proof: উড্ডয়নকাল ($T = \frac{2u}{g}$)
> বস্তুটি নিক্ষেপ বিন্দু থেকে উপরে উঠে পুনরায় নিক্ষেপ বিন্দুতে ফিরে এলে মোট উল্লম্ব সরণ $h = 0$ এবং মোট সময় $t = T$।
>
> আমরা জানি,
>
> $$
> h = ut - \frac{1}{2}gt^2
> $$
>
> মান বসিয়ে পাই,
>
> $$
> 0 = uT - \frac{1}{2}gT^2
> $$
>
> $$
> \Rightarrow T\left(u - \frac{1}{2}gT\right) = 0
> $$
>
> সুতরাং, $T = 0$ (নিক্ষেপের প্রারম্ভিক মুহূর্ত) অথবা,
>
> $$
> u - \frac{1}{2}gT = 0
> $$
>
> $$
> \Rightarrow \frac{1}{2}gT = u
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace T = \frac{2u}{g} \enspace}
> $$

---

## পড়ন্ত ও নিক্ষিপ্ত বস্তু বিষয়ক গাণিতিক সমস্যাবলি

> [!important] 33: একটি বস্তুকে খাড়া উপরের দিকে $98\,\text{m\,s}^{-1}$ বেগে নিক্ষেপ করা হলো। দেখাও যে, $3\,\text{s}$ এবং $17\,\text{s}$-এ বস্তুর বেগের মান সমান এবং বিপরীতমুখী।
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > আদিবেগ, $u = +98\,\text{m\,s}^{-1}$ (উপরের দিকে)  
> > অভিকর্ষজ ত্বরণ, $g = 9.8\,\text{m\,s}^{-2}$
> >
> > ---
> >
> > $\Rightarrow$ **$t = 3\,\text{s}$ সময়ে বস্তুর বেগ:**
> >
> > আমরা জানি,
> >
> > $$
> > v_1 = +u - gt
> > $$
> >
> > $$
> > = +98 - 9.8 \times 3
> > $$
> >
> > $$
> > = 98 - 29.4
> > $$
> >
> > $$
> > = +68.6\,\text{m\,s}^{-1} \quad (\text{উপরের দিকে})
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **$t = 17\,\text{s}$ সময়ে বস্তুর বেগ:**
> >
> > $$
> > v_2 = +u - gt
> > $$
> >
> > $$
> > = +98 - 9.8 \times 17
> > $$
> >
> > $$
> > = 98 - 166.6
> > $$
> >
> > $$
> > = -68.6\,\text{m\,s}^{-1} \quad (\text{নিচের দিকে})
> > $$
> >
> > যেহেতু $|v_1| = |v_2| = 68.6\,\text{m\,s}^{-1}$ কিন্তু $v_1$ ধনাত্মক ও $v_2$ ঋণাত্মক, অতএব $3\,\text{s}$ এবং $17\,\text{s}$-এ বস্তুর বেগের মান সমান এবং বিপরীতমুখী। **(দেখানো হলো)**

> [!important] 34: $10\,\text{m}$ উচ্চতা হতে একটি বস্তুকে $20\,\text{m\,s}^{-1}$ বেগে খাড়া উপরে নিক্ষেপ করা হলো। ভূমিতে পড়তে কত সময় লাগবে?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Tower of height 10 m
>   \fill[gray!15] (1.6, 0.8) rectangle (3.2, 2.6);
>   \draw[thick] (1.6, 0.8) rectangle (3.2, 2.6);
>   \draw[very thick] (0.8, 0.8) -- (6.2, 0.8);
>
>   % Height label
>   \draw[<->, thick, teal] (1.2, 0.8) -- (1.2, 2.6);
>   \node[left, teal] at (1.15, 1.7) {$h = 10\,\mathrm{m}$};
>
>   % Trajectory: thrown upward then lands on ground
>   \fill[blue] (3.45, 2.72) circle (0.11);
>   \draw[->, very thick, blue] (3.45, 2.85) -- (3.45, 3.85);
>   \node[left, blue] at (3.35, 3.45) {$u = +20\,\mathrm{m\,s^{-1}}$};
>   \draw[very thick, red] (3.45, 3.85) arc (180:0:0.45) -- (4.35, 0.88);
>   \node[right, red] at (4.45, 1.8) {$t = ?$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > আদিবেগ, $u = +20\,\text{m\,s}^{-1}$ (উপরের দিকে)  
> > নিক্ষেপ বিন্দু হতে ভূমির সরণ, $-h = -10\,\text{m}$ (নিচের দিকে)  
> > অভিকর্ষজ ত্বরণ, $g = 9.8\,\text{m\,s}^{-2}$
> >
> > আমরা জানি,
> >
> > $$
> > -h = +ut - \frac{1}{2}gt^2
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > -10 = 20t - \frac{1}{2} \times 9.8 \times t^2
> > $$
> >
> > $$
> > \Rightarrow -10 = 20t - 4.9t^2
> > $$
> >
> > $$
> > \Rightarrow 4.9t^2 - 20t - 10 = 0
> > $$
> >
> > দ্বিঘাত সূত্র প্রয়োগ করে পাই,
> >
> > $$
> > t = \frac{-(-20) \pm \sqrt{(-20)^2 - 4 \times 4.9 \times (-10)}}{2 \times 4.9}
> > $$
> >
> > $$
> > = \frac{20 \pm \sqrt{400 + 196}}{9.8}
> > $$
> >
> > $$
> > = \frac{20 \pm \sqrt{596}}{9.8}
> > $$
> >
> > $$
> > = \frac{20 \pm 24.413}{9.8}
> > $$
> >
> > সুতরাং, $t_1 = 4.532\,\text{s}$ অথবা $t_2 = -0.4503\,\text{s}$।
> >
> > যেহেতু সময় ঋণাত্মক হতে পারে না ($t_2$ পরিত্যাজ্য), অতএব ভূমিতে পড়তে সময় লাগবে,
> >
> > $$
> > t = \boxed{\enspace 4.532\,\text{s} \enspace}
> > $$

> [!important] 35: $10\,\text{m}$ উচ্চতা হতে একটি বস্তুকে $20\,\text{m\,s}^{-1}$ বেগে খাড়া নিচে নিক্ষেপ করা হলো। ভূমিতে পৌঁছাতে কত সময় লাগবে?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Tower of height 10 m
>   \fill[gray!15] (1.6, 0.8) rectangle (3.2, 3.0);
>   \draw[thick] (1.6, 0.8) rectangle (3.2, 3.0);
>   \draw[very thick] (0.8, 0.8) -- (5.8, 0.8);
>
>   \draw[<->, thick, teal] (1.2, 0.8) -- (1.2, 3.0);
>   \node[left, teal] at (1.15, 1.9) {$h = 10\,\mathrm{m}$};
>
>   % Downward throw
>   \fill[blue] (3.6, 3.0) circle (0.11);
>   \draw[->, very thick, blue] (3.6, 2.88) -- (3.6, 1.8);
>   \draw[dashed, very thick, red] (3.6, 1.8) -- (3.6, 0.85);
>   \node[right, blue] at (3.7, 2.4) {$u = -20\,\mathrm{m\,s^{-1}}$};
>   \node[right, red] at (3.7, 1.35) {$t = ?$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > আদিবেগ, $-u = -20\,\text{m\,s}^{-1}$ (নিচের দিকে)  
> > সরণ, $-h = -10\,\text{m}$ (নিচের দিকে)  
> > অভিকর্ষজ ত্বরণ, $g = 9.8\,\text{m\,s}^{-2}$
> >
> > আমরা জানি,
> >
> > $$
> > -h = -ut - \frac{1}{2}gt^2
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > -10 = -20t - 4.9t^2
> > $$
> >
> > $$
> > \Rightarrow 4.9t^2 + 20t - 10 = 0
> > $$
> >
> > দ্বিঘাত সূত্র প্রয়োগ করে পাই,
> >
> > $$
> > t = \frac{-20 \pm \sqrt{(20)^2 - 4 \times 4.9 \times (-10)}}{2 \times 4.9}
> > $$
> >
> > $$
> > = \frac{-20 \pm 24.413}{9.8}
> > $$
> >
> > সুতরাং, $t_1 = 0.4503\,\text{s}$ অথবা $t_2 = -4.532\,\text{s}$।
> >
> > সময় ঋণাত্মক হতে পারে না বলে $t_2$ গ্রহণযোগ্য নয়। অতএব ভূমিতে পৌঁছাতে সময় লাগবে,
> >
> > $$
> > t = \boxed{\enspace 0.4503\,\text{s} \enspace}
> > $$

> [!important] 36: একটি বস্তুকে $200\,\text{m}$ উচ্চতা থেকে মুক্তভাবে ফেলে দেওয়া হলো। একই মুহূর্তে আর একটি বস্তুকে ভূমি থেকে $50\,\text{m\,s}^{-1}$ বেগে খাড়া উপরের দিকে নিক্ষেপ করা হলো। বস্তুদ্বয় কখন এবং কোথায় মিলিত হবে?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Tower and ground
>   \draw[thick] (1.2, 4.6) -- (2.6, 4.6) -- (2.6, 0.8);
>   \draw[very thick] (0.8, 0.8) -- (6.2, 0.8);
>   \node[left] at (2.5, 2.7) {$200\,\mathrm{m}$};
>
>   % Top ball (dropped)
>   \fill[blue!35] (3.3, 4.6) circle (0.14);
>   \draw[thick, blue] (3.3, 4.6) circle (0.14);
>   \node[above, blue] at (3.3, 4.78) {$u_1 = 0$};
>   \draw[->, thick, blue] (3.3, 4.4) -- (3.3, 3.6);
>
>   % Meeting point
>   \fill[blue!35] (3.3, 2.9) circle (0.12);
>   \draw[thick, blue] (3.3, 2.9) circle (0.12);
>   \fill[red!35] (3.65, 2.9) circle (0.12);
>   \draw[thick, red] (3.65, 2.9) circle (0.12);
>
>   % Bottom ball (thrown up)
>   \fill[red!35] (3.65, 0.94) circle (0.14);
>   \draw[thick, red] (3.65, 0.94) circle (0.14);
>   \draw[->, thick, red] (3.65, 1.12) -- (3.65, 1.85);
>   \node[below, red] at (3.65, 0.72) {$u_2 = 50\,\mathrm{m\,s^{-1}}$};
>
>   % Distance annotations
>   \draw[<->, thick, blue] (4.3, 2.9) -- (4.3, 4.6);
>   \node[right, blue] at (4.35, 3.75) {$x\ (\mathrm{in\ time}\ t)$};
>
>   \draw[<->, thick, red] (4.3, 0.8) -- (4.3, 2.9);
>   \node[right, red] at (4.35, 1.85) {$(200 - x)\ (\mathrm{in\ time}\ t)$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > ধরি, $t$ সময় পর উপর থেকে $x$ দূরত্ব নিচে (অর্থাৎ ভূমি থেকে $(200 - x)$ উচ্চতায়) বস্তুদ্বয় মিলিত হবে।
> >
> > ---
> >
> > $\Rightarrow$ **উপর থেকে ফেলে দেওয়া বস্তুর ক্ষেত্রে ($u_1 = 0$, নিচের দিকে সরণ $-x$):**
> >
> > $$
> > -x = u_1 t - \frac{1}{2}gt^2
> > $$
> >
> > $$
> > \Rightarrow -x = 0 - \frac{1}{2}gt^2
> > $$
> >
> > $$
> > \Rightarrow x = \frac{1}{2}gt^2 \qquad \dots\enspace (i)
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **ভূমি থেকে নিক্ষিপ্ত বস্তুর ক্ষেত্রে ($u_2 = 50\,\text{m\,s}^{-1}$, উপরের দিকে সরণ $+(200 - x)$):**
> >
> > $$
> > +(200 - x) = +u_2 t - \frac{1}{2}gt^2
> > $$
> >
> > সমীকরণ $(i)$ হতে $\frac{1}{2}gt^2 = x$ বসিয়ে পাই,
> >
> > $$
> > 200 - x = u_2 t - x
> > $$
> >
> > $$
> > \Rightarrow 200 = 50t
> > $$
> >
> > $$
> > \Rightarrow t = \frac{200}{50}
> > $$
> >
> > $$
> > \Rightarrow t = \boxed{\enspace 4\,\text{s} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **মিলিত হওয়ার অবস্থান নির্ণয়:**
> >
> > সমীকরণ $(i)$-এ $t = 4\,\text{s}$ বসিয়ে পাই,
> >
> > $$
> > x = \frac{1}{2} \times 9.8 \times (4)^2
> > $$
> >
> > $$
> > = 4.9 \times 16
> > $$
> >
> > $$
> > = 78.4\,\text{m}
> > $$
> >
> > সুতরাং, ভূমি থেকে মিলনস্থলের উচ্চতা,
> >
> > $$
> > h = 200 - 78.4
> > $$
> >
> > $$
> > = \boxed{\enspace 121.6\,\text{m} \enspace}
> > $$
> >
> > অতএব, যাত্রা শুরুর **$4\,\text{s}$ পর ভূমি থেকে $121.6\,\text{m}$ উপরে** বস্তুদ্বয় মিলিত হবে।

> [!note] MCQ শর্টকাট (মিলিত হওয়ার সময়)
> একটি বস্তুকে $h$ উচ্চতা থেকে স্থিরাবস্থায় ছেড়ে দেওয়ার সাথে সাথে নিচ থেকে অপর একটি বস্তুকে $u$ বেগে খাড়া উপরে নিক্ষেপ করলে, বস্তুদ্বয়ের মিলিত হওয়ার সময়:
>
> $$\boxed{\enspace t = \frac{\text{মোট দূরত্ব }(h)}{\text{নিক্ষেপ বেগ }(u)} \enspace}$$

> [!important] 37: $44.1\,\text{m}$ গভীর একটি কূপে একটি পাথর মুক্তভাবে ছেড়ে দেওয়া হলো। কূপের মধ্যে শব্দের বেগ $340\,\text{m\,s}^{-1}$ হলে, পাথর ছাড়ার মুহূর্ত থেকে এটি পানিতে পতনের শব্দ শুনতে মোট অতিক্রান্ত সময় কত?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Well walls
>   \draw[very thick] (2.4, 4.2) -- (2.4, 0.8) -- (5.0, 0.8) -- (5.0, 4.2);
>   \draw[thick] (1.4, 4.2) -- (2.4, 4.2);
>   \draw[thick] (5.0, 4.2) -- (6.0, 4.2);
>
>   % Water level at bottom
>   \fill[blue!15] (2.4, 0.8) rectangle (5.0, 1.3);
>   \draw[thick, blue] (2.4, 1.3) -- (5.0, 1.3);
>   \node[blue] at (3.7, 1.05) {$\mathrm{Water}$};
>
>   % Stone falling down
>   \fill[black] (3.3, 4.2) circle (0.11);
>   \node[above] at (3.3, 4.35) {$u = 0$};
>   \draw[->, very thick, blue] (3.3, 4.0) -- (3.3, 1.45);
>   \node[left, blue] at (3.25, 2.75) {$t_1$};
>
>   % Sound going up
>   \draw[->, very thick, red, dashed] (4.1, 1.45) -- (4.1, 4.1);
>   \node[right, red] at (4.15, 2.75) {$t_2\ (v_s)$};
>
>   % Depth dimension
>   \draw[<->, thick, teal] (5.6, 1.3) -- (5.6, 4.2);
>   \node[right, teal] at (5.65, 2.75) {$h = 44.1\,\mathrm{m}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > কূপের গভীরতা, $h = 44.1\,\text{m}$  
> > পাথরের আদিবেগ, $u = 0\,\text{m\,s}^{-1}$  
> > শব্দের বেগ, $v = 340\,\text{m\,s}^{-1}$
> >
> > ---
> >
> > $\Rightarrow$ **পাথরটি পানিতে পৌঁছাতে সময় ($t_1$) নির্ণয়:**
> >
> > আমরা জানি,
> >
> > $$
> > -h = ut_1 - \frac{1}{2}gt_1^2
> > $$
> >
> > $$
> > \Rightarrow h = \frac{1}{2}gt_1^2
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > 44.1 = 4.9t_1^2
> > $$
> >
> > $$
> > \Rightarrow t_1^2 = \frac{44.1}{4.9} = 9
> > $$
> >
> > $$
> > \Rightarrow t_1 = 3\,\text{s}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **পানি থেকে শব্দ কূপের মুখে পৌঁছাতে সময় ($t_2$) নির্ণয়:**
> >
> > শব্দের বেগ সুষম হওয়ায়,
> >
> > $$
> > h = vt_2
> > $$
> >
> > $$
> > \Rightarrow 44.1 = 340t_2
> > $$
> >
> > $$
> > \Rightarrow t_2 = \frac{44.1}{340}
> > $$
> >
> > $$
> > \Rightarrow t_2 \approx 0.13\,\text{s}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **শব্দ শুনতে মোট সময় ($t$) নির্ণয়:**
> >
> > $$
> > t = t_1 + t_2
> > $$
> >
> > $$
> > = 3 + 0.13
> > $$
> >
> > $$
> > = \boxed{\enspace 3.13\,\text{s} \enspace}
> > $$

---

## অনুশীলনী (Homeworks — পড়ন্ত ও নিক্ষিপ্ত বস্তু)

> [!important] 38: দুটি বস্তুকে একই সাথে যথাক্রমে $122.5\,\text{m}$ এবং $200\,\text{m}$ উচ্চতা থেকে স্থিরাবস্থায় মুক্তভাবে ফেলে দেওয়া হলো। ১ম বস্তুটি ভূমিতে পৌঁছানোর মুহূর্তে ২য় বস্তুটির ভূমি হতে উচ্চতা এবং বেগ নির্ণয় কর।
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > ১ম বস্তুর উচ্চতা, $h_1 = 122.5\,\text{m}$  
> > ২য় বস্তুর উচ্চতা, $h_2 = 200\,\text{m}$  
> > উভয় বস্তুর আদিবেগ, $u = 0\,\text{m\,s}^{-1}$
> >
> > ---
> >
> > $\Rightarrow$ **১ম বস্তুটি ভূমিতে পৌঁছাতে প্রয়োজনীয় সময় ($t$) নির্ণয়:**
> >
> > $$
> > h_1 = ut + \frac{1}{2}gt^2
> > $$
> >
> > $$
> > \Rightarrow 122.5 = 0 + \frac{1}{2} \times 9.8 \times t^2
> > $$
> >
> > $$
> > \Rightarrow 4.9t^2 = 122.5
> > $$
> >
> > $$
> > \Rightarrow t^2 = \frac{122.5}{4.9} = 25
> > $$
> >
> > $$
> > \Rightarrow t = 5\,\text{s}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **ঐ সময়ে ($t = 5\,\text{s}$) ২য় বস্তুর ভূমি হতে উচ্চতা ($x$) ও বেগ ($v$) নির্ণয়:**
> >
> > ধরি, $t = 5\,\text{s}$ পর ২য় বস্তুটি ভূমি থেকে $x$ উচ্চতায় থাকে। তাহলে এটি উপর থেকে $(h_2 - x)$ দূরত্ব অতিক্রম করেছে।
> >
> > $$
> > h_2 - x = ut + \frac{1}{2}gt^2
> > $$
> >
> > $$
> > \Rightarrow 200 - x = 0 + 4.9 \times 5^2
> > $$
> >
> > $$
> > \Rightarrow 200 - x = 122.5
> > $$
> >
> > $$
> > \Rightarrow x = 200 - 122.5
> > $$
> >
> > $$
> > = \boxed{\enspace 77.5\,\text{m} \enspace}
> > $$
> >
> > এবং $t = 5\,\text{s}$ পর ২য় বস্তুটির বেগ,
> >
> > $$
> > v = u + gt
> > $$
> >
> > $$
> > = 0 + 9.8 \times 5
> > $$
> >
> > $$
> > = \boxed{\enspace 49\,\text{m\,s}^{-1} \enspace}
> > $$

> [!important] 39: একটি পাথরকে কোনো উচ্চতা থেকে স্থিরাবস্থায় ফেলে দিলে এটি ভূমিতে পড়তে $5\,\text{s}$ সময় নেয়। পতনের $3\,\text{s}$ পর পাথরটিকে ক্ষণিকের জন্য থামিয়ে দিয়ে পুনরায় মুক্তভাবে ছেড়ে দিলে বাকি পথ অতিক্রম করতে এর কত সময় লাগবে?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > আদিবেগ, $u = 0\,\text{m\,s}^{-1}$  
> > সম্পূর্ণ পথ পড়তে সময়, $t_1 = 5\,\text{s}$
> >
> > মোট উচ্চতা,
> >
> > $$
> > h = ut_1 + \frac{1}{2}gt_1^2
> > $$
> >
> > $$
> > = 0 + \frac{1}{2} \times 9.8 \times 5^2
> > $$
> >
> > $$
> > = 122.5\,\text{m}
> > $$
> >
> > আবার, প্রথম $t_2 = 3\,\text{s}$-এ অতিক্রান্ত দূরত্ব,
> >
> > $$
> > x = ut_2 + \frac{1}{2}gt_2^2
> > $$
> >
> > $$
> > = 0 + \frac{1}{2} \times 9.8 \times 3^2
> > $$
> >
> > $$
> > = 44.1\,\text{m}
> > $$
> >
> > ধরি, বাকি দূরত্ব $(h - x)$ স্থিরাবস্থা থেকে অতিক্রম করতে সময় লাগে $t$।
> >
> > $$
> > h - x = \frac{1}{2}gt^2
> > $$
> >
> > $$
> > \Rightarrow 122.5 - 44.1 = \frac{1}{2} \times 9.8 \times t^2
> > $$
> >
> > $$
> > \Rightarrow 78.4 = 4.9t^2
> > $$
> >
> > $$
> > \Rightarrow t^2 = \frac{78.4}{4.9} = 16
> > $$
> >
> > $$
> > \Rightarrow t = \boxed{\enspace 4\,\text{s} \enspace}
> > $$

> [!important] 40: একজন প্যারাসুট আরোহী বিমান থেকে লাফ দিয়ে প্রথমে $50\,\text{m}$ বিনা বাধায় মুক্তভাবে নিচে পড়ে। এরপর প্যারাসুট খুললে তার $2\,\text{m\,s}^{-2}$ সমমন্দন সৃষ্টি হয় এবং সে $3\,\text{m\,s}^{-1}$ বেগে নিরাপদে ভূমিতে অবতরণ করে। আরোহী ভূমি থেকে কত উচ্চতায় বিমান থেকে মুক্ত হয়েছিল?
>
> > [!tip]- Solution
> >
> > $\Rightarrow$ **মুক্তভাবে $h = 50\,\text{m}$ অতিক্রম করার পর বেগ ($v_1$) নির্ণয়:**
> >
> > $$
> > v_1^2 = u^2 + 2gh
> > $$
> >
> > $$
> > \Rightarrow v_1^2 = 0^2 + 2 \times 9.8 \times 50
> > $$
> >
> > $$
> > \Rightarrow v_1^2 = 980
> > $$
> >
> > $$
> > \Rightarrow v_1 = 31.305\,\text{m\,s}^{-1}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **প্যারাসুট খোলার পর অতিক্রান্ত দূরত্ব ($x$) নির্ণয়:**
> >
> > এখানে, আদিবেগ $u' = 31.305\,\text{m\,s}^{-1}$, শেষবেগ $v = 3\,\text{m\,s}^{-1}$, মন্দন $a = 2\,\text{m\,s}^{-2}$।
> >
> > $$
> > v^2 = u'^2 - 2ax
> > $$
> >
> > $$
> > \Rightarrow 3^2 = (31.305)^2 - 2 \times 2 \times x
> > $$
> >
> > $$
> > \Rightarrow 9 = 980 - 4x
> > $$
> >
> > $$
> > \Rightarrow 4x = 980 - 9 = 971
> > $$
> >
> > $$
> > \Rightarrow x = \frac{971}{4} = 242.75\,\text{m}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **মোট উচ্চতা নির্ণয়:**
> >
> > আরোহী ভূমি হতে যে উচ্চতায় মুক্ত হয়েছিল,
> >
> > $$
> > H = 50 + 242.75
> > $$
> >
> > $$
> > = \boxed{\enspace 292.75\,\text{m} \enspace}
> > $$

> [!important] 41: পানির পৃষ্ঠ থেকে $10\,\text{m}$ উঁচু একটি ব্রিজের ওপর দাঁড়িয়ে একজন লোক একটি বলকে $20\,\text{m\,s}^{-1}$ বেগে খাড়া উপরের দিকে নিক্ষেপ করল।  
> (i) পানির পৃষ্ঠ থেকে বলটির সর্বোচ্চ উচ্চতা কত?  
> (ii) নিক্ষেপের $3\,\text{s}$ এবং $4.2\,\text{s}$ পর বলটির অবস্থান নির্ণয় কর।  
> (iii) নিক্ষেপের কত সময় পর বলটি পানির তল স্পর্শ করবে?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Bridge pier and deck
>   \fill[gray!15] (1.2, 0.8) rectangle (3.4, 2.5);
>   \draw[thick] (1.2, 2.5) -- (3.4, 2.5) -- (3.4, 0.8);
>
>   % Water surface
>   \draw[very thick, blue] (0.6, 0.8) -- (6.8, 0.8);
>   \node[below, blue] at (5.4, 0.72) {$\mathrm{Water\ Surface}$};
>
>   % Person standing on bridge
>   \draw[thick] (3.1, 2.5) -- (3.1, 3.05);
>   \fill[gray!30] (3.1, 3.2) circle (0.14);
>   \draw[thick] (3.1, 3.2) circle (0.14);
>
>   % Ball thrown upward and falling into water
>   \draw[->, very thick, red] (3.55, 3.15) .. controls (3.85, 4.45) and (4.55, 4.45) .. (4.85, 3.15);
>   \draw[->, very thick, red] (4.85, 3.15) -- (4.85, 0.88);
>
>   % Height annotations
>   \draw[<->, thick, teal] (2.3, 0.8) -- (2.3, 2.5);
>   \node[left, teal] at (2.25, 1.65) {$10\,\mathrm{m}$};
>
>   \draw[dashed, gray] (3.4, 2.5) -- (5.5, 2.5);
>   \draw[<->, thick, blue] (5.5, 2.5) -- (5.5, 4.12);
>   \node[right, blue] at (5.55, 3.31) {$H = 20.408\,\mathrm{m}$};
>   \draw[dashed, gray] (4.2, 4.12) -- (5.6, 4.12);
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > বলের আদিবেগ, $u = 20\,\text{m\,s}^{-1}$  
> > পানির পৃষ্ঠ হতে ব্রিজের উচ্চতা, $h_0 = 10\,\text{m}$
> >
> > ---
> >
> > $\Rightarrow$ **(i) পানির পৃষ্ঠ থেকে সর্বোচ্চ উচ্চতা নির্ণয়:**
> >
> > ব্রিজের সাপেক্ষে সর্বোচ্চ উচ্চতা,
> >
> > $$
> > H = \frac{u^2}{2g}
> > $$
> >
> > $$
> > = \frac{(20)^2}{2 \times 9.8}
> > $$
> >
> > $$
> > = \frac{400}{19.6} = 20.408\,\text{m}
> > $$
> >
> > অতএব, পানির পৃষ্ঠ থেকে সর্বোচ্চ উচ্চতা,
> >
> > $$
> > H_{\text{total}} = 20.408 + 10
> > $$
> >
> > $$
> > = \boxed{\enspace 30.408\,\text{m} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ii) $3\,\text{s}$ এবং $4.2\,\text{s}$ পর বলটির অবস্থান নির্ণয়:**
> >
> > $t = 3\,\text{s}$ পর ব্রিজের সাপেক্ষে বলটির অবস্থান,
> >
> > $$
> > h_1 = ut - \frac{1}{2}gt^2
> > $$
> >
> > $$
> > = 20 \times 3 - \frac{1}{2} \times 9.8 \times 3^2
> > $$
> >
> > $$
> > = 60 - 44.1
> > $$
> >
> > $$
> > = \boxed{\enspace +15.9\,\text{m} \enspace} \quad (\text{ব্রিজের } 15.9\,\text{m}\text{ উপরের দিকে})
> > $$
> >
> > $t = 4.2\,\text{s}$ পর ব্রিজের সাপেক্ষে বলটির অবস্থান,
> >
> > $$
> > h_2 = 20 \times 4.2 - \frac{1}{2} \times 9.8 \times (4.2)^2
> > $$
> >
> > $$
> > = 84 - 86.436
> > $$
> >
> > $$
> > = \boxed{\enspace -2.436\,\text{m} \enspace} \quad (\text{ব্রিজের } 2.436\,\text{m}\text{ নিচের দিকে})
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(iii) পানির তল স্পর্শ করতে প্রয়োজনীয় সময় ($t$) নির্ণয়:**
> >
> > পানির তল ব্রিজ হতে $10\,\text{m}$ নিচে অবস্থিত বলে সরণ $-h = -10\,\text{m}$।
> >
> > $$
> > -h = ut - \frac{1}{2}gt^2
> > $$
> >
> > $$
> > \Rightarrow -10 = 20t - \frac{1}{2} \times 9.8 \times t^2
> > $$
> >
> > $$
> > \Rightarrow 4.9t^2 - 20t - 10 = 0
> > $$
> >
> > সমীকরণটি সমাধান করে ধনাত্মক মানটি নিয়ে পাই,
> >
> > $$
> > t = \boxed{\enspace 4.53\,\text{s} \enspace}
> > $$

> [!important] 42: একটি বেলুন $5\,\text{m\,s}^{-1}$ সমবেগে খাড়া উপরের দিকে উঠছে। ভূমি থেকে যাত্রা শুরুর $10\,\text{s}$ পর বেলুনটি থেকে একটি পাথর ছেড়ে দেওয়া হলো। পাথরটি কত সময় পর ভূমিতে পতিত হবে?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > বেলুনের ঊর্ধ্বমুখী সমবেগ, $v = 5\,\text{m\,s}^{-1}$  
> > সময়, $t_0 = 10\,\text{s}$
> >
> > প্রথম $10\,\text{s}$-এ পাথরসহ বেলুনটির অর্জিত উচ্চতা,
> >
> > $$
> > h = vt_0 = 5 \times 10 = 50\,\text{m}
> > $$
> >
> > পাথরটি ছেড়ে দেওয়ার মুহূর্তে গতি জড়তার কারণে পাথরের আদিবেগ হবে বেলুনের বেগের সমান, অর্থাৎ $u = +5\,\text{m\,s}^{-1}$ (উপরের দিকে)।
> >
> > ধরি, $t$ সময় পর পাথরটি $50\,\text{m}$ নিচে ভূমিতে পতিত হবে (সরণ $-h = -50\,\text{m}$)।
> >
> > আমরা জানি,
> >
> > $$
> > -h = ut - \frac{1}{2}gt^2
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > -50 = 5t - \frac{1}{2} \times 9.8 \times t^2
> > $$
> >
> > $$
> > \Rightarrow -50 = 5t - 4.9t^2
> > $$
> >
> > $$
> > \Rightarrow 4.9t^2 - 5t - 50 = 0
> > $$
> >
> > দ্বিঘাত সূত্র প্রয়োগ করে পাই,
> >
> > $$
> > t = \frac{-(-5) \pm \sqrt{(-5)^2 - 4 \times 4.9 \times (-50)}}{2 \times 4.9}
> > $$
> >
> > $$
> > = \frac{5 \pm \sqrt{25 + 980}}{9.8}
> > $$
> >
> > $$
> > = \frac{5 \pm \sqrt{1005}}{9.8}
> > $$
> >
> > $$
> > = \frac{5 \pm 31.702}{9.8}
> > $$
> >
> > সুতরাং, $t_1 = 3.745\,\text{s}$ অথবা $t_2 = -2.725\,\text{s}$।
> >
> > যেহেতু সময় ঋণাত্মক হতে পারে না, তাই পাথরটি ভূমিতে পতিত হবে,
> >
> > $$
> > t = \boxed{\enspace 3.745\,\text{s} \enspace}
> > $$

---

## দ্বিমাত্রিক গতি ও প্রাস (Two-Dimensional Motion & Projectile)

> কোনো বস্তুকে অনুভূমিকের সাথে তীর্যকভাবে বা অনুভূমিকের সমান্তরালে শূন্যে নিক্ষেপ করলে অভিকর্ষের প্রভাবে বস্তুটির যে দ্বিমাত্রিক গতি সৃষ্টি হয়, সেই নিক্ষিপ্ত বস্তুটিকে **প্রাস (Projectile)** বলে।

প্রাসের গতি প্রকৃতপক্ষে দুটি স্বাধীন একমাত্রিক গতির সমন্বয়:
1. **$x$-অক্ষ (অনুভূমিক) বরাবর:** ত্বরণ শূন্য ($a_x = 0$), অর্থাৎ বস্তুটি সর্বদা সমবেগে ($v_x = u\cos\theta_0$) গতিশীল।
2. **$y$-অক্ষ (উল্লম্ব) বরাবর:** অভিকর্ষজ ত্বরণ নিচের দিকে ক্রিয়াশীল ($a_y = -g$), অর্থাৎ বস্তুটি উল্লম্বভাবে নিক্ষিপ্ত বস্তুর নিয়মে গতিশীল।

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Left Panel: Initial velocity vector resolution
  \draw[->, thick] (0.6, 1.0) -- (4.2, 1.0) node[right] {$X$};
  \draw[->, thick] (0.6, 1.0) -- (0.6, 4.0) node[above] {$Y$};

  \draw[->, very thick, blue] (0.6, 1.0) -- (3.3, 3.2);
  \node[above left, blue] at (2.1, 2.2) {$u$};

  \draw[->, very thick, teal] (0.6, 1.0) -- (3.3, 1.0);
  \node[below, teal] at (2.0, 0.92) {$u_x = u\cos\theta_0$};

  \draw[->, very thick, red] (0.6, 1.0) -- (0.6, 3.2);
  \node[left, red] at (0.55, 2.1) {$u_y$};
  \node[right, red] at (3.35, 2.1) {$u\sin\theta_0$};

  \draw[dashed, gray] (3.3, 1.0) -- (3.3, 3.2) -- (0.6, 3.2);
  \draw[thick, orange] (1.35, 1.0) arc (0:39:0.75);
  \node[orange] at (1.58, 1.32) {$\theta_0$};

  \node at (2.3, 0.1) {$\mathrm{(a)\ Initial\ Components}$};

  % Right Panel: Trajectory with velocity vectors at multiple points
  \draw[->, thick] (5.4, 1.0) -- (10.2, 1.0) node[right] {$x$};
  \draw[->, thick] (5.4, 1.0) -- (5.4, 4.2) node[above] {$y$};

  % Parabola from x=5.4 to 9.8 (width 4.4, max height 2.5 at x=7.6)
  \draw[very thick, blue] plot[domain=0:4.4, samples=80] ({5.4 + \x}, {1.0 + 2.27*\x - 0.516*\x*\x});

  % Point 1 (ascending)
  \fill[black] (6.4, 2.75) circle (0.08);
  \draw[->, thick, teal] (6.4, 2.75) -- (7.2, 2.75) node[below] {$v_x$};
  \draw[->, thick, red] (6.4, 2.75) -- (6.4, 3.45) node[left] {$v_y$};

  % Point 2 (highest point: vy = 0)
  \fill[red] (7.6, 3.5) circle (0.09);
  \draw[->, thick, teal] (7.6, 3.5) -- (8.4, 3.5) node[right] {$v_x$};
  \node[above, red] at (7.6, 3.6) {$v_y = 0$};

  % Point 3 (descending)
  \fill[black] (8.8, 2.75) circle (0.08);
  \draw[->, thick, teal] (8.8, 2.75) -- (9.6, 2.75) node[above] {$v_x$};
  \draw[->, thick, red] (8.8, 2.75) -- (8.8, 2.05) node[right] {$v_y$};

  \node at (7.8, 0.1) {$\mathrm{(b)\ } a_x = 0,\ a_y = -g$};
\end{tikzpicture}
\end{document}
```

### প্রাসের আদি ও শেষ অবস্থার উপাংশ বিশ্লেষণ

| ভৌত রাশি | $t = 0$ সময়ে (আদিতে) | $t = t$ সময়ে (শেষে) |
| :--- | :--- | :--- |
| **বেগ (Velocity)** | $$u_x = u\cos\theta_0, \quad u_y = u\sin\theta_0$$ | $$v_x, \quad v_y, \quad v = \sqrt{v_x^2 + v_y^2}, \quad \theta = \tan^{-1}\!\left(\frac{v_y}{v_x}\right)$$ |
| **সরণ (Displacement)** | $$x = 0, \quad y = 0$$ | $$x, \quad y, \quad s = \sqrt{x^2 + y^2}$$ |
| **ত্বরণ (Acceleration)** | $$a_x = 0, \quad a_y = -g$$ | $$a_x = 0, \quad a_y = -g$$ |

---

## প্রাসের ৪টি ধরন ও সমীকরণসমূহ

### Type 1: অনুভূমিকের সাথে তীর্যকভাবে উপরে নিক্ষেপ (বস্তু পৌঁছাবে নিক্ষেপতলে)

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  \draw[->, thick] (0.8, 0.8) -- (7.8, 0.8) node[right] {$x$};
  \draw[->, thick] (0.8, 0.8) -- (0.8, 3.8) node[above] {$y$};

  % Parabolic path returning to y=0
  \draw[very thick, blue] plot[domain=0:6.0, samples=80] ({0.8 + \x}, {0.8 + 1.45*\x - 0.242*\x*\x});

  % Initial vector u
  \draw[->, very thick, red] (0.8, 0.8) -- (2.2, 2.6);
  \node[above left, red] at (1.6, 1.8) {$u$};
  \draw[thick, orange] (1.5, 0.8) arc (0:52:0.7);
  \node[orange] at (1.72, 1.15) {$\theta_0$};

  % Point P(x, y) on path
  \fill[teal] (2.8, 2.73) circle (0.09);
  \draw[->, thick, teal] (2.8, 2.73) -- (3.8, 2.73) node[below] {$v_x$};
  \draw[->, thick, teal] (2.8, 2.73) -- (2.8, 3.45) node[left] {$v_y$};
  \draw[->, very thick, orange] (2.8, 2.73) -- (3.8, 3.45) node[above right] {$v$};

  \draw[dashed, gray] (2.8, 2.73) -- (2.8, 0.8);
  \node[below, gray] at (2.8, 0.72) {$x$};
  \node[right, gray] at (2.85, 1.75) {$y$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof: Type 1-এর বেগ ও সরণের সমীকরণ
> $\Rightarrow$ **বেগের সমীকরণ ($v = u + at$):**
>
> $x$-অক্ষ বরাবর ($a_x = 0$),
>
> $$
> v_x = u_x + a_x t = u\cos\theta_0 + 0
> $$
>
> $$
> \Rightarrow \boxed{\enspace v_x = u\cos\theta_0 \enspace}
> $$
>
> $y$-অক্ষ বরাবর ($a_y = -g$),
>
> $$
> v_y = u_y + a_y t
> $$
>
> $$
> \Rightarrow \boxed{\enspace v_y = +u\sin\theta_0 - gt \enspace}
> $$
>
> লব্ধি বেগ ও দিক:
>
> $$
> v = \sqrt{v_x^2 + v_y^2}, \qquad \theta = \tan^{-1}\!\left(\frac{v_y}{v_x}\right)
> $$
>
> ---
>
> $\Rightarrow$ **সরণের সমীকরণ ($s = ut + \frac{1}{2}at^2$):**
>
> $x$-অক্ষ বরাবর ($a_x = 0$),
>
> $$
> x = u_x t + \frac{1}{2}a_x t^2
> $$
>
> $$
> \Rightarrow \boxed{\enspace x = (u\cos\theta_0)t \enspace}
> $$
>
> $y$-অক্ষ বরাবর ($a_y = -g$),
>
> $$
> y = u_y t + \frac{1}{2}a_y t^2
> $$
>
> $$
> \Rightarrow \boxed{\enspace y = +(u\sin\theta_0)t - \frac{1}{2}gt^2 \enspace}
> $$
>
> লব্ধি সরণ:
>
> $$
> s = \sqrt{x^2 + y^2}
> $$

---

### Type 2: অনুভূমিকের সাথে তীর্যকভাবে উপরে নিক্ষেপ (বস্তু পৌঁছাবে নিক্ষেপতলেরও নিচে)

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Building / elevated platform
  \fill[gray!15] (0.6, 0.6) rectangle (2.2, 2.4);
  \draw[thick] (0.6, 2.4) -- (2.2, 2.4) -- (2.2, 0.6);
  \draw[very thick] (0.4, 0.6) -- (8.0, 0.6);

  % Projection plane dashed line (y = 0)
  \draw[dashed, thick, gray] (2.2, 2.4) -- (7.6, 2.4);
  \node[right, gray] at (7.6, 2.4) {$y = 0$};

  % Parabolic trajectory going below projection plane
  \draw[very thick, blue] plot[domain=0:4.85, samples=80] ({2.2 + \x}, {2.4 + 1.15*\x - 0.314*\x*\x});

  % Initial velocity vector
  \draw[->, very thick, red] (2.2, 2.4) -- (3.3, 3.6);
  \node[above left, red] at (2.8, 3.1) {$u$};
  \draw[thick, orange] (2.85, 2.4) arc (0:47:0.65);
  \node[orange] at (3.1, 2.68) {$\theta_0$};

  % Negative vertical displacement -y
  \draw[<->, thick, red] (1.6, 0.6) -- (1.6, 2.4);
  \node[left, red] at (1.55, 1.5) {$-y$};

  % Horizontal distance x
  \draw[<->, thick, teal] (2.2, 0.25) -- (7.05, 0.25);
  \node[below, teal] at (4.6, 0.2) {$x$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof: Type 2-এর সমীকরণ
> Type 2-এর ক্ষেত্রে আদিবেগের উপাংশ Type 1-এর অনুরূপ ($u_x = u\cos\theta_0, \; u_y = +u\sin\theta_0$):
>
> $$
> v_x = u\cos\theta_0, \qquad v_y = +u\sin\theta_0 - gt
> $$
>
> $$
> v = \sqrt{v_x^2 + v_y^2}, \qquad \theta = \tan^{-1}\!\left(\frac{v_y}{v_x}\right)
> $$
>
> $$
> x = (u\cos\theta_0)t, \qquad y = +(u\sin\theta_0)t - \frac{1}{2}gt^2
> $$
>
> $$
> s = \sqrt{x^2 + y^2}
> $$

> [!warning] Type 2-এর গুরুত্বপূর্ণ চিহ্ন সতর্কতা
> বস্তুটি নিক্ষেপতলের ($y = 0$) **নিচে** পৌঁছানোর ফলে উল্লম্ব সরণ $y$-এর মান **ঋণাত্মক ($-y$)** বসাতে হবে। অর্থাৎ,
> $$-h = (u\sin\theta_0)t - \frac{1}{2}gt^2$$

---

### Type 3: অনুভূমিকের সাথে তীর্যকভাবে নিচে নিক্ষেপ

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Elevated platform
  \fill[gray!15] (0.6, 0.6) rectangle (2.2, 3.4);
  \draw[thick] (0.6, 3.4) -- (2.2, 3.4) -- (2.2, 0.6);
  \draw[very thick] (0.4, 0.6) -- (7.6, 0.6);

  % Horizontal reference line
  \draw[dashed, gray] (2.2, 3.4) -- (5.5, 3.4);

  % Trajectory thrown downward at angle theta_0
  \draw[very thick, blue] plot[domain=0:4.2, samples=80] ({2.2 + \x}, {3.4 - 0.35*\x - 0.075*\x*\x});

  % Initial vector u downward-right
  \draw[->, very thick, red] (2.2, 3.4) -- (3.8, 2.75);
  \node[below left, red] at (3.2, 2.95) {$u$};
  \draw[thick, orange] (3.0, 3.4) arc (0:-22:0.8);
  \node[orange] at (3.25, 3.22) {$\theta_0$};

  % Components at start
  \draw[->, thick, teal] (2.2, 3.4) -- (3.8, 3.4);
  \node[above, teal] at (3.1, 3.45) {$u_x = u\cos\theta_0$};
  \draw[->, thick, red] (2.2, 3.4) -- (2.2, 2.55);
  \node[left, red] at (2.15, 2.95) {$-u\sin\theta_0$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof: Type 3-এর সমীকরণ
> এখানে আদিবেগের উল্লম্ব উপাংশ নিচের দিকে হওয়ায় $u_y = -u\sin\theta_0$।
>
> বেগ:
>
> $$
> v_x = u\cos\theta_0
> $$
>
> $$
> v_y = -u\sin\theta_0 - gt
> $$
>
> $$
> v = \sqrt{v_x^2 + v_y^2}, \qquad \theta = \tan^{-1}\!\left(\frac{v_y}{v_x}\right)
> $$
>
> সরণ:
>
> $$
> x = (u\cos\theta_0)t
> $$
>
> $$
> y = -(u\sin\theta_0)t - \frac{1}{2}gt^2
> $$
>
> (নিক্ষেপতলের নিচে $h$ গভীরতায় পৌঁছালে $y = -h$ বসাতে হবে, ফলে $h = (u\sin\theta_0)t + \frac{1}{2}gt^2$।)

---

### Type 4: অনুভূমিকের সমান্তরালে নিক্ষেপ ($\theta_0 = 0^\circ$)

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Elevated platform
  \fill[gray!15] (0.6, 0.6) rectangle (2.2, 3.4);
  \draw[thick] (0.6, 3.4) -- (2.2, 3.4) -- (2.2, 0.6);
  \draw[very thick] (0.4, 0.6) -- (7.8, 0.6);

  % Initial horizontal velocity
  \draw[->, very thick, red] (2.2, 3.4) -- (4.0, 3.4);
  \node[above, red] at (3.2, 3.48) {$u_x = u,\ u_y = 0$};

  % Parabolic trajectory
  \draw[very thick, blue] plot[domain=0:4.6, samples=80] ({2.2 + \x}, {3.4 - 0.132*\x*\x});

  % Point on trajectory
  \fill[teal] (4.6, 2.64) circle (0.09);
  \draw[->, thick, teal] (4.6, 2.64) -- (5.6, 2.64) node[above] {$v_x = u$};
  \draw[->, thick, red] (4.6, 2.64) -- (4.6, 1.75) node[left] {$v_y = -gt$};
  \draw[->, very thick, orange] (4.6, 2.64) -- (5.6, 1.75) node[below right] {$v$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof: Type 4-এর সমীকরণ ($\theta_0 = 0^\circ$)
> অনুভূমিকের সমান্তরালে নিক্ষেপ করলে $\theta_0 = 0^\circ$। সুতরাং, $u_x = u\cos 0^\circ = u$ এবং $u_y = u\sin 0^\circ = 0$।
>
> বেগ:
>
> $$
> v_x = u\cos 0^\circ = u
> $$
>
> $$
> v_y = 0 - gt = -gt
> $$
>
> $$
> v = \sqrt{v_x^2 + v_y^2} = \sqrt{u^2 + g^2 t^2}, \qquad \theta = \tan^{-1}\!\left(\frac{v_y}{v_x}\right)
> $$
>
> সরণ:
>
> $$
> x = (u\cos 0^\circ)t = ut
> $$
>
> $$
> y = (u\sin 0^\circ)t - \frac{1}{2}gt^2 = -\frac{1}{2}gt^2
> $$
>
> (নিক্ষেপতল থেকে নিচের দূরত্ব $h$ হলে, $-h = -\frac{1}{2}gt^2 \implies h = \frac{1}{2}gt^2$।)

---

> [!note] সবগুলো টাইপ একত্রে মনে রাখার সার্বজনীন কৌশল
> প্রাসের যেকোনো ধরনের (Type 1 থেকে Type 4) সমস্যার জন্য মাত্র দুটি অক্ষের মূল সূত্র মনে রাখলেই চলে:
> - **$x$-অক্ষে (সর্বদা):**
>   $$v_x = u\cos\theta_0, \qquad x = (u\cos\theta_0)t$$
> - **$y$-অক্ষে (উপরের দিকে $+$, নিচের দিকে $-$):**
>   $$v_y = \pm u\sin\theta_0 - gt, \qquad y = \pm (u\sin\theta_0)t - \frac{1}{2}gt^2$$

### চারটি ধরনের তুলনামূলক সারসংক্ষেপ

| ধরন | $u_x$ | $u_y$ | $v_y$ | $y$ |
| :--- | :--- | :--- | :--- | :--- |
| **Type 1** (উপরে নিক্ষেপ, একই তলে) | $$u\cos\theta_0$$ | $$+u\sin\theta_0$$ | $$+u\sin\theta_0 - gt$$ | $$(u\sin\theta_0)t - \frac{1}{2}gt^2$$ |
| **Type 2** (উপরে নিক্ষেপ, নিচের তলে) | $$u\cos\theta_0$$ | $$+u\sin\theta_0$$ | $$+u\sin\theta_0 - gt$$ | $$-h = (u\sin\theta_0)t - \frac{1}{2}gt^2$$ |
| **Type 3** (তীর্যকভাবে নিচে নিক্ষেপ) | $$u\cos\theta_0$$ | $$-u\sin\theta_0$$ | $$-u\sin\theta_0 - gt$$ | $$-h = -(u\sin\theta_0)t - \frac{1}{2}gt^2$$ |
| **Type 4** (অনুভূমিকভাবে নিক্ষেপ) | $$u$$ | $$0$$ | $$-gt$$ | $$-h = -\frac{1}{2}gt^2$$ |

---

## প্রাস বিষয়ক গাণিতিক সমস্যাবলি

> [!important] 43: $60\,\text{m\,s}^{-1}$ বেগে একটি বস্তুকে অনুভূমিকের সাথে $30^\circ$ কোণে শূন্যে নিক্ষেপ করা হলো।  
> (i) $2\,\text{s}$ পর বস্তুটির বেগ, অনুভূমিকের সাথে কোণ এবং সরণ কত?  
> (ii) $4\,\text{s}$ পর বস্তুটির বেগ, অনুভূমিকের সাথে কোণ এবং সরণ কত?  
> (iii) $2\,\text{s}$ এবং $4\,\text{s}$ পর বস্তুর অবস্থান নির্ণয় করে তুমি বস্তুটির গতিপথ সম্পর্কে কী ধারণা পেলে তা চিত্রসহ ব্যাখ্যা কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Axes
>   \draw[->, thick] (1.0, 0.8) -- (8.8, 0.8) node[right] {$x$};
>   \draw[->, thick] (1.0, 0.8) -- (1.0, 4.4) node[above] {$y$};
>
>   % Parabolic trajectory
>   \draw[very thick, blue] plot[domain=0:6.8, samples=80] ({1.0 + \x}, {0.8 + 1.4*\x - 0.206*\x*\x});
>
>   % Initial velocity vector u = 60 m/s at 30 deg
>   \draw[->, very thick, red] (1.0, 0.8) -- (2.5, 2.3);
>   \node[left, red] at (1.75, 1.8) {$u = 60\,\mathrm{m\,s^{-1}}$};
>   \draw[thick, orange] (1.75, 0.8) arc (0:45:0.75);
>   \node[orange] at (2.15, 1.08) {$\theta_0 = 30^\circ$};
>   \node[below, teal] at (2.5, 0.72) {$u_x = u\cos\theta_0$};
>   \node[left, teal] at (0.95, 2.6) {$u_y = u\sin\theta_0$};
>
>   % Position at t = 2 s
>   \fill[teal] (3.2, 2.88) circle (0.1);
>   \draw[dashed, thick, gray] (1.0, 0.8) -- (3.2, 2.88);
>   \node[above left, gray] at (2.3, 1.9) {$s$};
>   \draw[dashed, gray] (3.2, 2.88) -- (3.2, 0.8);
>   \node[right, gray] at (3.25, 1.8) {$y$};
>   \node[below, gray] at (3.2, 0.72) {$x$};
>
>   % Velocity vectors at t = 2 s
>   \draw[->, thick, blue] (3.2, 2.88) -- (4.7, 2.88) node[below] {$v_x$};
>   \draw[->, thick, red] (3.2, 2.88) -- (3.2, 3.85) node[above] {$v_y$};
>   \draw[->, very thick, orange] (3.2, 2.88) -- (4.7, 3.55) node[right] {$v$};
>   \draw[thick, orange] (3.85, 2.88) arc (0:24:0.65);
>   \node[orange] at (4.1, 3.07) {$\theta$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > আদিবেগ, $u = 60\,\text{m\,s}^{-1}$  
> > নিক্ষেপণ কোণ, $\theta_0 = 30^\circ$
> >
> > ---
> >
> > $\Rightarrow$ **(i) $t = 2\,\text{s}$ পর বেগ, কোণ এবং সরণ নির্ণয়:**
> >
> > বেগের অনুভূমিক উপাংশ,
> >
> > $$
> > v_x = u\cos\theta_0 = 60 \times \cos 30^\circ = 30\sqrt{3}\,\text{m\,s}^{-1}
> > $$
> >
> > বেগের উল্লম্ব উপাংশ,
> >
> > $$
> > v_y = +u\sin\theta_0 - gt
> > $$
> >
> > $$
> > = 60\sin 30^\circ - 9.8 \times 2
> > $$
> >
> > $$
> > = 30 - 19.6
> > $$
> >
> > $$
> > = +10.4\,\text{m\,s}^{-1}
> > $$
> >
> > সুতরাং, $2\,\text{s}$ পর লব্ধি বেগ,
> >
> > $$
> > v = \sqrt{v_x^2 + v_y^2}
> > $$
> >
> > $$
> > = \sqrt{\left(30\sqrt{3}\right)^2 + (10.4)^2}
> > $$
> >
> > $$
> > = \sqrt{2700 + 108.16}
> > $$
> >
> > $$
> > = \sqrt{2808.16}
> > $$
> >
> > $$
> > = \boxed{\enspace 52.992\,\text{m\,s}^{-1} \enspace}
> > $$
> >
> > অনুভূমিকের সাথে কোণ,
> >
> > $$
> > \theta = \tan^{-1}\!\left(\frac{v_y}{v_x}\right)
> > $$
> >
> > $$
> > = \tan^{-1}\!\left(\frac{10.4}{30\sqrt{3}}\right)
> > $$
> >
> > $$
> > = \boxed{\enspace +11.318^\circ \enspace} \quad (\text{অনুভূমিকের সাথে উপরের দিকে})
> > $$
> >
> > এখন, $2\,\text{s}$ পর অনুভূমিক সরণ,
> >
> > $$
> > x = (u\cos\theta_0)t
> > $$
> >
> > $$
> > = 60\cos 30^\circ \times 2 = 60\sqrt{3}\,\text{m}
> > $$
> >
> > উল্লম্ব সরণ,
> >
> > $$
> > y = +(u\sin\theta_0)t - \frac{1}{2}gt^2
> > $$
> >
> > $$
> > = 60\sin 30^\circ \times 2 - \frac{1}{2} \times 9.8 \times 2^2
> > $$
> >
> > $$
> > = 60 - 19.6 = +40.4\,\text{m}
> > $$
> >
> > অতএব, $2\,\text{s}$ পর লব্ধি সরণ,
> >
> > $$
> > s = \sqrt{x^2 + y^2}
> > $$
> >
> > $$
> > = \sqrt{\left(60\sqrt{3}\right)^2 + (40.4)^2}
> > $$
> >
> > $$
> > = \sqrt{10800 + 1632.16}
> > $$
> >
> > $$
> > = \boxed{\enspace 111.50\,\text{m} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ii) $t = 4\,\text{s}$ পর বেগ, কোণ এবং সরণ নির্ণয়:**
> >
> > বেগের অনুভূমিক উপাংশ,
> >
> > $$
> > v_x = u\cos\theta_0 = 60 \times \cos 30^\circ = 30\sqrt{3}\,\text{m\,s}^{-1}
> > $$
> >
> > বেগের উল্লম্ব উপাংশ,
> >
> > $$
> > v_y = +u\sin\theta_0 - gt
> > $$
> >
> > $$
> > = 60\sin 30^\circ - 9.8 \times 4
> > $$
> >
> > $$
> > = 30 - 39.2
> > $$
> >
> > $$
> > = -9.2\,\text{m\,s}^{-1}
> > $$
> >
> > সুতরাং, $4\,\text{s}$ পর লব্ধি বেগ,
> >
> > $$
> > v = \sqrt{v_x^2 + v_y^2}
> > $$
> >
> > $$
> > = \sqrt{\left(30\sqrt{3}\right)^2 + (-9.2)^2}
> > $$
> >
> > $$
> > = \sqrt{2700 + 84.64}
> > $$
> >
> > $$
> > = \boxed{\enspace 52.77\,\text{m\,s}^{-1} \enspace}
> > $$
> >
> > অনুভূমিকের সাথে কোণ,
> >
> > $$
> > \theta = \tan^{-1}\!\left(\frac{v_y}{v_x}\right)
> > $$
> >
> > $$
> > = \tan^{-1}\!\left(\frac{-9.2}{30\sqrt{3}}\right)
> > $$
> >
> > $$
> > = \tan^{-1}(-0.17705)
> > $$
> >
> > $$
> > = \boxed{\enspace -10.04^\circ \enspace} \quad (\text{অনুভূমিকের সাথে নিচের দিকে})
> > $$
> >
> > এখন, $4\,\text{s}$ পর অনুভূমিক সরণ,
> >
> > $$
> > x = (u\cos\theta_0)t
> > $$
> >
> > $$
> > = 60\cos 30^\circ \times 4 = 120\sqrt{3}\,\text{m}
> > $$
> >
> > উল্লম্ব সরণ,
> >
> > $$
> > y = +(u\sin\theta_0)t - \frac{1}{2}gt^2
> > $$
> >
> > $$
> > = 60\sin 30^\circ \times 4 - \frac{1}{2} \times 9.8 \times 4^2
> > $$
> >
> > $$
> > = 120 - 78.4 = +41.6\,\text{m}
> > $$
> >
> > অতএব, $4\,\text{s}$ পর লব্ধি সরণ,
> >
> > $$
> > s = \sqrt{x^2 + y^2}
> > $$
> >
> > $$
> > = \sqrt{\left(120\sqrt{3}\right)^2 + (41.6)^2}
> > $$
> >
> > $$
> > = \sqrt{43200 + 1730.56}
> > $$
> >
> > $$
> > = \boxed{\enspace 211.968\,\text{m} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(iii) $2\,\text{s}$ ও $4\,\text{s}$ পর অবস্থান এবং গতিপথের ব্যাখ্যা:**
> >
> > ```tikz
> > \begin{document}
> > \begin{tikzpicture}[>=stealth]
> >   % Ground axis
> >   \draw[->, thick] (0.6, 0.8) -- (9.4, 0.8) node[right] {$x$};
> >   \draw[->, thick] (0.6, 0.8) -- (0.6, 4.3) node[above] {$y$};
> >
> >   % Trajectory
> >   \draw[very thick, blue] plot[domain=0:8.0, samples=80] ({0.6 + \x}, {0.8 + 1.35*\x - 0.16875*\x*\x});
> >
> >   % Start u = 60 m/s, 30 deg
> >   \draw[->, very thick, red] (0.6, 0.8) -- (2.0, 1.9);
> >   \node[above left, red] at (1.35, 1.55) {$u = 60$};
> >   \node[below right, orange] at (1.1, 1.25) {$30^\circ$};
> >
> >   % t = 2 s (ascending)
> >   \fill[teal] (3.0, 3.07) circle (0.1);
> >   \draw[->, thick, teal] (3.0, 3.07) -- (4.3, 3.07);
> >   \draw[->, thick, red] (3.0, 3.07) -- (3.0, 3.85) node[above] {$v_y = +10.4$};
> >   \draw[->, very thick, orange] (3.0, 3.07) -- (4.3, 3.5);
> >   \node[above right, orange] at (3.65, 3.45) {$+11.32^\circ$};
> >   \node[below, teal] at (3.0, 2.95) {$t = 2\,\mathrm{s}$};
> >
> >   % t = 4 s (descending)
> >   \fill[purple] (6.2, 3.12) circle (0.1);
> >   \draw[->, thick, teal] (6.2, 3.12) -- (7.6, 3.12) node[above] {$v_x = 30\sqrt{3}$};
> >   \draw[->, thick, red] (6.2, 3.12) -- (6.2, 2.35) node[left] {$v_y = -9.2$};
> >   \draw[->, very thick, orange] (6.2, 3.12) -- (7.6, 2.65);
> >   \node[below right, orange] at (7.0, 2.8) {$-10.04^\circ$};
> >   \node[above, purple] at (6.2, 3.22) {$t = 4\,\mathrm{s}$};
> > \end{tikzpicture}
> > \end{document}
> > ```
> >
> > - $t = 2\,\text{s}$ সময়ে উল্লম্ব বেগ $v_y = +10.4\,\text{m\,s}^{-1}$ এবং কোণ $\theta = +11.318^\circ$ (ধনাত্মক)। অর্থাৎ $2\,\text{s}$ পর বস্তুটি তখনো **সর্বোচ্চ উচ্চতায় ওঠার পথে (ঊর্ধ্বমুখী)** আছে।
> > - $t = 4\,\text{s}$ সময়ে উল্লম্ব বেগ $v_y = -9.2\,\text{m\,s}^{-1}$ এবং কোণ $\theta = -10.04^\circ$ (ঋণাত্মক)। অর্থাৎ বস্তুটি ইতোমধ্যে সর্বোচ্চ উচ্চতা ($t = \frac{u\sin 30^\circ}{g} \approx 3.06\,\text{s}$) অতিক্রম করে **নিচের দিকে নামছে (নিম্নমুখী)**।
> > - সুতরাং, সময়ের সাথে আনুভূমিক বেগ ধ্রুবক থাকলেও উল্লম্ব বেগ ক্রমে কমে শূন্য হয়ে বিপরীতমুখী হওয়ায় বস্তুটির গতিপথ একটি **পরাবৃত্তাকার (Parabolic)** পথ নির্দেশ করে।

> [!important] 44: $200\,\text{m\,s}^{-1}$ বেগে ভূমি থেকে $490\,\text{m}$ উপর দিয়ে একটি যুদ্ধবিমান অনুভূমিকভাবে উড়ে যাচ্ছে। $2000\,\text{m}$ অনুভূমিক দূরত্বে একটি শত্রুঘাঁটি লক্ষ্য করে বিমান থেকে $5\,\text{kg}$ ভরের একটি বোমা ফেলা হলো।  
> (i) $2\,\text{s}$ পর বোমাটির অবস্থান ভেক্টর নির্ণয় কর।  
> (ii) বোমাটি ঠিকঠাকভাবে শত্রুঘাঁটিতে আঘাত হানতে পারবে কি না তা যাচাই কর।  
> (iii) $3\,\text{s}$ পর বোমাটির ক্ষেত্রে যান্ত্রিক শক্তির নিত্যতা পালিত হবে কি না তা গাণিতিকভাবে যাচাই কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Ground
>   \draw[very thick] (0.6, 0.8) -- (9.2, 0.8);
>
>   % Fighter jet schematic at (2.2, 4.2)
>   \fill[blue!20] (1.1, 4.15) -- (2.5, 4.15) -- (2.9, 4.3) -- (2.4, 4.45) -- (1.4, 4.45) -- (1.1, 4.75) -- (1.0, 4.75) -- (1.1, 4.15) -- cycle;
>   \draw[thick, blue] (1.1, 4.15) -- (2.5, 4.15) -- (2.9, 4.3) -- (2.4, 4.45) -- (1.4, 4.45) -- (1.1, 4.75) -- (1.0, 4.75) -- (1.1, 4.15) -- cycle;
>   \draw[->, very thick, blue] (2.95, 4.3) -- (4.5, 4.3);
>   \node[above, blue] at (3.9, 4.35) {$u = 200\,\mathrm{m\,s^{-1}}\ (\theta_0 = 0^\circ)$};
>
>   % Origin (0,0) under plane
>   \fill[black] (2.2, 4.1) circle (0.09);
>   \node[below left] at (2.15, 4.05) {$(0,0)$};
>
>   % Height 490 m
>   \draw[<->, thick, teal] (2.2, 0.8) -- (2.2, 4.0);
>   \node[left, teal] at (2.15, 2.4) {$490\,\mathrm{m}$};
>
>   % Enemy base at x = 7.8
>   \fill[red!25] (7.5, 0.8) rectangle (8.1, 1.25);
>   \draw[thick, red] (7.5, 0.8) rectangle (8.1, 1.25);
>   \node[above right, red] at (8.05, 1.25) {$\mathrm{Target}$};
>
>   % Bomb trajectory hitting target
>   \draw[very thick, red] plot[domain=0:5.6, samples=80] ({2.2 + \x}, {4.1 - 0.1052*\x*\x});
>
>   % Position at t = 2 s
>   \fill[teal] (4.8, 3.39) circle (0.1);
>   \draw[->, dashed, thick, teal] (2.2, 4.1) -- (4.72, 3.41);
>   \node[below, teal] at (3.45, 3.65) {$\vec{s}$};
>   \draw[dashed, gray] (2.2, 4.1) -- (4.8, 4.1) -- (4.8, 3.39);
>   \node[above, gray] at (3.5, 4.05) {$x$};
>   \node[right, gray] at (4.85, 3.75) {$y$};
>
>   % Horizontal target distance 2000 m
>   \draw[<->, thick] (2.2, 0.35) -- (7.8, 0.35);
>   \node[below] at (5.0, 0.3) {$2000\,\mathrm{m}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > বিমানের অনুভূমিক বেগ (বোমার আদিবেগ), $u = 200\,\text{m\,s}^{-1}$  
> > নিক্ষেপণ কোণ, $\theta_0 = 0^\circ$  
> > ভূমি হতে উচ্চতা, $H = 490\,\text{m}$  
> > বোমার ভর, $m = 5\,\text{kg}$  
> > শত্রুঘাঁটির অনুভূমিক দূরত্ব $= 2000\,\text{m}$
> >
> > ---
> >
> > $\Rightarrow$ **(i) $t = 2\,\text{s}$ পর বোমাটির অবস্থান ভেক্টর ($\vec{s}$) নির্ণয়:**
> >
> > নিক্ষেপ বিন্দু $(0, 0)$ সাপেক্ষে $t = 2\,\text{s}$ পর অনুভূমিক সরণ,
> >
> > $$
> > x = (u\cos 0^\circ)t = ut
> > $$
> >
> > $$
> > = 200 \times 2 = 400\,\text{m}
> > $$
> >
> > উল্লম্ব সরণ,
> >
> > $$
> > y = (u\sin 0^\circ)t - \frac{1}{2}gt^2
> > $$
> >
> > $$
> > = 0 - \frac{1}{2} \times 9.8 \times 2^2
> > $$
> >
> > $$
> > = -19.6\,\text{m}
> > $$
> >
> > অতএব, $2\,\text{s}$ পর বোমাটির অবস্থান ভেক্টর,
> >
> > $$
> > \vec{s} = x\hat{i} + y\hat{j}
> > $$
> >
> > $$
> > = \boxed{\enspace (400\hat{i} - 19.6\hat{j})\,\text{m} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ii) বোমাটি শত্রুঘাঁটিতে আঘাত হানতে পারবে কি না যাচাই:**
> >
> > ধরি, বোমাটি $t$ সময় পর ভূমিতে পৌঁছাবে। এখানে নিক্ষেপ বিন্দু থেকে ভূমির উল্লম্ব সরণ $y = -490\,\text{m}$।
> >
> > $$
> > y = (u\sin 0^\circ)t - \frac{1}{2}gt^2
> > $$
> >
> > $$
> > \Rightarrow -490 = 0 - \frac{1}{2} \times 9.8 \times t^2
> > $$
> >
> > $$
> > \Rightarrow 4.9t^2 = 490
> > $$
> >
> > $$
> > \Rightarrow t^2 = \frac{490}{4.9} = 100
> > $$
> >
> > $$
> > \Rightarrow t = 10\,\text{s}
> > $$
> >
> > এই $10\,\text{s}$ সময়ে বোমাটির অতিক্রান্ত অনুভূমিক দূরত্ব,
> >
> > $$
> > x = (u\cos 0^\circ)t = ut
> > $$
> >
> > $$
> > = 200 \times 10
> > $$
> >
> > $$
> > = \boxed{\enspace 2000\,\text{m} \enspace}
> > $$
> >
> > যেহেতু বোমাটির অতিক্রান্ত অনুভূমিক দূরত্ব এবং শত্রুঘাঁটির দূরত্ব উভয়ই $2000\,\text{m}$, তাই **হ্যাঁ, বোমাটি ঠিকঠাকভাবে শত্রুঘাঁটিতে আঘাত হানতে পারবে।**
> >
> > ---
> >
> > $\Rightarrow$ **(iii) $t = 3\,\text{s}$ পর যান্ত্রিক শক্তির নিত্যতা যাচাই:**
> >
> > ```tikz
> > \begin{document}
> > \begin{tikzpicture}[>=stealth]
> >   % Ground
> >   \draw[very thick] (0.8, 0.8) -- (8.2, 0.8);
> >
> >   % Vertical reference line at A
> >   \draw[thick, gray] (1.8, 0.8) -- (1.8, 4.2);
> >   \node[left, teal] at (1.75, 2.5) {$490\,\mathrm{m}$};
> >
> >   % Point A (start)
> >   \fill[blue!35] (1.8, 4.2) circle (0.14);
> >   \draw[thick, blue] (1.8, 4.2) circle (0.14);
> >   \node[left, blue] at (1.6, 4.25) {$A\ (m = 5\,\mathrm{kg})$};
> >   \draw[->, very thick, blue] (1.98, 4.2) -- (4.2, 4.2);
> >   \node[above, blue] at (3.4, 4.25) {$u = 200\,\mathrm{m\,s^{-1}}$};
> >
> >   % Trajectory
> >   \draw[very thick, red] plot[domain=0:5.4, samples=80] ({1.8 + \x}, {4.2 - 0.1166*\x*\x});
> >
> >   % Point B at t = 3 s
> >   \fill[teal!35] (5.5, 2.6) circle (0.14);
> >   \draw[thick, teal] (5.5, 2.6) circle (0.14);
> >   \node[right, teal] at (5.7, 2.65) {$B\ (t = 3\,\mathrm{s})$};
> >
> >   % Drop y and height h at B
> >   \draw[dashed, gray] (4.2, 4.2) -- (5.5, 4.2);
> >   \draw[->, thick, red] (5.5, 4.2) -- (5.5, 2.76);
> >   \node[right, red] at (5.55, 3.5) {$|y| = 44.1\,\mathrm{m}$};
> >
> >   \draw[<->, thick, teal] (5.5, 0.8) -- (5.5, 2.44);
> >   \node[left, teal] at (5.45, 1.6) {$h = 445.9\,\mathrm{m}$};
> >
> >   % Resultant velocity v at B
> >   \draw[->, very thick, orange] (5.6, 2.48) -- (6.35, 1.55) node[right] {$v$};
> > \end{tikzpicture}
> > \end{document}
> > ```
> >
> > **নিক্ষেপ বিন্দু $A$-তে মোট যান্ত্রিক শক্তি ($E_A$):**
> >
> > $$
> > E_A = mgh_A + \frac{1}{2}mu^2
> > $$
> >
> > $$
> > = (5 \times 9.8 \times 490) + \left(\frac{1}{2} \times 5 \times 200^2\right)
> > $$
> >
> > $$
> > = 24010 + 100000
> > $$
> >
> > $$
> > = 124010\,\text{J}
> > $$
> >
> > **$3\,\text{s}$ পর $B$ বিন্দুতে অবস্থান ও বেগ নির্ণয়:**
> >
> > $3\,\text{s}$-এ বোমাটির উল্লম্ব পতন,
> >
> > $$
> > |y| = \frac{1}{2}gt^2 = 4.9 \times 3^2 = 44.1\,\text{m}
> > $$
> >
> > সুতরাং, ভূমি হতে $B$ বিন্দুর উচ্চতা,
> >
> > $$
> > h_B = 490 - 44.1 = 445.9\,\text{m}
> > $$
> >
> > $B$ বিন্দুতে বেগের উপাংশদ্বয়:
> >
> > $$
> > v_x = u\cos 0^\circ = 200\,\text{m\,s}^{-1}
> > $$
> >
> > $$
> > v_y = 0 - gt = -9.8 \times 3 = -29.4\,\text{m\,s}^{-1}
> > $$
> >
> > সুতরাং, $B$ বিন্দুতে লব্ধি বেগ,
> >
> > $$
> > v = \sqrt{v_x^2 + v_y^2}
> > $$
> >
> > $$
> > = \sqrt{(200)^2 + (-29.4)^2}
> > $$
> >
> > $$
> > = \sqrt{40000 + 864.36}
> > $$
> >
> > $$
> > = \sqrt{40864.36} = 202.1493\,\text{m\,s}^{-1}
> > $$
> >
> > **$B$ বিন্দুতে মোট যান্ত্রিক শক্তি ($E_B$):**
> >
> > $$
> > E_B = mgh_B + \frac{1}{2}mv^2
> > $$
> >
> > $$
> > = (5 \times 9.8 \times 445.9) + \left(\frac{1}{2} \times 5 \times 202.1493^2\right)
> > $$
> >
> > $$
> > = 21849.1 + 102160.9
> > $$
> >
> > $$
> > = 124010\,\text{J}
> > $$
> >
> > যেহেতু $E_A = E_B = 124010\,\text{J}$, অতএব **$3\,\text{s}$ পর বোমাটির ক্ষেত্রে যান্ত্রিক শক্তির নিত্যতা সূত্র পালিত/রক্ষিত হবে।**
## প্রাস বিষয়ক গাণিতিক সমস্যাবলি (চলমান)

> [!important] 45: $170\,\text{m}$ উঁচু কোনো ভবনের ছাদ থেকে একটি বস্তুকে $40\,\text{m\,s}^{-1}$ বেগে অনুভূমিকের সাথে $30^\circ$ কোণে নিচের দিকে নিক্ষেপ করা হলো।  
> (i) ভূমিতে পড়তে কত সময় লাগবে?  
> (ii) ভবনের পাদবিন্দু থেকে কতদূরে গিয়ে পড়বে?  
> (iii) ভূমিতে কত কোণে আঘাত করবে?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Building roof and wall
>   \fill[gray!15] (0.6, 1.0) rectangle (2.2, 4.2);
>   \draw[thick] (0.6, 4.2) -- (2.2, 4.2) -- (2.2, 1.0);
>   \draw[very thick] (0.4, 1.0) -- (8.4, 1.0);
>
>   % Horizontal dashed reference at roof
>   \draw[dashed, thick, gray] (2.2, 4.2) -- (6.2, 4.2);
>
>   % Initial velocity vector (30 deg below horizontal)
>   \fill[blue] (2.2, 4.2) circle (0.1);
>   \draw[->, very thick, red] (2.2, 4.2) -- (4.4, 3.25);
>   \node[above right, red] at (3.6, 3.55) {$u = 40\,\mathrm{m\,s^{-1}}$};
>   \draw[thick, orange] (3.15, 4.2) arc (0:-23:0.95);
>   \node[orange] at (3.55, 3.98) {$30^\circ$};
>
>   % Downward vertical component at start
>   \draw[->, thick, teal] (2.2, 4.2) -- (2.2, 3.1);
>   \node[left, teal] at (2.15, 3.65) {$u\sin\theta_0$};
>
>   % Height 170 m
>   \draw[<->, thick, blue] (1.3, 1.0) -- (1.3, 4.2);
>   \node[left, blue] at (1.25, 2.6) {$y = 170\,\mathrm{m}$};
>
>   % Parabolic trajectory to ground
>   \draw[very thick, blue] plot[domain=0:3.9, samples=80] ({2.2 + \x}, {4.2 - 0.38*\x - 0.113*\x*\x});
>
>   % Impact point and velocity components
>   \fill[red] (6.1, 1.0) circle (0.1);
>   \draw[->, thick, teal] (6.1, 1.0) -- (7.5, 1.0) node[above] {$v_x$};
>   \draw[->, thick, red] (6.1, 1.0) -- (6.1, 0.05) node[left] {$v_y$};
>   \draw[->, very thick, orange] (6.1, 1.0) -- (7.2, 0.12) node[right] {$v$};
>   \draw[thick, orange] (6.75, 1.0) arc (0:-39:0.65);
>   \node[orange] at (6.95, 0.72) {$\theta$};
>
>   % Horizontal distance x
>   \draw[<->, thick] (2.2, 0.45) -- (6.1, 0.45);
>   \node[below] at (4.15, 0.4) {$x$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > আদিবেগ, $u = 40\,\text{m\,s}^{-1}$  
> > নিক্ষেপণ কোণ (অনুভূমিকের নিচে), $\theta_0 = 30^\circ$  
> > নিক্ষেপ বিন্দু থেকে ভূমির উল্লম্ব সরণ, $-y = -170\,\text{m}$  
> > অভিকর্ষজ ত্বরণ, $g = 9.8\,\text{m\,s}^{-2}$
> >
> > ---
> >
> > $\Rightarrow$ **(i) ভূমিতে পড়তে প্রয়োজনীয় সময় ($t$) নির্ণয়:**
> >
> > আমরা জানি (Type 3-এর সূত্রানুসারে),
> >
> > $$
> > -y = -u\sin\theta_0\,t - \frac{1}{2}gt^2
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > -170 = -40 \times \sin 30^\circ \times t - \frac{1}{2} \times 9.8 \times t^2
> > $$
> >
> > $$
> > \Rightarrow -170 = -20t - 4.9t^2
> > $$
> >
> > $$
> > \Rightarrow 4.9t^2 + 20t - 170 = 0
> > $$
> >
> > দ্বিঘাত সূত্র প্রয়োগ করে পাই,
> >
> > $$
> > t = \frac{-20 \pm \sqrt{(20)^2 - 4 \times 4.9 \times (-170)}}{2 \times 4.9}
> > $$
> >
> > $$
> > = \frac{-20 \pm \sqrt{400 + 3332}}{9.8}
> > $$
> >
> > $$
> > = \frac{-20 \pm \sqrt{3732}}{9.8}
> > $$
> >
> > $$
> > = \frac{-20 \pm 61.09}{9.8}
> > $$
> >
> > সুতরাং, $t_1 = 4.19\,\text{s}$ অথবা $t_2 = -8.27\,\text{s}$।
> >
> > সময় ঋণাত্মক হতে পারে না বলে $t_2$ পরিত্যাজ্য। অতএব ভূমিতে পড়তে সময় লাগবে,
> >
> > $$
> > t = \boxed{\enspace 4.19\,\text{s} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ii) ভবনের পাদবিন্দু থেকে অনুভূমিক দূরত্ব ($x$) নির্ণয়:**
> >
> > আমরা জানি,
> >
> > $$
> > x = (u\cos\theta_0)t
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > x = 40\cos 30^\circ \times 4.19
> > $$
> >
> > $$
> > = 20\sqrt{3} \times 4.19
> > $$
> >
> > $$
> > = \boxed{\enspace 145.15\,\text{m} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(iii) ভূমিতে আঘাত করার কোণ ($\theta$) নির্ণয়:**
> >
> > বেগের অনুভূমিক উপাংশ,
> >
> > $$
> > v_x = u\cos\theta_0 = 40\cos 30^\circ = 20\sqrt{3}\,\text{m\,s}^{-1}
> > $$
> >
> > বেগের উল্লম্ব উপাংশ,
> >
> > $$
> > v_y = -u\sin\theta_0 - gt
> > $$
> >
> > $$
> > = -40\sin 30^\circ - 9.8 \times 4.19
> > $$
> >
> > $$
> > = -20 - 41.062
> > $$
> >
> > $$
> > = -61.062\,\text{m\,s}^{-1}
> > $$
> >
> > অতএব, অনুভূমিকের সাথে উৎপন্ন কোণ,
> >
> > $$
> > \theta = \tan^{-1}\!\left(\frac{v_y}{v_x}\right)
> > $$
> >
> > $$
> > = \tan^{-1}\!\left(\frac{-61.062}{20\sqrt{3}}\right)
> > $$
> >
> > $$
> > = \boxed{\enspace -60.43^\circ \enspace} \quad (\text{অনুভূমিকের সাথে } 60.43^\circ \text{ কোণে নিচের দিকে})
> > $$

---

## অনুশীলনী (HW — অনুভূমিকভাবে নিক্ষিপ্ত প্রাস)

> [!important] 46: কোনো নির্দিষ্ট উচ্চতা থেকে একটি বলকে $8.2\,\text{m\,s}^{-1}$ বেগে অনুভূমিকভাবে ($\theta_0 = 0^\circ$) নিক্ষেপ করা হলো।  
> (ক) গতিপথের কোনো বিন্দু $P$-তে বলটির বেগ অনুভূমিকের সাথে $60^\circ$ কোণ উৎপন্ন করলে ঐ বিন্দুতে বলটির বেগ নির্ণয় কর।  
> (খ) করিম ধারণা করল, নিক্ষেপের $2\,\text{s}$ পর বলটির অনুভূমিক ও উল্লম্ব সরণ সমান হবে এবং বেগ অনুভূমিকের সাথে $45^\circ$ কোণে ক্রিয়া করবে — গাণিতিকভাবে করিমের ধারণার সত্যতা যাচাই কর।
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > আদিবেগ, $u = 8.2\,\text{m\,s}^{-1}$  
> > নিক্ষেপণ কোণ, $\theta_0 = 0^\circ$  
> > অভিকর্ষজ ত্বরণ, $g = 9.8\,\text{m\,s}^{-2}$
> >
> > ---
> >
> > $\Rightarrow$ **(ক) $P$ বিন্দুতে বলটির বেগ নির্ণয়:**
> >
> > ধরি, $P$ বিন্দুতে বেগের অনুভূমিক ও উল্লম্ব উপাংশ যথাক্রমে $v_x$ ও $v_y$ এবং অনুভূমিকের সাথে উৎপন্ন কোণ $\theta = 60^\circ$।
> >
> > বেগের অনুভূমিক উপাংশ,
> >
> > $$
> > v_x = u\cos\theta_0 = u\cos 0^\circ = 8.2\,\text{m\,s}^{-1}
> > $$
> >
> > আবার,
> >
> > $$
> > \tan\theta = \frac{|v_y|}{v_x}
> > $$
> >
> > $$
> > \Rightarrow |v_y| = v_x \tan 60^\circ = 8.2\sqrt{3}\,\text{m\,s}^{-1}
> > $$
> >
> > অতএব, $P$ বিন্দুতে লব্ধি বেগ,
> >
> > $$
> > v = \sqrt{v_x^2 + v_y^2}
> > $$
> >
> > $$
> > = \sqrt{(8.2)^2 + \left(8.2\sqrt{3}\right)^2}
> > $$
> >
> > $$
> > = \sqrt{67.24 + 201.72}
> > $$
> >
> > $$
> > = \sqrt{268.96}
> > $$
> >
> > $$
> > = \boxed{\enspace 16.4\,\text{m\,s}^{-1} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(খ) নিক্ষেপের $t = 2\,\text{s}$ পর বেগের কোণ ও সরণ যাচাই:**
> >
> > $t = 2\,\text{s}$ পর বেগের উপাংশদ্বয়:
> >
> > $$
> > v_x = u\cos 0^\circ = 8.2\,\text{m\,s}^{-1}
> > $$
> >
> > $$
> > v_y = u\sin 0^\circ - gt = 0 - 9.8 \times 2 = -19.6\,\text{m\,s}^{-1}
> > $$
> >
> > অনুভূমিকের সাথে বেগের নতি কোণ $\theta$ হলে,
> >
> > $$
> > \tan\theta = \frac{|v_y|}{v_x} = \frac{19.6}{8.2} \approx 2.39
> > $$
> >
> > $$
> > \Rightarrow \theta = \tan^{-1}(2.39) = 67.3^\circ \quad (\text{নিচের দিকে})
> > $$
> >
> > আবার, $t = 2\,\text{s}$ পর অনুভূমিক সরণ,
> >
> > $$
> > x = (u\cos 0^\circ)t = 8.2 \times 2 = 16.4\,\text{m}
> > $$
> >
> > এবং উল্লম্ব সরণের মান (নিচের দিকে),
> >
> > $$
> > |y| = \left|u\sin 0^\circ \cdot t - \frac{1}{2}gt^2\right|
> > $$
> >
> > $$
> > = \frac{1}{2} \times 9.8 \times 2^2 = 19.6\,\text{m}
> > $$
> >
> > দেখা যাচ্ছে, $2\,\text{s}$ পর $\theta = 67.3^\circ$ এবং $x \neq |y|$ ($16.4\,\text{m} \neq 19.6\,\text{m}$)। অতএব, **করিমের ধারণা সঠিক ছিল না।**

---

### প্রাসের গতিপথের সমীকরণ (Equation of Trajectory)

$$\boxed{\enspace y = x\tan\theta_0 - \frac{gx^2}{2u^2\cos^2\theta_0} \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  \draw[->, thick] (0.8, 0.8) -- (8.2, 0.8) node[right] {$x$};
  \draw[->, thick] (0.8, 0.8) -- (0.8, 4.2) node[above] {$y$};

  % Parabolic path
  \draw[very thick, blue] plot[domain=0:6.4, samples=80] ({0.8 + \x}, {0.8 + 1.45*\x - 0.2266*\x*\x});

  % Initial velocity and components
  \draw[->, very thick, red] (0.8, 0.8) -- (2.3, 2.8);
  \node[above left, red] at (1.65, 2.0) {$u$};
  \draw[thick, orange] (1.55, 0.8) arc (0:53:0.75);
  \node[orange] at (1.82, 1.15) {$\theta_0$};

  \node[below, teal] at (2.4, 0.72) {$u_x = u\cos\theta_0$};
  \node[left, teal] at (0.75, 2.4) {$u_y = u\sin\theta_0$};

  % Highest point
  \fill[red] (4.0, 3.12) circle (0.09);
  \draw[->, thick, teal] (4.0, 3.12) -- (5.1, 3.12) node[right] {$v_x$};
  \node[above, red] at (4.0, 3.22) {$v_y = 0$};
  \draw[<->, thick, gray] (4.0, 0.8) -- (4.0, 3.12);
  \node[left, gray] at (3.95, 1.95) {$H$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof: প্রাসের গতিপথ একটি পরাবৃত্ত (Parabola)
> ধরি, একটি বস্তুকে মূলবিন্দু $(0, 0)$ হতে $u$ আদিবেগে অনুভূমিকের সাথে $\theta_0$ কোণে শূন্যে নিক্ষেপ করা হলো। $t$ সময় পর বস্তুটির অবস্থান $(x, y)$।
>
> $x$-অক্ষ বরাবর অনুভূমিক সরণ ($a_x = 0$),
>
> $$
> x = u_x t = (u\cos\theta_0)t
> $$
>
> $$
> \Rightarrow t = \frac{x}{u\cos\theta_0} \qquad \dots\enspace (i)
> $$
>
> $y$-অক্ষ বরাবর উল্লম্ব সরণ ($a_y = -g$),
>
> $$
> y = u_y t + \frac{1}{2}a_y t^2
> $$
>
> $$
> \Rightarrow y = (u\sin\theta_0)t - \frac{1}{2}gt^2 \qquad \dots\enspace (ii)
> $$
>
> সমীকরণ $(i)$ হতে $t$-এর মান সমীকরণ $(ii)$-এ বসিয়ে পাই,
>
> $$
> y = u\sin\theta_0 \left(\frac{x}{u\cos\theta_0}\right) - \frac{1}{2}g\left(\frac{x}{u\cos\theta_0}\right)^2
> $$
>
> $$
> \Rightarrow y = x\tan\theta_0 - \frac{gx^2}{2u^2\cos^2\theta_0}
> $$
>
> নির্দিষ্ট $u$ ও $\theta_0$-এর জন্য ধ্রুবকদ্বয় $a = \tan\theta_0$ এবং $b = \frac{g}{2u^2\cos^2\theta_0}$ ধরলে সমীকরণটি দাঁড়ায়:
>
> $$
> y = ax - bx^2
> $$
>
> এখানে $y$-এর ঘাত $1$ এবং $x$-এর ঘাত $2$। সুতরাং এটি একটি **পরাবৃত্তের (Parabola)** সমীকরণ নির্দেশ করে। অতএব, **প্রাসের গতিপথ পরাবৃত্তাকার।**

---

## প্রাসের গুরুত্বপূর্ণ রাশিসমূহ ও সূত্র প্রমাণ

### ১. সর্বোচ্চ উচ্চতা ($H$)

$$\boxed{\enspace H = \frac{u^2\sin^2\theta_0}{2g} \enspace}$$

> [!tip]- Proof: সর্বোচ্চ উচ্চতা ($H = \frac{u^2\sin^2\theta_0}{2g}$)
> প্রাসের সর্বোচ্চ উচ্চতায় বেগের উল্লম্ব উপাংশ $v_y = 0$। এখানে আদি উল্লম্ব বেগ $u_y = u\sin\theta_0$, ত্বরণ $a_y = -g$ এবং উল্লম্ব সরণ $y = H$।
>
> আমরা জানি,
>
> $$
> v_y^2 = u_y^2 + 2a_y y
> $$
>
> মান বসিয়ে পাই,
>
> $$
> 0^2 = (u\sin\theta_0)^2 + 2(-g)H
> $$
>
> $$
> \Rightarrow 2gH = u^2\sin^2\theta_0
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace H = \frac{u^2\sin^2\theta_0}{2g} \enspace}
> $$

---

### ২. সর্বোচ্চ উচ্চতায় উঠতে সময় ($t$)

$$\boxed{\enspace t = \frac{u\sin\theta_0}{g} \enspace}$$

> [!tip]- Proof: উত্থানকাল ($t = \frac{u\sin\theta_0}{g}$)
> সর্বোচ্চ উচ্চতায় $v_y = 0$।
>
> আমরা জানি,
>
> $$
> v_y = u_y + a_y t
> $$
>
> $$
> \Rightarrow 0 = u\sin\theta_0 - gt
> $$
>
> $$
> \Rightarrow gt = u\sin\theta_0
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace t = \frac{u\sin\theta_0}{g} \enspace}
> $$
>
> *(অনুরূপভাবে, সর্বোচ্চ উচ্চতা থেকে পুনরায় নিক্ষেপতলে/ভূমিতে নেমে আসতেও সমান সময় $t = \frac{u\sin\theta_0}{g}$ লাগে।)*

---

### ৩. উড্ডয়নকাল বা বিচরণকাল ($T$)

> প্রাসটি নিক্ষেপের মুহূর্ত থেকে শূন্যে বিচরণ করে পুনরায় নিক্ষেপতলে ফিরে আসতে মোট যে সময় নেয়, তাকে **উড্ডয়নকাল বা বিচরণকাল ($T$)** বলে।

$$\boxed{\enspace T = \frac{2u\sin\theta_0}{g} \enspace}$$

> [!tip]- Proof: উড্ডয়নকাল ($T = \frac{2u\sin\theta_0}{g}$)
> প্রাসটি পুনরায় নিক্ষেপতলে ফিরে এলে এর উল্লম্ব সরণ $y = 0$ এবং অতিক্রান্ত সময় $t = T$।
>
> আমরা জানি,
>
> $$
> y = (u\sin\theta_0)t - \frac{1}{2}gt^2
> $$
>
> মান বসিয়ে পাই,
>
> $$
> 0 = (u\sin\theta_0)T - \frac{1}{2}gT^2
> $$
>
> $$
> \Rightarrow T\left(u\sin\theta_0 - \frac{1}{2}gT\right) = 0
> $$
>
> সুতরাং, $T = 0$ (নিক্ষেপের প্রারম্ভিক মুহূর্ত) অথবা,
>
> $$
> u\sin\theta_0 - \frac{1}{2}gT = 0
> $$
>
> $$
> \Rightarrow \frac{1}{2}gT = u\sin\theta_0
> $$
>
> $$
> \Rightarrow gT = 2u\sin\theta_0
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace T = \frac{2u\sin\theta_0}{g} \enspace}
> $$

---

### ৪. অনুভূমিক পাল্লা ($R$)

> তীর্যকভাবে নিক্ষিপ্ত কোনো প্রাস নিক্ষেপতলে পৌঁছাতে (অর্থাৎ উড্ডয়নকাল/বিচরণকালের সময়ে) অনুভূমিকভাবে যতটুকু দূরত্ব অতিক্রম করে, তাকে **অনুভূমিক পাল্লা ($R$)** বলে।

$$\boxed{\enspace R = \frac{u^2\sin 2\theta_0}{g} \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Elevated launch platform and ground below
  \draw[thick] (0.8, 2.2) -- (2.0, 2.2) -- (2.0, 0.8);
  \draw[->, very thick] (0.6, 0.8) -- (8.8, 0.8);

  % Projection plane y = 0
  \draw[thick, gray] (2.0, 2.2) -- (7.2, 2.2);

  % Parabolic curve starting at (2.0, 2.2), crossing y=2.2 at (6.4, 2.2), landing on ground at (7.55, 0.8)
  \draw[very thick, blue] plot[domain=0:5.52, samples=80] ({2.0 + \x}, {2.2 + 0.88*\x - 0.2*\x*\x});

  % Points at launch and at y=0 return
  \fill[blue] (2.0, 2.2) circle (0.1);
  \fill[red] (6.4, 2.2) circle (0.1);
  \node[above right, red] at (6.45, 2.25) {$y = 0$};

  % Range R along y = 0
  \draw[<->, very thick, teal] (2.0, 2.2) -- (6.3, 2.2);
  \node[below, teal] at (4.2, 2.15) {$R$};

  % Total horizontal distance x on ground below
  \draw[<->, thick, red] (2.0, 0.42) -- (7.52, 0.42);
  \node[below, red] at (4.76, 0.38) {$x\ (\mathrm{below\ projection\ plane})$};
\end{tikzpicture}
\end{document}
```

> [!warning] পাল্লা ($R$) বনাম অনুভূমিক দূরত্ব ($x$)
> উপরের চিত্রটি লক্ষ করো: কোনো প্রাসকে ভবনের ছাদ বা উঁচু স্থান থেকে তীর্যকভাবে নিক্ষেপ করলে, **নিক্ষেপতল ($y = 0$) পর্যন্ত অনুভূমিক দূরত্বই কেবল অনুভূমিক পাল্লা $R$**। প্রাসটি নিক্ষেপতলের নিচে ভূমিতে গিয়ে পড়লে মোট অনুভূমিক দূরত্ব $x > R$ হবে; সেক্ষেত্রে সরাসরি $R = \frac{u^2\sin 2\theta_0}{g}$ ব্যবহার করা যাবে না, বরং $x = (u\cos\theta_0)t$ ব্যবহার করতে হবে।

> [!tip]- Proof: অনুভূমিক পাল্লা ($R = \frac{u^2\sin 2\theta_0}{g}$)
> আমরা জানি, $t$ সময়ে প্রাসের অনুভূমিক সরণ,
>
> $$
> x = (u\cos\theta_0)t
> $$
>
> বিচরণকাল $t = T = \frac{2u\sin\theta_0}{g}$ হলে অনুভূমিক সরণ $x = R$। মান বসিয়ে পাই,
>
> $$
> R = u\cos\theta_0 \cdot \frac{2u\sin\theta_0}{g}
> $$
>
> $$
> = \frac{u^2 (2\sin\theta_0\cos\theta_0)}{g}
> $$
>
> যেহেতু ত্রিকোণমিতি হতে $2\sin\theta_0\cos\theta_0 = \sin 2\theta_0$, তাই
>
> $$
> \boxed{\enspace R = \frac{u^2\sin 2\theta_0}{g} \enspace}
> $$

---

### ৫. সর্বোচ্চ অনুভূমিক পাল্লা ($R_{\max}$)

$$\boxed{\enspace R_{\max} = \frac{u^2}{g} \quad (\text{যখন } \theta_0 = 45^\circ) \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Left Panel: Vertical throw theta = 90 deg -> R = 0
  \draw[very thick] (0.5, 1.4) -- (2.6, 1.4);
  \fill[blue] (1.55, 1.5) circle (0.1);
  \draw[->, very thick, blue] (1.55, 1.6) -- (1.55, 4.3);
  \draw[->, thick, red] (1.55, 4.3) -- (1.55, 2.7);
  \draw[thick, orange] (1.95, 1.4) arc (0:90:0.4);
  \node[right, orange] at (1.92, 1.72) {$90^\circ$};
  \node at (1.55, 0.7) {$R = 0$};

  % Right Panel: Family of trajectories for varying theta_0
  \draw[very thick] (3.8, 1.4) -- (9.8, 1.4);
  \fill[black] (4.0, 1.4) circle (0.09);

  % 15 deg (low, short)
  \draw[thick, gray] plot[domain=0:2.6, samples=60] ({4.0 + \x}, {1.4 + 0.27*\x - 0.104*\x*\x});
  % 30 deg (medium)
  \draw[thick, teal] plot[domain=0:4.5, samples=60] ({4.0 + \x}, {1.4 + 0.58*\x - 0.129*\x*\x});
  % 45 deg (max range!)
  \draw[very thick, red] plot[domain=0:5.2, samples=60] ({4.0 + \x}, {1.4 + 1.0*\x - 0.1923*\x*\x});
  \node[above right, red] at (7.5, 2.55) {$45^\circ\ (R_{\max})$};
  % 60 deg (same range as 30 deg, higher)
  \draw[thick, blue] plot[domain=0:4.5, samples=60] ({4.0 + \x}, {1.4 + 1.73*\x - 0.384*\x*\x});
  % 75 deg (same range as 15 deg, very high)
  \draw[thick, purple] plot[domain=0:2.6, samples=60] ({4.0 + \x}, {1.4 + 3.2*\x - 1.23*\x*\x});

  % Arrows below showing R increasing (0 -> 45) then decreasing (45 -> 90)
  \draw[->, thick, teal] (4.0, 0.95) -- (9.2, 0.95);
  \node[right, teal] at (9.25, 0.95) {$0^\circ \to 45^\circ$};
  \draw[->, thick, blue] (9.2, 0.45) -- (4.0, 0.45);
  \node[right, blue] at (9.25, 0.45) {$45^\circ \to 90^\circ$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof: সর্বোচ্চ অনুভূমিক পাল্লা ($R_{\max} = \frac{u^2}{g}$)
> নির্দিষ্ট আদিবেগ $u$-এর জন্য অনুভূমিক পাল্লা,
>
> $$
> R = \frac{u^2\sin 2\theta_0}{g}
> $$
>
> এখানে $u$ ও $g$ ধ্রুবক হওয়ায় $R \propto \sin 2\theta_0$।
>
> সুতরাং $R$-এর মান সর্বোচ্চ হবে যখন $\sin 2\theta_0$-এর মান সর্বোচ্চ অর্থাৎ $1$ হবে।
>
> $$
> \sin 2\theta_0 = 1
> $$
>
> $$
> \Rightarrow \sin 2\theta_0 = \sin 90^\circ
> $$
>
> $$
> \Rightarrow 2\theta_0 = 90^\circ
> $$
>
> $$
> \Rightarrow \theta_0 = \frac{90^\circ}{2} = 45^\circ
> $$
>
> অর্থাৎ অনুভূমিকের সাথে $45^\circ$ কোণে নিক্ষেপ করলে পাল্লা সর্বোচ্চ হয়:
>
> $$
> R_{\max} = \frac{u^2 \sin(2 \times 45^\circ)}{g}
> $$
>
> $$
> = \boxed{\enspace \frac{u^2}{g} \enspace}
> $$
>
> *(বিশেষ ক্ষেত্র: $\theta_0 = 90^\circ$ হলে অর্থাৎ খাড়া উপরে নিক্ষেপ করলে $R = \frac{u^2 \sin(2 \times 90^\circ)}{g} = \frac{u^2 \sin 180^\circ}{g} = 0$।)*

---

### খাড়া নিক্ষিপ্ত বস্তু বনাম তীর্যকভাবে নিক্ষিপ্ত প্রাসের সূত্রের তুলনা

| ভৌত রাশি | খাড়া উপরে নিক্ষিপ্ত বস্তু ($\theta_0 = 90^\circ$) | তীর্যকভাবে নিক্ষিপ্ত প্রাস ($\theta_0$) |
| :--- | :--- | :--- |
| **সর্বোচ্চ উচ্চতা** | $$h_{\max} = \frac{u^2}{2g}$$ | $$H = \frac{u^2\sin^2\theta_0}{2g}$$ |
| **সর্বোচ্চ উচ্চতায় উঠতে সময়** | $$t = \frac{u}{g}$$ | $$t = \frac{u\sin\theta_0}{g}$$ |
| **সর্বোচ্চ উচ্চতা হতে নামতে সময়** | $$t = \frac{u}{g}$$ | $$t = \frac{u\sin\theta_0}{g}$$ |
| **উড্ডয়নকাল / বিচরণকাল** | $$T = \frac{2u}{g}$$ | $$T = \frac{2u\sin\theta_0}{g}$$ |
| **অনুভূমিক পাল্লা** | $$R = 0$$ | $$R = \frac{u^2\sin 2\theta_0}{g}$$ |

---

### ৬. পাল্লা ($R$)-এর মাধ্যমে প্রাসের গতিপথের সমীকরণ

$$\boxed{\enspace y = x\tan\theta_0\left(1 - \frac{x}{R}\right) \enspace}$$

> [!tip]- Proof: $y = x\tan\theta_0\left(1 - \frac{x}{R}\right)$
> প্রাসের গতিপথের সাধারণ সমীকরণ হতে পাই,
>
> $$
> y = x\tan\theta_0 - \frac{gx^2}{2u^2\cos^2\theta_0}
> $$
>
> উভয় পদ থেকে $x\tan\theta_0$ কমন নিয়ে পাই,
>
> $$
> y = x\tan\theta_0\left(1 - \frac{gx^2}{2u^2\cos^2\theta_0 \cdot x\tan\theta_0}\right)
> $$
>
> $$
> = x\tan\theta_0\left(1 - \frac{gx}{2u^2\cos^2\theta_0 \cdot \frac{\sin\theta_0}{\cos\theta_0}}\right)
> $$
>
> $$
> = x\tan\theta_0\left(1 - \frac{gx}{u^2 (2\sin\theta_0\cos\theta_0)}\right)
> $$
>
> $$
> = x\tan\theta_0\left(1 - \frac{gx}{u^2\sin 2\theta_0}\right)
> $$
>
> $$
> = x\tan\theta_0\left(1 - \frac{x}{\frac{u^2\sin 2\theta_0}{g}}\right)
> $$
>
> যেহেতু অনুভূমিক পাল্লা $R = \frac{u^2\sin 2\theta_0}{g}$, তাই
>
> $$
> \boxed{\enspace y = x\tan\theta_0\left(1 - \frac{x}{R}\right) \enspace}
> $$

---

### ৭. সর্বোচ্চ উচ্চতা ($H$) ও অনুভূমিক পাল্লা ($R$)-এর মধ্যে সম্পর্ক

$$\boxed{\enspace \tan\theta_0 = \frac{4H}{R} \enspace}$$

> [!tip]- Proof: $\tan\theta_0 = \frac{4H}{R}$
> আমরা জানি,
>
> $$
> H = \frac{u^2\sin^2\theta_0}{2g} \qquad \dots\enspace (i)
> $$
>
> $$
> R = \frac{u^2\sin 2\theta_0}{g} \qquad \dots\enspace (ii)
> $$
>
> সমীকরণ $(i)$-কে সমীকরণ $(ii)$ দ্বারা ভাগ করে পাই,
>
> $$
> \frac{H}{R} = \frac{u^2\sin^2\theta_0}{2g} \times \frac{g}{u^2\sin 2\theta_0}
> $$
>
> $$
> \Rightarrow \frac{H}{R} = \frac{\sin^2\theta_0}{2 \times 2\sin\theta_0\cos\theta_0}
> $$
>
> $$
> \Rightarrow \frac{H}{R} = \frac{\sin\theta_0}{4\cos\theta_0}
> $$
>
> $$
> \Rightarrow \frac{H}{R} = \frac{\tan\theta_0}{4}
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace \tan\theta_0 = \frac{4H}{R} \enspace}
> $$

---

### ৮. সমান অনুভূমিক পাল্লার শর্ত (পূরক কোণ: $\theta_0$ ও $90^\circ - \theta_0$)

> একটি নির্দিষ্ট আদিবেগে কোনো প্রাসকে অনুভূমিকের সাথে $\theta_0$ কোণে এবং $(90^\circ - \theta_0)$ কোণে (অর্থাৎ পরস্পর পূরক দুটি কোণে) নিক্ষেপ করলে উভয় ক্ষেত্রেই প্রাসের অনুভূমিক পাল্লা ($R$) সমান থাকে।

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  \draw[->, thick] (0.8, 0.8) -- (8.4, 0.8) node[right] {$x$};
  \draw[->, thick] (0.8, 0.8) -- (0.8, 4.4) node[above] {$y$};

  % Lower trajectory (theta_0)
  \draw[very thick, blue] plot[domain=0:6.4, samples=80] ({0.8 + \x}, {0.8 + 0.72*\x - 0.1125*\x*\x});
  \node[above, blue] at (4.0, 2.0) {$\theta_0$};

  % Higher complementary trajectory (90 - theta_0)
  \draw[very thick, red] plot[domain=0:6.4, samples=80] ({0.8 + \x}, {0.8 + 2.0*\x - 0.3125*\x*\x});
  \node[above, red] at (4.0, 4.05) {$90^\circ - \theta_0$};

  % Common landing point
  \fill[teal] (7.2, 0.8) circle (0.11);
  \draw[<->, thick, teal] (0.8, 0.32) -- (7.2, 0.32);
  \node[below, teal] at (4.0, 0.28) {$R_1 = R_2 = R$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof: পদ্ধতি ১ (সরাসরি প্রতিস্থাপন পদ্ধতি)
> ধরি, $\theta_0$ কোণে নিক্ষিপ্ত প্রাসের অনুভূমিক পাল্লা $R_1$ এবং $(90^\circ - \theta_0)$ কোণে নিক্ষিপ্ত প্রাসের অনুভূমিক পাল্লা $R_2$।
>
> প্রথম ক্ষেত্রে,
>
> $$
> R_1 = \frac{u^2\sin 2\theta_0}{g}
> $$
>
> দ্বিতীয় ক্ষেত্রে,
>
> $$
> R_2 = \frac{u^2\sin 2(90^\circ - \theta_0)}{g}
> $$
>
> $$
> = \frac{u^2\sin(180^\circ - 2\theta_0)}{g}
> $$
>
> যেহেতু $\sin(180^\circ - 2\theta_0) = \sin 2\theta_0$, তাই
>
> $$
> R_2 = \frac{u^2\sin 2\theta_0}{g} = R_1
> $$
>
> অতএব, $\theta_0$ এবং $(90^\circ - \theta_0)$ কোণে নিক্ষেপের জন্য প্রাসের অনুভূমিক পাল্লা সমান। **(প্রমাণিত)**

> [!tip]- Proof: পদ্ধতি ২ (মূল প্রমাণ — দ্বিঘাত সমীকরণের সাহায্যে)
> আমরা জানি, অনুভূমিক পাল্লা,
>
> $$
> R = \frac{u^2\sin 2\theta_0}{g}
> $$
>
> $$
> \Rightarrow \sin 2\theta_0 = \frac{Rg}{u^2}
> $$
>
> ত্রিকোণমিতিক সূত্র $\sin 2\theta_0 = \frac{2\tan\theta_0}{1 + \tan^2\theta_0}$ বসিয়ে পাই,
>
> $$
> \frac{2\tan\theta_0}{1 + \tan^2\theta_0} = \frac{Rg}{u^2}
> $$
>
> $$
> \Rightarrow Rg + Rg\tan^2\theta_0 = 2u^2\tan\theta_0
> $$
>
> $$
> \Rightarrow Rg\tan^2\theta_0 - 2u^2\tan\theta_0 + Rg = 0
> $$
>
> এটি $\tan\theta_0$-এর একটি দ্বিঘাত সমীকরণ ($ax^2 + bx + c = 0$ আকারের, যেখানে $a = Rg, \; b = -2u^2, \; c = Rg$)। এর দুটি মূল $\tan\theta_{01}$ এবং $\tan\theta_{02}$ হলে, মূলদ্বয়ের গুণফল,
>
> $$
> \tan\theta_{01} \cdot \tan\theta_{02} = \frac{c}{a} = \frac{Rg}{Rg} = 1
> $$
>
> $$
> \Rightarrow \tan\theta_{01} = \frac{1}{\tan\theta_{02}}
> $$
>
> $$
> \Rightarrow \tan\theta_{01} = \cot\theta_{02}
> $$
>
> $$
> \Rightarrow \tan\theta_{01} = \tan(90^\circ - \theta_{02})
> $$
>
> $$
> \Rightarrow \theta_{01} = 90^\circ - \theta_{02}
> $$
>
> $$
> \Rightarrow \theta_{01} + \theta_{02} = 90^\circ
> $$
>
> অতএব, $\theta_{02} = 90^\circ - \theta_{01}$। অর্থাৎ একই পাল্লা $R$-এর জন্য দুটি পূরক নিক্ষেপণ কোণ বিদ্যমান। **(প্রমাণিত)**

---

## প্রাসের উচ্চতর গাণিতিক সমস্যাবলি

> [!important] 47: একটি প্রাসকে কত কোণে নিক্ষেপ করলে এর অনুভূমিক পাল্লা সর্বোচ্চ উচ্চতার দ্বিগুণ হবে?
>
> > [!tip]- Solution
> >
> > প্রশ্নমতে,  
> > অনুভূমিক পাল্লা, $R = 2H$
> >
> > আমরা জানি, সর্বোচ্চ উচ্চতা ($H$) ও অনুভূমিক পাল্লা ($R$)-এর মধ্যকার সম্পর্ক,
> >
> > $$
> > \tan\theta_0 = \frac{4H}{R}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > \tan\theta_0 = \frac{4H}{2H}
> > $$
> >
> > $$
> > \Rightarrow \tan\theta_0 = 2
> > $$
> >
> > $$
> > \Rightarrow \theta_0 = \tan^{-1}(2)
> > $$
> >
> > $$
> > \Rightarrow \theta_0 = \boxed{\enspace 63.435^\circ \enspace}
> > $$

> [!important] 48: একটি প্রাসকে $u$ আদিবেগে অনুভূমিকের সাথে $\theta_0$ কোণে নিক্ষেপ করা হলো। নিক্ষেপের কতক্ষণ পর এর আদিবেগ ($\vec{u}$) এবং শেষবেগ ($\vec{v}$) পরস্পর লম্ব হবে?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Ground
>   \draw[thick] (0.6, 0.8) -- (8.8, 0.8);
>
>   % Parabolic trajectory
>   \draw[very thick, blue] plot[domain=0:6.8, samples=80] ({1.0 + \x}, {0.8 + 1.8*\x - 0.2647*\x*\x});
>
>   % Initial velocity line extended upward (slope = 1.8)
>   \fill[black] (1.0, 0.8) circle (0.1);
>   \draw[->, very thick, red] (1.0, 0.8) -- (2.1, 2.78);
>   \draw[thick, red] (2.1, 2.78) -- (3.0, 4.4);
>   \node[left, red] at (1.6, 2.3) {$\vec{u}$};
>   \node[below, teal] at (2.3, 0.72) {$u_x = u\cos\theta_0$};
>   \node[left, teal] at (0.95, 1.8) {$u_y = u\sin\theta_0$};
>
>   % Point at time t where v is perpendicular to u (slope = -1/1.8 = -0.556)
>   % At x = 4.45 on curve: X = 5.45, Y = 0.8 + 1.8*4.45 - 0.2647*4.45^2 = 3.57
>   \fill[teal] (5.45, 3.57) circle (0.1);
>   \node[below left, teal] at (5.38, 3.45) {$t = ?$};
>
>   % Tangent vector v extended backward to intersect u-line at (2.7, 3.86)
>   % Slope from (2.7, 3.86) to (5.45, 3.57) -> adjust exact intersection:
>   % Line u: y - 0.8 = 1.8(x - 1.0) => y = 1.8x - 1.0
>   % Line through (5.45, 3.57) with slope -0.556: y - 3.57 = -0.556(x - 5.45) => y = -0.556x + 6.60
>   % Intersection: 2.356x = 7.60 => x = 3.226, y = 4.81 (let's use x=4.45 -> shift scale slightly so it fits nicely)
>   \draw[thick, red] (3.0, 4.4) -- (3.35, 5.03);
>   \draw[thick, orange] (3.23, 4.81) -- (5.45, 3.57);
>   \draw[->, very thick, orange] (5.45, 3.57) -- (7.45, 2.46) node[right] {$\vec{v}$};
>
>   % Right angle symbol at intersection (3.23, 4.81)
>   \draw[thick, black] (3.12, 4.61) -- (3.31, 4.50) -- (3.42, 4.70);
>   \node[below, black] at (3.65, 4.45) {$90^\circ$};
>
>   % Components vx, vy at (5.45, 3.57)
>   \draw[->, thick, blue] (5.45, 3.57) -- (7.15, 3.57) node[right] {$v_x$};
>   \draw[->, thick, red] (5.45, 3.57) -- (5.45, 2.25) node[right] {$v_y$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > ভেক্টর রূপে প্রাসের আদিবেগ,
> >
> > $$
> > \vec{u} = u_x\hat{i} + u_y\hat{j}
> > $$
> >
> > $$
> > \Rightarrow \vec{u} = (u\cos\theta_0)\hat{i} + (u\sin\theta_0)\hat{j}
> > $$
> >
> > ধরি, $t$ সময় পর প্রাসের শেষবেগ $\vec{v}$ আদিবেগ $\vec{u}$-এর ওপর লম্ব হয়। $t$ সময়ে প্রাসের বেগ,
> >
> > $$
> > \vec{v} = v_x\hat{i} + v_y\hat{j}
> > $$
> >
> > $$
> > \Rightarrow \vec{v} = (u\cos\theta_0)\hat{i} + (u\sin\theta_0 - gt)\hat{j}
> > $$
> >
> > যেহেতু $\vec{u}$ এবং $\vec{v}$ পরস্পর লম্ব ($90^\circ$), তাই এদের ডট গুণফল শূন্য হবে ($\vec{u} \cdot \vec{v} = 0$)।
> >
> > $$
> > \vec{u} \cdot \vec{v} = 0
> > $$
> >
> > $$
> > \Rightarrow u^2\cos^2\theta_0 + u\sin\theta_0(u\sin\theta_0 - gt) = 0
> > $$
> >
> > $$
> > \Rightarrow u^2\cos^2\theta_0 + u^2\sin^2\theta_0 - u\sin\theta_0 \cdot gt = 0
> > $$
> >
> > $$
> > \Rightarrow u^2\left(\cos^2\theta_0 + \sin^2\theta_0\right) - u\sin\theta_0 \cdot gt = 0
> > $$
> >
> > যেহেতু $\cos^2\theta_0 + \sin^2\theta_0 = 1$, তাই
> >
> > $$
> > u^2 - u\sin\theta_0 \cdot gt = 0
> > $$
> >
> > $$
> > \Rightarrow (u\sin\theta_0)gt = u^2
> > $$
> >
> > $$
> > \Rightarrow t = \frac{u^2}{u\sin\theta_0 \cdot g}
> > $$
> >
> > অতএব,
> >
> > $$
> > \boxed{\enspace t = \frac{u}{g\sin\theta_0} \enspace}
> > $$

> [!important] 49: অনুভূমিকের সাথে $30^\circ$ কোণে $30\,\text{m\,s}^{-1}$ বেগে একটি বস্তুকে নিক্ষেপ করা হলো।  
> (i) সর্বোচ্চ উচ্চতা কত?  
> (ii) সর্বোচ্চ উচ্চতায় উঠতে সময় কত?  
> (iii) উড্ডয়নকাল/বিচরণকাল কত?  
> (iv) অনুভূমিক পাল্লা কত?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > আদিবেগ, $u = 30\,\text{m\,s}^{-1}$  
> > নিক্ষেপণ কোণ, $\theta_0 = 30^\circ$
> >
> > ---
> >
> > $\Rightarrow$ **(i) সর্বোচ্চ উচ্চতা ($H$):**
> >
> > $$
> > H = \frac{u^2\sin^2\theta_0}{2g}
> > $$
> >
> > $$
> > = \frac{(30)^2 \sin^2 30^\circ}{2 \times 9.8}
> > $$
> >
> > $$
> > = \frac{900 \times 0.25}{19.6}
> > $$
> >
> > $$
> > = \boxed{\enspace 11.48\,\text{m} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ii) সর্বোচ্চ উচ্চতায় উঠতে সময় ($t$):**
> >
> > $$
> > t = \frac{u\sin\theta_0}{g}
> > $$
> >
> > $$
> > = \frac{30\sin 30^\circ}{9.8}
> > $$
> >
> > $$
> > = \frac{15}{9.8}
> > $$
> >
> > $$
> > = \boxed{\enspace 1.53\,\text{s} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(iii) উড্ডয়নকাল/বিচরণকাল ($T$):**
> >
> > $$
> > T = \frac{2u\sin\theta_0}{g}
> > $$
> >
> > $$
> > = \frac{2 \times 30 \times \sin 30^\circ}{9.8}
> > $$
> >
> > $$
> > = \frac{30}{9.8}
> > $$
> >
> > $$
> > = \boxed{\enspace 3.06\,\text{s} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(iv) অনুভূমিক পাল্লা ($R$):**
> >
> > $$
> > R = \frac{u^2\sin 2\theta_0}{g}
> > $$
> >
> > $$
> > = \frac{30^2 \times \sin(2 \times 30^\circ)}{9.8}
> > $$
> >
> > $$
> > = \frac{900 \times \sin 60^\circ}{9.8}
> > $$
> >
> > $$
> > = \boxed{\enspace 79.53\,\text{m} \enspace}
> > $$

> [!important] 50: অনুভূমিকের সাথে $30^\circ$ কোণে ভূপৃষ্ঠ থেকে $50\,\text{m\,s}^{-1}$ বেগে একটি বল ছোঁড়া হলো। বলটি অনুভূমিকভাবে $50\,\text{m}$ দূরের কোনো দেয়ালকে কত উচ্চতায় আঘাত করবে?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Ground and wall
>   \draw[very thick] (0.6, 0.8) -- (7.6, 0.8);
>   \fill[gray!20] (6.4, 0.8) rectangle (7.0, 3.8);
>   \draw[very thick] (6.4, 0.8) rectangle (7.0, 3.8);
>
>   % Trajectory hitting wall at (6.4, 2.75)
>   \draw[very thick, blue] plot[domain=0:5.4, samples=80] ({1.0 + \x}, {0.8 + 0.577*\x - 0.04*\x*\x});
>   \fill[red] (6.4, 2.75) circle (0.1);
>
>   % Launch arrow
>   \draw[->, very thick, red] (1.0, 0.8) -- (2.6, 1.72);
>   \node[above left, red] at (2.1, 1.55) {$u = 50\,\mathrm{m\,s^{-1}}$};
>   \draw[thick, orange] (1.85, 0.8) arc (0:30:0.85);
>   \node[orange] at (2.15, 1.02) {$30^\circ$};
>
>   % Distance x = 50 m and hit height y
>   \draw[<->, thick, teal] (1.0, 0.35) -- (6.4, 0.35);
>   \node[below, teal] at (3.7, 0.3) {$x = 50\,\mathrm{m}$};
>
>   \draw[<->, thick, red] (7.45, 0.8) -- (7.45, 2.75);
>   \node[right, red] at (7.5, 1.78) {$y = ?$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > আদিবেগ, $u = 50\,\text{m\,s}^{-1}$  
> > নিক্ষেপণ কোণ, $\theta_0 = 30^\circ$  
> > দেয়ালের অনুভূমিক দূরত্ব, $x = 50\,\text{m}$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ১ (সময় $t$ নির্ণয়ের মাধ্যমে):**
> >
> > আমরা জানি,
> >
> > $$
> > x = (u\cos\theta_0)t
> > $$
> >
> > $$
> > \Rightarrow 50 = 50\cos 30^\circ \times t
> > $$
> >
> > $$
> > \Rightarrow t = \frac{1}{\cos 30^\circ} = \frac{2}{\sqrt{3}}\,\text{s}
> > $$
> >
> > অতএব, দেয়ালে আঘাতের উচ্চতা,
> >
> > $$
> > y = (u\sin\theta_0)t - \frac{1}{2}gt^2
> > $$
> >
> > $$
> > = 50\sin 30^\circ \left(\frac{2}{\sqrt{3}}\right) - 4.9\left(\frac{2}{\sqrt{3}}\right)^2
> > $$
> >
> > $$
> > = \frac{50}{\sqrt{3}} - 4.9 \times \frac{4}{3}
> > $$
> >
> > $$
> > = 28.867 - 6.533
> > $$
> >
> > $$
> > = \boxed{\enspace 22.33\,\text{m} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ২ (প্রাসের গতিপথের সমীকরণ ব্যবহার করে):**
> >
> > $$
> > y = x\tan\theta_0 - \frac{gx^2}{2u^2\cos^2\theta_0}
> > $$
> >
> > $$
> > = 50\tan 30^\circ - \frac{9.8 \times 50^2}{2 \times (50)^2 \times \cos^2 30^\circ}
> > $$
> >
> > $$
> > = 28.867 - \frac{4.9}{0.75}
> > $$
> >
> > $$
> > = \boxed{\enspace 22.33\,\text{m} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ৩ (অনুভূমিক পাল্লা $R$-এর সূত্র ব্যবহার করে):**
> >
> > প্রথমে অনুভূমিক পাল্লা,
> >
> > $$
> > R = \frac{u^2\sin 2\theta_0}{g} = \frac{50^2 \sin(2 \times 30^\circ)}{9.8} = 220.92\,\text{m}
> > $$
> >
> > এখন,
> >
> > $$
> > y = x\tan\theta_0\left(1 - \frac{x}{R}\right)
> > $$
> >
> > $$
> > = 50\tan 30^\circ\left(1 - \frac{50}{220.92}\right)
> > $$
> >
> > $$
> > = \boxed{\enspace 22.33\,\text{m} \enspace}
> > $$

> [!important] 51: একটি সমতল খেলার মাঠে নিক্ষিপ্ত কোনো ফুটবল ভূমিতে পড়ার আগে অনুভূমিকভাবে $17\,\text{m}$ দূরত্ব অতিক্রম করে। বলটি ভূমির $1.5\,\text{m}$ উপর থেকে অনুভূমিকের সাথে $16^\circ$ কোণে নিক্ষেপ করা হলে, বলের আদিবেগ কত?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Ground
>   \draw[very thick] (0.6, 0.8) -- (8.2, 0.8);
>
>   % Launch point 1.5 m above ground
>   \draw[thick, gray] (1.4, 0.8) -- (1.4, 2.1);
>   \draw[dashed, gray] (1.4, 2.1) -- (7.2, 2.1);
>   \fill[blue] (1.4, 2.1) circle (0.1);
>   \draw[<->, thick, red] (1.0, 0.8) -- (1.0, 2.1);
>   \node[left, red] at (0.95, 1.45) {$1.5\,\mathrm{m}$};
>
>   % Trajectory
>   \draw[very thick, blue] plot[domain=0:5.6, samples=80] ({1.4 + \x}, {2.1 + 0.45*\x - 0.1218*\x*\x});
>
>   % Initial velocity vector
>   \draw[->, very thick, red] (1.4, 2.1) -- (3.0, 2.75);
>   \node[above left, red] at (2.4, 2.6) {$u = ?$};
>   \draw[thick, orange] (2.25, 2.1) arc (0:22:0.85);
>   \node[orange] at (2.6, 2.28) {$16^\circ$};
>
>   % Horizontal range x = 17 m
>   \draw[<->, thick, teal] (1.4, 0.35) -- (7.0, 0.35);
>   \node[below, teal] at (4.2, 0.3) {$x = 17\,\mathrm{m}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > অনুভূমিক দূরত্ব, $x = 17\,\text{m}$  
> > নিক্ষেপ বিন্দু হতে ভূমির উল্লম্ব সরণ, $-y = -1.5\,\text{m}$  
> > নিক্ষেপণ কোণ, $\theta_0 = 16^\circ$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ১ (সময় $t$ নির্ণয়ের মাধ্যমে):**
> >
> > অনুভূমিক সরণ হতে পাই,
> >
> > $$
> > x = (u\cos\theta_0)t
> > $$
> >
> > $$
> > \Rightarrow 17 = u\cos 16^\circ \cdot t
> > $$
> >
> > $$
> > \Rightarrow ut = \frac{17}{\cos 16^\circ} = 17.685 \qquad \dots\enspace (i)
> > $$
> >
> > উল্লম্ব সরণ হতে পাই,
> >
> > $$
> > -y = +(u\sin\theta_0)t - \frac{1}{2}gt^2
> > $$
> >
> > $$
> > \Rightarrow -1.5 = (ut)\sin 16^\circ - 4.9t^2
> > $$
> >
> > সমীকরণ $(i)$ হতে $ut = 17.685$ বসিয়ে পাই,
> >
> > $$
> > -1.5 = 17.685 \times \sin 16^\circ - 4.9t^2
> > $$
> >
> > $$
> > \Rightarrow -1.5 = 4.875 - 4.9t^2
> > $$
> >
> > $$
> > \Rightarrow 4.9t^2 = 4.875 + 1.5 = 6.375
> > $$
> >
> > $$
> > \Rightarrow t^2 = \frac{6.375}{4.9} = 1.301
> > $$
> >
> > $$
> > \Rightarrow t = 1.1406\,\text{s}
> > $$
> >
> > অতএব, সমীকরণ $(i)$ হতে বলের আদিবেগ,
> >
> > $$
> > u = \frac{17.685}{1.1406}
> > $$
> >
> > $$
> > = \boxed{\enspace 15.505\,\text{m\,s}^{-1} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **পদ্ধতি ২ (প্রাসের গতিপথের সমীকরণ ব্যবহার করে):**
> >
> > $$
> > y = x\tan\theta_0 - \frac{gx^2}{2u^2\cos^2\theta_0}
> > $$
> >
> > মান বসিয়ে পাই ($y = -1.5\,\text{m}$),
> >
> > $$
> > -1.5 = 17\tan 16^\circ - \frac{9.8 \times 17^2}{2u^2\cos^2 16^\circ}
> > $$
> >
> > $$
> > \Rightarrow \frac{9.8 \times 17^2}{2u^2\cos^2 16^\circ} = 17\tan 16^\circ + 1.5
> > $$
> >
> > $$
> > \Rightarrow u^2 = \frac{9.8 \times 17^2}{\left(17\tan 16^\circ + 1.5\right) \times 2\cos^2 16^\circ}
> > $$
> >
> > $$
> > \Rightarrow u = \sqrt{\frac{9.8 \times 17^2}{\left(17\tan 16^\circ + 1.5\right) \times 2\cos^2 16^\circ}}
> > $$
> >
> > $$
> > = \boxed{\enspace 15.505\,\text{m\,s}^{-1} \enspace}
> > $$

> [!important] 52: মিরপুর স্টেডিয়ামে বাংলাদেশ ও পাকিস্তানের টি-টোয়েন্টি খেলা চলছে। ব্যাট করছে আফ্রিদি এবং বল করছে ক্যাপ্টেন অব দ্য টাইগার্স মাশরাফি। আফ্রিদি ব্যাট দিয়ে $25\,\text{m\,s}^{-1}$ বেগে অনুভূমিকের সাথে $40^\circ$ কোণে বলে আঘাত করে। রুবেল আফ্রিদি হতে $79.204\,\text{m}$ দূরে ফিল্ডিং করছিল। বলটি ক্যাচ ধরার জন্য রুবেল $5\,\text{m\,s}^{-1}$ সমবেগে সামনের দিকে দৌড়ে আসল।  
> (i) বলটি সর্বোচ্চ কত উচ্চতায় পৌঁছাবে?  
> (ii) মাশরাফি কি উইকেট পাবে? গাণিতিকভাবে ব্যাখ্যা কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Field ground
>   \draw[very thick, teal] (0.5, 1.0) -- (9.2, 1.0);
>
>   % Afridi (batsman) at x = 1.0
>   \fill[blue] (1.0, 1.0) circle (0.1);
>   \node[below, blue] at (1.0, 0.85) {$\mathrm{Afridi}$};
>
>   % Parabolic ball path landing at x = 6.6
>   \draw[very thick, red] plot[domain=0:5.6, samples=80] ({1.0 + \x}, {1.0 + 1.25*\x - 0.2232*\x*\x});
>   \draw[->, very thick, blue] (1.0, 1.0) -- (2.3, 2.25);
>   \node[above left, blue] at (1.85, 1.85) {$u = 25\,\mathrm{m\,s^{-1}}$};
>   \draw[thick, orange] (1.75, 1.0) arc (0:44:0.75);
>   \node[orange] at (2.1, 1.25) {$40^\circ$};
>
>   % Max height H
>   \draw[<->, thick, blue] (3.8, 1.0) -- (3.8, 2.75);
>   \node[right, blue] at (3.85, 1.88) {$H$};
>
>   % Rubel (fielder) at x = 8.4 running left
>   \draw[thick, teal] (8.4, 1.0) -- (8.4, 1.75);
>   \fill[teal!30] (8.4, 1.92) circle (0.15);
>   \draw[thick, teal] (8.4, 1.92) circle (0.15);
>   \draw[->, very thick, teal] (8.15, 1.65) -- (6.95, 1.65);
>   \node[above, teal] at (7.6, 1.72) {$5\,\mathrm{m\,s^{-1}}$};
>   \node[below, teal] at (8.4, 0.85) {$\mathrm{Rubel}$};
>
>   % Distances R, s, and total 79.204 m
>   \draw[<->, thick, red] (1.0, 0.55) -- (6.6, 0.55);
>   \node[below, red] at (3.8, 0.5) {$R$};
>   \draw[<->, thick, teal] (6.6, 0.55) -- (8.4, 0.55);
>   \node[below, teal] at (7.5, 0.5) {$s$};
>
>   \draw[<->, thick] (1.0, -0.05) -- (8.4, -0.05);
>   \node[below] at (4.7, -0.1) {$79.204\,\mathrm{m}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > বলের আদিবেগ, $u = 25\,\text{m\,s}^{-1}$  
> > নিক্ষেপণ কোণ, $\theta_0 = 40^\circ$  
> > রুবেলের প্রাথমিক দূরত্ব $= 79.204\,\text{m}$  
> > রুবেলের দৌড়ানোর সমবেগ, $v = 5\,\text{m\,s}^{-1}$
> >
> > ---
> >
> > $\Rightarrow$ **(i) বলটির সর্বোচ্চ উচ্চতা ($H$) নির্ণয়:**
> >
> > $$
> > H = \frac{u^2\sin^2\theta_0}{2g}
> > $$
> >
> > $$
> > = \frac{(25)^2 \times \sin^2 40^\circ}{2 \times 9.8}
> > $$
> >
> > $$
> > = \frac{625 \times 0.4132}{19.6}
> > $$
> >
> > $$
> > = \boxed{\enspace 13.175\,\text{m} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ii) মাশরাফি উইকেট পাবে কি না তা যাচাই:**
> >
> > বলটির অনুভূমিক পাল্লা,
> >
> > $$
> > R = \frac{u^2\sin 2\theta_0}{g}
> > $$
> >
> > $$
> > = \frac{(25)^2 \times \sin(2 \times 40^\circ)}{9.8}
> > $$
> >
> > $$
> > = \frac{625 \times \sin 80^\circ}{9.8} = 62.8066\,\text{m}
> > $$
> >
> > ক্যাচ ধরার জন্য রুবেলকে যে দূরত্ব দৌড়ে আসতে হবে,
> >
> > $$
> > s = 79.204 - 62.8066 = 16.3974\,\text{m}
> > $$
> >
> > বলটির মাটিতে পড়ার সময় (উড্ডয়নকাল),
> >
> > $$
> > T = \frac{2u\sin\theta_0}{g}
> > $$
> >
> > $$
> > = \frac{2 \times 25 \times \sin 40^\circ}{9.8} = 3.2795\,\text{s}
> > $$
> >
> > রুবেলের $16.3974\,\text{m}$ দূরত্ব দৌড়ে আসতে প্রয়োজনীয় সময়,
> >
> > $$
> > t = \frac{s}{v}
> > $$
> >
> > $$
> > = \frac{16.3974}{5} = 3.2795\,\text{s}
> > $$
> >
> > যেহেতু $T = t$ ($3.2795\,\text{s} = 3.2795\,\text{s}$), তাই বলটি মাটিতে পড়ার ঠিক পূর্বমুহূর্তেই রুবেল ক্যাচটি ধরতে পারবে। অতএব, **মাশরাফি উইকেটটি পাবে।**

> [!important] 53: একটি ফুটবল প্রশিক্ষণকালে দুজন খেলোয়াড় উভয়ই $10\,\text{m\,s}^{-1}$ বেগে যথাক্রমে $30^\circ$ ও $60^\circ$ কোণে ফুটবল কিক দিল। একজন গোলকিপার বল দুটিকে মাটিতে পড়ার আগমুহূর্তে ধরার জন্য দাঁড়িয়েছিলেন।  
> (i) ১ম খেলোয়াড়ের ক্ষেত্রে $1\,\text{s}$ পর বলের বেগের মান কত?  
> (ii) "গোলকিপার স্থান পরিবর্তন না করে ভিন্ন সময়ে বল দুটি ধরতে সক্ষম হবে" — গাণিতিকভাবে যাচাই কর।
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > উভয় বলের আদিবেগ, $u = 10\,\text{m\,s}^{-1}$  
> > ১ম বলের নিক্ষেপণ কোণ, $\theta_{01} = 30^\circ$  
> > ২য় বলের নিক্ষেপণ কোণ, $\theta_{02} = 60^\circ$
> >
> > ---
> >
> > $\Rightarrow$ **(i) ১ম খেলোয়াড়ের ক্ষেত্রে $t = 1\,\text{s}$ পর বলের বেগের মান নির্ণয়:**
> >
> > বেগের অনুভূমিক উপাংশ,
> >
> > $$
> > v_x = u\cos\theta_{01} = 10\cos 30^\circ = 5\sqrt{3}\,\text{m\,s}^{-1}
> > $$
> >
> > বেগের উল্লম্ব উপাংশ,
> >
> > $$
> > v_y = +u\sin\theta_{01} - gt
> > $$
> >
> > $$
> > = 10\sin 30^\circ - 9.8 \times 1
> > $$
> >
> > $$
> > = 5 - 9.8 = -4.8\,\text{m\,s}^{-1}
> > $$
> >
> > অতএব, $1\,\text{s}$ পর বলটির লব্ধি বেগের মান,
> >
> > $$
> > v = \sqrt{v_x^2 + v_y^2}
> > $$
> >
> > $$
> > = \sqrt{\left(5\sqrt{3}\right)^2 + (-4.8)^2}
> > $$
> >
> > $$
> > = \sqrt{75 + 23.04}
> > $$
> >
> > $$
> > = \sqrt{98.04}
> > $$
> >
> > $$
> > = \boxed{\enspace 9.90\,\text{m\,s}^{-1} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ii) গোলকিপার একই স্থানে দাঁড়িয়ে ভিন্ন সময়ে বল দুটি ধরতে পারবে কি না যাচাই:**
> >
> > **১ম বলের ক্ষেত্রে ($\theta_{01} = 30^\circ$):**
> >
> > অনুভূমিক পাল্লা,
> >
> > $$
> > R_1 = \frac{u^2\sin 2\theta_{01}}{g} = \frac{10^2 \times \sin(2 \times 30^\circ)}{9.8} = \frac{100 \times \sin 60^\circ}{9.8} = 8.837\,\text{m}
> > $$
> >
> > উড্ডয়নকাল,
> >
> > $$
> > T_1 = \frac{2u\sin\theta_{01}}{g} = \frac{2 \times 10 \times \sin 30^\circ}{9.8} = 1.0204\,\text{s}
> > $$
> >
> > **২য় বলের ক্ষেত্রে ($\theta_{02} = 60^\circ$):**
> >
> > অনুভূমিক পাল্লা,
> >
> > $$
> > R_2 = \frac{u^2\sin 2\theta_{02}}{g} = \frac{10^2 \times \sin(2 \times 60^\circ)}{9.8} = \frac{100 \times \sin 120^\circ}{9.8} = 8.837\,\text{m}
> > $$
> >
> > উড্ডয়নকাল,
> >
> > $$
> > T_2 = \frac{2u\sin\theta_{02}}{g} = \frac{2 \times 10 \times \sin 60^\circ}{9.8} = 1.7674\,\text{s}
> > $$
> >
> > যেহেতু $R_1 = R_2 = 8.837\,\text{m}$ কিন্তু $T_1 \neq T_2$ ($1.0204\,\text{s} \neq 1.7674\,\text{s}$), তাই **গোলকিপার স্থান পরিবর্তন না করেই (একই স্থানে দাঁড়িয়ে) ভিন্ন ভিন্ন সময়ে বল দুটি ধরতে সক্ষম হবে।**

---

## অনুশীলন সমস্যাবলি (Practice Problems)

> [!important] 54: চিত্রে প্রদর্শিত $a$ প্রাসটিকে ভূমি হতে $40\,\text{m\,s}^{-1}$ বেগে অনুভূমিকের সাথে $30^\circ$ কোণে এবং $b$ প্রাসটিকে ভবনের ছাদ হতে $30\,\text{m\,s}^{-1}$ বেগে অনুভূমিকভাবে নিক্ষেপ করা হলো। $a$ এবং $b$ প্রাসদ্বয় ভূমিতে একই স্থানে পতিত হয়।  
> (i) $a$ প্রাসটির সর্বোচ্চ উচ্চতা নির্ণয় কর।  
> (ii) ভবনের উচ্চতা নির্ণয় করা সম্ভব কি না, গাণিতিকভাবে যাচাই কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Building roof & wall
>   \draw[thick] (0.5, 4.0) -- (2.2, 4.0) -- (2.2, 0.8);
>   \draw[very thick] (0.5, 0.8) -- (8.8, 0.8);
>
>   % Building height y
>   \draw[<->, thick, teal] (1.6, 0.8) -- (1.6, 4.0);
>   \node[left, teal] at (1.55, 2.4) {$y$};
>
>   % Projectile b from roof (30 m/s horizontal)
>   \fill[blue] (2.2, 4.0) circle (0.1);
>   \node[above, blue] at (2.2, 4.1) {$b$};
>   \draw[->, very thick, blue] (2.2, 4.0) -- (4.2, 4.0);
>   \node[above, blue] at (4.0, 4.08) {$30\,\mathrm{m\,s^{-1}}$};
>   \draw[very thick, blue] plot[domain=0:5.8, samples=80] ({2.2 + \x}, {4.0 - 0.0951*\x*\x});
>
>   % Projectile a from ground (40 m/s at 30 deg)
>   \fill[red] (2.2, 0.8) circle (0.1);
>   \node[below left, red] at (2.15, 0.78) {$a$};
>   \draw[->, very thick, red] (2.2, 0.8) -- (3.8, 2.2);
>   \node[above left, red] at (3.35, 1.9) {$40\,\mathrm{m\,s^{-1}}$};
>   \draw[thick, orange] (2.95, 0.8) arc (0:41:0.75);
>   \node[orange] at (3.25, 1.05) {$30^\circ$};
>   \draw[very thick, red] plot[domain=0:5.8, samples=80] ({2.2 + \x}, {0.8 + 0.9*\x - 0.1552*\x*\x});
>
>   % Max height H of projectile a
>   \draw[<->, thick, red] (5.1, 0.8) -- (5.1, 2.1);
>   \node[right, red] at (5.15, 1.45) {$H$};
>
>   % Common landing range x = R
>   \fill[black] (8.0, 0.8) circle (0.1);
>   \draw[<->, thick] (2.2, 0.35) -- (8.0, 0.35);
>   \node[below] at (5.1, 0.3) {$x = R$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > $\Rightarrow$ **(i) $a$ প্রাসটির সর্বোচ্চ উচ্চতা ($H$) নির্ণয়:**
> >
> > দেওয়া আছে, $u_a = 40\,\text{m\,s}^{-1}$ এবং $\theta_0 = 30^\circ$।
> >
> > $$
> > H = \frac{u_a^2\sin^2\theta_0}{2g}
> > $$
> >
> > $$
> > = \frac{(40)^2 \times \sin^2 30^\circ}{2 \times 9.8}
> > $$
> >
> > $$
> > = \frac{1600 \times 0.25}{19.6}
> > $$
> >
> > $$
> > = \boxed{\enspace 20.408\,\text{m} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ii) ভবনের উচ্চতা নির্ণয়:**
> >
> > প্রথমে $a$ প্রাসটির অনুভূমিক পাল্লা ($R$),
> >
> > $$
> > R = \frac{u_a^2\sin 2\theta_0}{g}
> > $$
> >
> > $$
> > = \frac{(40)^2 \times \sin(2 \times 30^\circ)}{9.8}
> > $$
> >
> > $$
> > = \frac{1600 \times \sin 60^\circ}{9.8} = 141.39\,\text{m}
> > $$
> >
> > যেহেতু $a$ এবং $b$ প্রাসদ্বয় ভূমিতে একই স্থানে পতিত হয়, তাই $b$ প্রাসের অনুভূমিক দূরত্ব $x = R = 141.39\,\text{m}$।
> >
> > $b$ প্রাসের ক্ষেত্রে ($u_b = 30\,\text{m\,s}^{-1}, \, \theta_0 = 0^\circ$), ভূমিতে পড়তে প্রয়োজনীয় সময় $t$ হলে,
> >
> > $$
> > x = (u_b\cos 0^\circ)t = u_b t
> > $$
> >
> > $$
> > \Rightarrow 141.39 = 30t
> > $$
> >
> > $$
> > \Rightarrow t = \frac{141.39}{30} = 4.713\,\text{s}
> > $$
> >
> > এখন, $b$ প্রাসের উল্লম্ব সরণ,
> >
> > $$
> > y = (u_b\sin 0^\circ)t - \frac{1}{2}gt^2
> > $$
> >
> > $$
> > = 0 - 4.9 \times (4.713)^2
> > $$
> >
> > $$
> > = -108.843\,\text{m}
> > $$
> >
> > অতএব, ভবনের উচ্চতা নির্ণয় করা সম্ভব এবং ভবনের উচ্চতা $= \boxed{\enspace 108.843\,\text{m} \enspace}$।

> [!important] 55: নেইমার $45\,\text{m}$ দূরের একটি $2.5\,\text{m}$ উঁচু গোলপোস্ট লক্ষ্য করে $25\,\text{m\,s}^{-1}$ বেগে অনুভূমিকের সাথে $27^\circ$ কোণে একটি ফুটবল কিক দিল।  
> (i) বলটি সর্বোচ্চ কত উচ্চতায় উঠবে?  
> (ii) নেইমার গোল দিতে সমর্থ হবে কি না তা গাণিতিকভাবে যাচাই কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Ground
>   \draw[very thick] (0.5, 0.8) -- (8.8, 0.8);
>
>   % Neymar
>   \draw[thick, blue] (1.1, 0.8) -- (1.1, 1.5);
>   \fill[blue!25] (1.1, 1.66) circle (0.14);
>   \draw[thick, blue] (1.1, 1.66) circle (0.14);
>   \node[above, blue] at (1.1, 1.88) {$\mathrm{Neymar}$};
>
>   % Ball & launch vector
>   \fill[black] (1.55, 0.9) circle (0.09);
>   \draw[->, very thick, red] (1.55, 0.9) -- (3.1, 1.85);
>   \node[above left, red] at (2.8, 1.8) {$25\,\mathrm{m\,s^{-1}}$};
>   \draw[thick, orange] (2.3, 0.8) arc (0:31:0.75);
>   \node[orange] at (2.6, 1.05) {$27^\circ$};
>
>   % Trajectory going slightly above goalpost
>   \draw[very thick, blue] plot[domain=0:6.0, samples=80] ({1.55 + \x}, {0.8 + 1.05*\x - 0.132*\x*\x});
>
>   % Max height H
>   \draw[<->, thick, teal] (5.5, 0.8) -- (5.5, 2.88);
>   \node[right, teal] at (5.55, 1.85) {$H$};
>
>   % Goalpost at x = 7.55 (height = 2.5 m drawn proportionally lower than ball height 2.93 m)
>   \draw[very thick, red] (7.55, 0.8) -- (7.55, 2.15) -- (8.15, 2.45) -- (8.15, 0.8);
>   \draw[<->, thick, red] (8.5, 0.8) -- (8.5, 2.15);
>   \node[right, red] at (8.55, 1.48) {$2.5\,\mathrm{m}$};
>
>   % Distance 45 m
>   \draw[<->, thick] (1.55, 0.35) -- (7.55, 0.35);
>   \node[below] at (4.55, 0.3) {$45\,\mathrm{m}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > আদিবেগ, $u = 25\,\text{m\,s}^{-1}$  
> > নিক্ষেপণ কোণ, $\theta_0 = 27^\circ$  
> > গোলপোস্টের দূরত্ব, $x = 45\,\text{m}$  
> > গোলপোস্টের উচ্চতা $= 2.5\,\text{m}$
> >
> > ---
> >
> > $\Rightarrow$ **(i) বলটির সর্বোচ্চ উচ্চতা ($H$) নির্ণয়:**
> >
> > $$
> > H = \frac{u^2\sin^2\theta_0}{2g}
> > $$
> >
> > $$
> > = \frac{(25)^2 \times \sin^2 27^\circ}{2 \times 9.8}
> > $$
> >
> > $$
> > = \frac{625 \times 0.2061}{19.6}
> > $$
> >
> > $$
> > = \boxed{\enspace 6.57\,\text{m} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ii) নেইমার গোল দিতে পারবে কি না তা যাচাই:**
> >
> > $x = 45\,\text{m}$ দূরত্বে (গোলপোস্ট বরাবর) বলটির উচ্চতা $y$ হলে,
> >
> > $$
> > y = x\tan\theta_0 - \frac{gx^2}{2u^2\cos^2\theta_0}
> > $$
> >
> > $$
> > = 45\tan 27^\circ - \frac{9.8 \times 45^2}{2 \times 25^2 \times \cos^2 27^\circ}
> > $$
> >
> > $$
> > = 22.9286 - 19.9977
> > $$
> >
> > $$
> > = \boxed{\enspace 2.9309\,\text{m} \enspace}
> > $$
> >
> > যেহেতু $y = 2.9309\,\text{m} > 2.5\,\text{m}$ (গোলপোস্টের উচ্চতা), তাই বলটি গোলপোস্টের ওপর দিয়ে চলে যাবে। অতএব, **নেইমার গোল দিতে পারবে না।**

> [!important] 56: একজন ব্যাটসম্যান $u = 20\,\text{m\,s}^{-1}$ বেগে অনুভূমিকের সাথে $45^\circ$ কোণে একটি বলকে আঘাত করলেন। $35\,\text{m}$ দূরে দাঁড়িয়ে থাকা একজন ফিল্ডার লাফ দিয়ে সর্বোচ্চ $3\,\text{m}$ উচ্চতা পর্যন্ত বল ধরতে পারেন।  
> (i) বলটি সর্বোচ্চ কত উচ্চতায় উঠবে?  
> (ii) ফিল্ডারটি কি বলটি ক্যাচ ধরতে পারবে? গাণিতিকভাবে যাচাই কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Ground
>   \draw[very thick] (0.6, 0.8) -- (9.0, 0.8);
>
>   % Batsman
>   \draw[thick, blue] (1.1, 0.8) -- (1.1, 1.5);
>   \fill[blue!25] (1.1, 1.66) circle (0.14);
>   \draw[thick, blue] (1.1, 1.66) circle (0.14);
>
>   % Launch vector
>   \draw[->, very thick, red] (1.45, 0.8) -- (2.8, 2.75);
>   \node[above left, red] at (2.4, 2.25) {$u = 20\,\mathrm{m\,s^{-1}}$};
>   \draw[thick, orange] (2.1, 0.8) arc (0:55:0.65);
>   \node[orange] at (2.38, 1.08) {$45^\circ$};
>
>   % Trajectory passing above fielder at x = 7.2
>   \draw[very thick, blue] plot[domain=0:5.8, samples=80] ({1.45 + \x}, {0.8 + 1.4*\x - 0.21*\x*\x});
>   \draw[dashed, very thick, blue] plot[domain=5.8:6.66, samples=40] ({1.45 + \x}, {0.8 + 1.4*\x - 0.21*\x*\x});
>
>   % Fielder at x = 7.25
>   \draw[thick, teal] (7.25, 0.8) -- (7.25, 1.5);
>   \fill[teal!30] (7.25, 1.66) circle (0.14);
>   \draw[thick, teal] (7.25, 1.66) circle (0.14);
>   \draw[<->, thick, red] (7.75, 0.8) -- (7.75, 2.15);
>   \node[right, red] at (7.8, 1.48) {$y$};
>
>   % Distance 35 m
>   \draw[<->, thick] (1.45, 0.35) -- (7.25, 0.35);
>   \node[below] at (4.35, 0.3) {$35\,\mathrm{m}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > আদিবেগ, $u = 20\,\text{m\,s}^{-1}$  
> > নিক্ষেপণ কোণ, $\theta_0 = 45^\circ$  
> > ফিল্ডারের দূরত্ব, $x = 35\,\text{m}$  
> > ফিল্ডারের সর্বোচ্চ নাগাল $= 3\,\text{m}$
> >
> > ---
> >
> > $\Rightarrow$ **(i) বলটির সর্বোচ্চ উচ্চতা ($H$) নির্ণয়:**
> >
> > $$
> > H = \frac{u^2\sin^2\theta_0}{2g}
> > $$
> >
> > $$
> > = \frac{(20)^2 \times \sin^2 45^\circ}{2 \times 9.8}
> > $$
> >
> > $$
> > = \frac{400 \times 0.5}{19.6}
> > $$
> >
> > $$
> > = \boxed{\enspace 10.204\,\text{m} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ii) ফিল্ডার ক্যাচ ধরতে পারবে কি না তা যাচাই:**
> >
> > $x = 35\,\text{m}$ দূরত্বে বলটির উচ্চতা $y$ হলে,
> >
> > $$
> > y = x\tan\theta_0 - \frac{gx^2}{2u^2\cos^2\theta_0}
> > $$
> >
> > $$
> > = 35\tan 45^\circ - \frac{9.8 \times 35^2}{2 \times 20^2 \times \cos^2 45^\circ}
> > $$
> >
> > $$
> > = 35 - \frac{12005}{400}
> > $$
> >
> > $$
> > = 35 - 30.0125
> > $$
> >
> > $$
> > = \boxed{\enspace 4.9875\,\text{m} \enspace}
> > $$
> >
> > যেহেতু $y = 4.9875\,\text{m} > 3\,\text{m}$, তাই বলটি ফিল্ডারের নাগালের ওপর দিয়ে চলে যাবে। অতএব, **ফিল্ডার ক্যাচ ধরতে পারবে না।**

> [!important] 57: চিত্রে $O$ বিন্দু হতে $30\,\text{m\,s}^{-1}$ বেগে এবং অনুভূমিকের সাথে $30^\circ$ কোণে নিক্ষিপ্ত একটি প্রাস $4\,\text{m}$ উচ্চতাবিশিষ্ট দুটি সমান দেয়ালকে ($a$ ও $b$ অবস্থানে) ঠিক স্পর্শ করে অতিক্রম করে। দেয়ালদ্বয়ের মধ্যবর্তী দূরত্ব ($ab$-এর দৈর্ঘ্য) নির্ণয় কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Ground
>   \draw[very thick] (0.6, 0.8) -- (8.8, 0.8);
>
>   % Trajectory from O(1.0, 0.8) to (8.2, 0.8)
>   \draw[very thick, blue] plot[domain=0:7.2, samples=80] ({1.0 + \x}, {0.8 + 1.2*\x - 0.1667*\x*\x});
>   \fill[black] (1.0, 0.8) circle (0.1);
>   \node[below left] at (0.95, 0.75) {$O$};
>
>   % Launch vector
>   \draw[->, very thick, red] (1.0, 0.8) -- (2.3, 2.35);
>   \node[above left, red] at (2.1, 2.0) {$30\,\mathrm{m\,s^{-1}}$};
>   \draw[thick, orange] (1.7, 0.8) arc (0:50:0.7);
>   \node[orange] at (2.05, 1.08) {$30^\circ$};
>
>   % Two equal walls of height 4 m at x = 1.8 and x = 5.4 (symmetric: 0.8 + 1.2*1.4 - 0.1667*1.96 = 2.15)
>   \draw[very thick, teal] (2.4, 0.8) -- (2.4, 2.15);
>   \node[below, teal] at (2.4, 0.72) {$a$};
>   \node[right, teal] at (2.45, 1.48) {$4\,\mathrm{m}$};
>
>   \draw[very thick, teal] (6.8, 0.8) -- (6.8, 2.15);
>   \node[below, teal] at (6.8, 0.72) {$b$};
>   \node[right, teal] at (6.85, 1.48) {$4\,\mathrm{m}$};
>
>   % Distance ab
>   \draw[<->, thick, red] (2.4, 0.25) -- (6.8, 0.25);
>   \node[below, red] at (4.6, 0.2) {$ab = x_2 - x_1 = ?$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > আদিবেগ, $u = 30\,\text{m\,s}^{-1}$  
> > নিক্ষেপণ কোণ, $\theta_0 = 30^\circ$  
> > উভয় দেয়ালের উচ্চতা, $y = 4\,\text{m}$
> >
> > আমরা জানি, প্রাসের গতিপথের সমীকরণ,
> >
> > $$
> > y = x\tan\theta_0 - \frac{gx^2}{2u^2\cos^2\theta_0}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > 4 = x\tan 30^\circ - \frac{9.8x^2}{2 \times (30)^2 \times \cos^2 30^\circ}
> > $$
> >
> > $$
> > \Rightarrow 4 = \frac{1}{\sqrt{3}}x - \frac{9.8x^2}{2 \times 900 \times 0.75}
> > $$
> >
> > $$
> > \Rightarrow 4 = 0.57735x - \frac{9.8}{1350}x^2
> > $$
> >
> > $$
> > \Rightarrow 0.007259x^2 - 0.57735x + 4 = 0
> > $$
> >
> > দ্বিঘাত সূত্র প্রয়োগ করে $x$-এর দুটি মান (অবস্থান $a$ ও $b$) নির্ণয় করি:
> >
> > $$
> > x = \frac{-(-0.57735) \pm \sqrt{(-0.57735)^2 - 4 \times 0.007259 \times 4}}{2 \times 0.007259}
> > $$
> >
> > $$
> > = \frac{0.57735 \pm \sqrt{0.33333 - 0.11615}}{0.014518}
> > $$
> >
> > $$
> > = \frac{0.57735 \pm \sqrt{0.21718}}{0.014518}
> > $$
> >
> > $$
> > = \frac{0.57735 \pm 0.46603}{0.014518}
> > $$
> >
> > সুতরাং,
> >
> > $$
> > x_1 = \frac{0.57735 - 0.46603}{0.014518} = 7.668\,\text{m}
> > $$
> >
> > এবং
> >
> > $$
> > x_2 = \frac{0.57735 + 0.46603}{0.014518} = 71.868\,\text{m}
> > $$
> >
> > অতএব, $ab$-এর দৈর্ঘ্য,
> >
> > $$
> > ab = x_2 - x_1
> > $$
> >
> > $$
> > = 71.868 - 7.668
> > $$
> >
> > $$
> > = \boxed{\enspace 64.20\,\text{m} \enspace}
> > $$

> [!note] অতিরিক্ত সমাপনী হিসাব (নোটের শেষাংশ)
> দুটি সমীকরণের অনুপাত থেকে নিক্ষেপণ কোণ নির্ণয়ের ক্ষেত্রে:
> $$\frac{(ii)}{(i)} \implies \tan\theta_0 = \frac{300}{500} = \frac{3}{5}$$
> $$\implies \theta_0 = \tan^{-1}\!\left(\frac{3}{5}\right) = \boxed{\enspace 30.96^\circ \enspace}$$
