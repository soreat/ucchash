# আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব
---

## আদর্শ গ্যাস ও বাস্তব গ্যাস

> যে সকল গ্যাস সকল তাপমাত্রা ও চাপে গ্যাসের সূত্রসমূহ (বয়েলের সূত্র, চার্লসের সূত্র ও চাপীয় সূত্র) সঠিকভাবে মেনে চলে, তাদেরকে **আদর্শ গ্যাস (Ideal Gas)** বলে।

### আদর্শ গ্যাস ও বাস্তব গ্যাসের মধ্যে পার্থক্য

| বৈশিষ্ট্য | আদর্শ গ্যাস | বাস্তব গ্যাস |
| :--- | :--- | :--- |
| অণুর আকার | অণুগুলোর আকার খুবই ক্ষুদ্র (নগণ্য)। | অণুগুলোর আকার নগণ্য নয়। |
| অণুর নিজস্ব আয়তন | পাত্রের মোট আয়তনের তুলনায় গ্যাসের অণুগুলোর আয়তন অতি নগণ্য। | অণুগুলোর আয়তন নগণ্য নয়। |
| আন্তঃআণবিক দূরত্ব ও আকর্ষণ বল | অণুগুলোর মধ্যে আন্তঃআণবিক দূরত্ব অনেক বেশি এবং এদের মধ্যে কোনো পারস্পরিক আকর্ষণ বল নেই। | আন্তঃআণবিক দূরত্ব তুলনামূলক কম এবং অণুগুলোর মধ্যে পারস্পরিক আকর্ষণ বল আছে। |
| শক্তির ধরন | গ্যাসের সমস্ত শক্তিই গতিশক্তি; কোনো বিভবশক্তি নেই। | গ্যাসের মধ্যে গতিশক্তি ও বিভবশক্তি উভয়ই আছে। |
| সংঘর্ষের প্রকৃতি | অণুগুলোর মধ্যকার সংঘর্ষ সম্পূর্ণ স্থিতিস্থাপক। | অণুগুলোর মধ্যকার সংঘর্ষ স্থিতিস্থাপক নয়। |
| গ্যাস সমীকরণ | $$PV = nRT$$ | $$\left(P + \frac{an^2}{V^2}\right)(V - nb) = nRT$$ |
| পরম শূন্য তাপমাত্রা | আদর্শ গ্যাসকে তাত্ত্বিকভাবে পরম শূন্য তাপমাত্রায় নেওয়া যায়। | বাস্তব গ্যাসকে পরম শূন্য তাপমাত্রায় নেওয়া যায় না (তার আগেই তরল বা কঠিন হয়ে যায়)। |

---

## গ্যাসের সূত্রসমূহ

### ১. বয়েলের সূত্র (Boyle's Law)

> স্থির তাপমাত্রায় নির্দিষ্ট ভরের কোনো গ্যাসের ওপর প্রযুক্ত চাপ এবং গ্যাসের আয়তন পরস্পরের ব্যস্তানুপাতিক।

$$\boxed{\enspace P \propto \frac{1}{V} \enspace} \qquad \text{(যখন } T \text{ ও } m \text{ স্থির)}$$

$$\boxed{\enspace PV = K \text{ (ধ্রুবক)} \enspace}$$

$$\boxed{\enspace P_1 V_1 = P_2 V_2 \enspace}$$

> [!tip]- Proof (বয়েলের সূত্রের লগারিদমিক রূপ)
> বয়েলের সূত্রানুসারে,
>
> $$
> P \propto \frac{1}{V}
> $$
>
> $$
> \Rightarrow P = K \cdot \frac{1}{V}
> $$
>
> উভয় পক্ষে লগারিদম ($\log$) নিয়ে পাই,
>
> $$
> \log P = \log\left(K \cdot \frac{1}{V}\right)
> $$
>
> $$
> \Rightarrow \log P = \log\left(\frac{1}{V}\right) + \log K
> $$
>
> সমীকরণটিকে সরলরেখার আদর্শ সমীকরণ $y = mx + c$-এর সাথে তুলনা করে পাই:
> - $y = \log P$
> - $x = \log\left(\frac{1}{V}\right)$
> - ঢাল, $m = 1$ (অর্থাৎ $x$-অক্ষের ধনাত্মক দিকের সাথে $45^\circ$ কোণ উৎপন্ন করে)
> - $y$-অক্ষের ছেদক, $c = \log K$

#### বয়েলের সূত্রের লেখচিত্রসমূহ

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Left Panel: P vs V (Isotherms)
  \draw[->, thick] (0.5, 0.8) -- (4.3, 0.8) node[right] {$V$};
  \draw[->, thick] (0.5, 0.8) -- (0.5, 4.4) node[above] {$P$};
  \node[below left] at (0.5, 0.8) {$0$};

  % Isotherms: y = 0.8 + k/(x - 0.5)
  \draw[very thick, blue] plot[domain=0.88:3.9, samples=100] (\x, {0.8 + 0.65/(\x - 0.5)});
  \node[right, blue] at (3.92, 1.02) {$T_1$};

  \draw[very thick, teal] plot[domain=1.15:3.9, samples=100] (\x, {0.8 + 1.45/(\x - 0.5)});
  \node[right, teal] at (3.92, 1.32) {$T_2$};

  \draw[very thick, red] plot[domain=1.52:3.9, samples=100] (\x, {0.8 + 2.55/(\x - 0.5)});
  \node[right, red] at (3.92, 1.65) {$T_3$};

  % Constant V vertical dashed line at x = 2.0
  \draw[dashed, thick, gray] (2.0, 0.8) -- (2.0, 2.5);
  \draw[dashed, gray] (0.5, 1.23) -- (2.0, 1.23);
  \draw[dashed, gray] (0.5, 1.77) -- (2.0, 1.77);
  \draw[dashed, gray] (0.5, 2.50) -- (2.0, 2.50);
  \node[left] at (0.48, 1.23) {$P_1$};
  \node[left] at (0.48, 1.77) {$P_2$};
  \node[left] at (0.48, 2.50) {$P_3$};

  \node at (2.4, 0.0) {$P\ \mathrm{vs}\ V\ (T_3 > T_2 > T_1)$};

  % Right Panel: P vs 1/V
  \draw[->, thick] (6.1, 0.8) -- (9.6, 0.8) node[right] {$\frac{1}{V}$};
  \draw[->, thick] (6.1, 0.8) -- (6.1, 4.4) node[above] {$P$};
  \node[below left] at (6.1, 0.8) {$0$};

  \draw[very thick, blue] (6.1, 0.8) -- (9.2, 1.9) node[right, blue] {$T_1$};
  \draw[very thick, teal] (6.1, 0.8) -- (9.1, 2.8) node[right, teal] {$T_2$};
  \draw[very thick, red] (6.1, 0.8) -- (8.7, 3.9) node[above right, red] {$T_3$};

  \node at (7.9, 0.0) {$P\ \mathrm{vs}\ \frac{1}{V}\ (T_3 > T_2 > T_1)$};
\end{tikzpicture}
\end{document}
```

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Left Panel: PV vs P
  \draw[->, thick] (0.6, 0.8) -- (4.2, 0.8) node[right] {$P$};
  \draw[->, thick] (0.6, 0.8) -- (0.6, 4.2) node[above] {$PV$};
  \node[below left] at (0.6, 0.8) {$0$};

  \draw[very thick, blue] (0.6, 1.7) -- (3.8, 1.7) node[right, blue] {$T_1$};
  \draw[very thick, teal] (0.6, 2.5) -- (3.8, 2.5) node[right, teal] {$T_2$};
  \draw[very thick, red] (0.6, 3.3) -- (3.8, 3.3) node[right, red] {$T_3$};

  \node at (2.4, 0.0) {$PV\ \mathrm{vs}\ P\ (PV = K)$};

  % Right Panel: log P vs log(1/V)
  \draw[->, thick] (6.0, 0.8) -- (9.6, 0.8) node[right] {$\log(\frac{1}{V})$};
  \draw[->, thick] (6.0, 0.8) -- (6.0, 4.2) node[above] {$\log P$};
  \node[below left] at (6.0, 0.8) {$0$};

  % Line y = x + c with slope 1
  \draw[very thick, blue] (6.0, 1.7) -- (8.3, 4.0);
  \fill[red] (6.0, 1.7) circle (0.07);
  \node[left, red] at (5.95, 1.7) {$\log K$};

  % Slope triangle
  \draw[dashed, gray] (6.8, 2.5) -- (7.7, 2.5) -- (7.7, 3.4);
  \node[right, teal] at (7.78, 2.95) {$m = 1$};

  \node at (7.8, 0.0) {$\log P\ \mathrm{vs}\ \log(\frac{1}{V})$};
\end{tikzpicture}
\end{document}
```

> [!note] লেখচিত্রে তাপমাত্রার ক্রম ($T_3 > T_2 > T_1$) নির্ণয়ের কৌশল
> - $P$ বনাম $V$ লেখচিত্রে একটি নির্দিষ্ট আয়তন $V$-এর ওপর খাড়া রেখা টানলে তিনটি বক্ররেখায় চাপ পাওয়া যায় যথাক্রমে $P_1, P_2, P_3$, যেখানে $P_3 > P_2 > P_1$।
> - যেহেতু আদর্শ গ্যাসের জন্য $PV = nRT$ এবং এখানে $V$ স্থির, তাই $P \propto T$।
> - অতএব, যে বক্ররেখার জন্য চাপ বেশি, তার তাপমাত্রাও বেশি: $T_3 > T_2 > T_1$।
> - অনুরূপভাবে, $P$ বনাম $\frac{1}{V}$ লেখচিত্রে সরলরেখার ঢাল $= \frac{P}{1/V} = PV = nRT \propto T$। সুতরাং, যে রেখার ঢাল যত বেশি তার তাপমাত্রা তত বেশি ($T_3 > T_2 > T_1$)।

> [!warning] অনুধাবন প্রশ্ন: ফুঁ দিয়ে বেলুন ফুলানোর ঘটনায় বয়েলের সূত্র প্রয়োগ করা যায় না কেন?
> ফুঁ দিয়ে বেলুন ফোলানোর সময় দেখা যায় বেলুনের ভেতরের **চাপ বাড়ার সাথে সাথে আয়তনও বাড়ছে**, যা বয়েলের সূত্রের ($P \propto \frac{1}{V}$) বিপরীত।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Left: Small balloon
>   \fill[blue!15] (2.0, 2.2) ellipse (0.65 and 0.8);
>   \draw[very thick, blue] (2.0, 2.2) ellipse (0.65 and 0.8);
>   \draw[thick, blue] (1.88, 1.4) -- (2.12, 1.4) -- (2.0, 1.25) -- cycle;
>   \node at (2.0, 2.2) {$m_1$};
>   \node at (2.0, 0.7) {$\mathrm{Low}\ P,\ \mathrm{Small}\ V$};
>
>   % Arrow
>   \draw[->, very thick, teal] (3.3, 2.2) -- (4.9, 2.2);
>   \node[above, teal] at (4.1, 2.28) {$\mathrm{Blowing\ air}$};
>
>   % Right: Large balloon
>   \fill[red!15] (6.8, 2.2) ellipse (1.15 and 1.35);
>   \draw[very thick, red] (6.8, 2.2) ellipse (1.15 and 1.35);
>   \draw[thick, red] (6.65, 0.85) -- (6.95, 0.85) -- (6.8, 0.68) -- cycle;
>   \node at (6.8, 2.2) {$m_2 > m_1$};
>   \node at (6.8, 0.15) {$\mathrm{High}\ P,\ \mathrm{Large}\ V$};
> \end{tikzpicture}
> \end{document}
> ```
>
> **কারণসমূহ:**
> 1. বয়েলের সূত্র কেবল **নির্দিষ্ট ভরের** গ্যাসের জন্য প্রযোজ্য। কিন্তু ফুঁ দেওয়ার ফলে বেলুনের ভেতরে নতুন বাতাস প্রবেশ করায় গ্যাসের ভর ($m$) নির্দিষ্ট থাকছে না, বরং ক্রমাগত বাড়ছে।
> 2. বেলুনের ভেতরের বাতাস প্রকৃতপক্ষে **আদর্শ গ্যাস নয়**।

---

### ২. চার্লসের সূত্র (Charles's Law)

> স্থির চাপে কোনো নির্দিষ্ট ভরের গ্যাসের আয়তন প্রতি ডিগ্রি সেলসিয়াস ($1^\circ\text{C}$) তাপমাত্রা বৃদ্ধিতে বা হ্রাসে $0^\circ\text{C}$ তাপমাত্রায় উক্ত গ্যাসের আয়তনের $\frac{1}{273}$ অংশ বৃদ্ধি বা হ্রাস পায়।

$$\boxed{\enspace V_\theta = V_0\left(1 + \frac{\theta}{273}\right) \enspace}$$

$$\boxed{\enspace V \propto T \enspace} \qquad \text{(যখন } P \text{ ও } m \text{ স্থির)}$$

> [!tip]- Proof (চার্লসের সূত্রের গাণিতিক রূপ ও $V \propto T$ প্রতিপাদন)
> ধরি, স্থির চাপে $0^\circ\text{C}$ তাপমাত্রায় নির্দিষ্ট ভরের কোনো গ্যাসের আয়তন $= V_0$।
>
> চার্লসের সূত্রানুসারে,
> - $1^\circ\text{C}$ তাপমাত্রা বাড়ালে আয়তন বৃদ্ধি $= V_0 \cdot \frac{1}{273}$
> - $\theta^\circ\text{C}$ তাপমাত্রা বাড়ালে আয়তন বৃদ্ধি $= \frac{V_0 \theta}{273}$
>
> সুতরাং, $\theta^\circ\text{C}$ তাপমাত্রায় গ্যাসটির আয়তন,
>
> $$
> V_\theta = V_0 + \frac{V_0 \theta}{273}
> $$
>
> $$
> \Rightarrow V_\theta = V_0\left(1 + \frac{\theta}{273}\right)
> $$
>
> $$
> \Rightarrow V_\theta = V_0\left(\frac{273 + \theta}{273}\right)
> $$
>
> যেহেতু কেলভিন স্কেলে পরম তাপমাত্রা $T = 273 + \theta$, তাই
>
> $$
> V_\theta = \frac{V_0}{273} T
> $$
>
> এখানে $\frac{V_0}{273} = K$ (ধ্রুবক)। সুতরাং,
>
> $$
> V_\theta = KT
> $$
>
> অতএব,
>
> $$
> \boxed{\enspace V \propto T \enspace}
> $$

---

#### স্থির চাপে গ্যাসের আয়তন প্রসারণ সহগ ($\gamma_p$)

> স্থির চাপে কোনো গ্যাসের তাপমাত্রা প্রতি ডিগ্রি সেলসিয়াস বৃদ্ধিতে $0^\circ\text{C}$ তাপমাত্রায় ঐ গ্যাসের একক আয়তনে আয়তনের যে পরিবর্তন (বৃদ্ধি) হয়, তাকে **স্থির চাপে গ্যাসের আয়তন প্রসারণ সহগ ($\gamma_p$)** বলে।

$$\boxed{\enspace V_\theta = V_0(1 + \gamma_p \theta) \enspace}$$

$$\boxed{\enspace \gamma_p = \frac{\Delta V}{V_0 \Delta \theta} = \frac{1}{273}\,^\circ\text{C}^{-1} \enspace}$$

> [!tip]- Proof ($\gamma_p$-এর রাশিমালা)
> আমরা জানি,
>
> $$
> V_\theta = V_0(1 + \gamma_p \theta)
> $$
>
> $$
> \Rightarrow V_\theta = V_0 + V_0 \gamma_p \theta
> $$
>
> $$
> \Rightarrow V_\theta - V_0 = V_0 \gamma_p \theta
> $$
>
> আয়তনের পরিবর্তন $\Delta V = V_\theta - V_0$ এবং তাপমাত্রার পরিবর্তন $\Delta \theta = \theta - 0^\circ\text{C} = \theta$ বসিয়ে পাই,
>
> $$
> \Delta V = V_0 \gamma_p \Delta \theta
> $$
>
> $$
> \Rightarrow \gamma_p = \frac{\Delta V}{V_0 \Delta \theta}
> $$
>
> এখন $V_0 = 1\,m^3$ এবং $\Delta \theta = 1^\circ\text{C}$ হলে,
>
> $$
> \gamma_p = \Delta V
> $$
>
> চার্লসের সূত্রের সাথে তুলনা করলে সকল আদর্শ গ্যাসের জন্য $\gamma_p = \frac{1}{273}\,^\circ\text{C}^{-1} \approx 0.00366\,^\circ\text{C}^{-1}$।

---

#### পরম শূন্য তাপমাত্রা (Absolute Zero Temperature)

> যে তাপমাত্রায় স্থির চাপে কোনো আদর্শ গ্যাসের আয়তন তাত্ত্বিকভাবে শূন্য হয়, তাকে **পরম শূন্য তাপমাত্রা** বলে। এর মান $-273^\circ\text{C}$ বা $0\,K$।

> [!tip]- Proof (পরম শূন্য তাপমাত্রা ও ঋণাত্মক আয়তনের অসম্ভাব্যতা)
> চার্লসের সূত্র হতে আমরা জানি,
>
> $$
> V_\theta = V_0\left(1 + \frac{\theta}{273}\right)
> $$
>
> - $\theta = -272^\circ\text{C}$ তাপমাত্রায়:
>
> $$
> V_{-272} = V_0\left(1 + \frac{-272}{273}\right) = \frac{V_0}{273} = (+)\text{ve}
> $$
>
> - $\theta = -273^\circ\text{C}$ তাপমাত্রায়:
>
> $$
> V_{-273} = V_0\left(1 + \frac{-273}{273}\right) = 0
> $$
>
> - $\theta = -274^\circ\text{C}$ তাপমাত্রায়:
>
> $$
> V_{-274} = V_0\left(1 + \frac{-274}{273}\right) = -\frac{V_0}{273} = (-)\text{ve}
> $$
>
> সুতরাং, $\theta = -273^\circ\text{C} = 0\,K$ হলো **পরম শূন্য তাপমাত্রা**।

> [!warning] বাস্তব সীমাবদ্ধতা
> বাস্তবে $-273^\circ\text{C}$ বা তার নিচের তাপমাত্রায় যাওয়া **অসম্ভব**, কারণ কোনো বাস্তব গ্যাসের আয়তন কখনোই শূন্য বা ঋণাত্মক হতে পারে না। এই তাপমাত্রায় পৌঁছানোর আগেই বাস্তব গ্যাস তরল ও পরে কঠিন পদার্থে রূপান্তরিত হয়ে যায়।

#### চার্লসের সূত্রের লেখচিত্রসমূহ

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Left Panel: V vs theta (°C)
  \draw[->, thick] (0.5, 1.0) -- (4.4, 1.0) node[right] {$\theta\,({}^\circ\mathrm{C})$};
  \draw[->, thick] (2.4, 1.0) -- (2.4, 4.2) node[above] {$V$};
  \node[below] at (2.4, 0.95) {$0$};

  % Line from -273°C to positive theta
  \draw[dashed, very thick, blue] (0.9, 1.0) -- (2.4, 2.2);
  \draw[very thick, blue] (2.4, 2.2) -- (4.0, 3.48);
  \fill[red] (0.9, 1.0) circle (0.07);
  \node[below, red] at (0.9, 0.92) {$-273^\circ\mathrm{C}$};
  \fill[blue] (2.4, 2.2) circle (0.07);
  \node[left, blue] at (2.35, 2.25) {$V_0$};

  \node at (2.4, 0.0) {$V\ \mathrm{vs}\ \theta\ ({}^\circ\mathrm{C})$};

  % Right Panel: V vs T (K)
  \draw[->, thick] (6.1, 1.0) -- (9.6, 1.0) node[right] {$T\,(\mathrm{K})$};
  \draw[->, thick] (6.1, 1.0) -- (6.1, 4.2) node[above] {$V$};
  \node[below left] at (6.1, 0.95) {$0\,\mathrm{K}$};

  \draw[dashed, very thick, teal] (6.1, 1.0) -- (7.0, 1.85);
  \draw[very thick, teal] (7.0, 1.85) -- (9.2, 3.92);

  \node at (7.85, 0.0) {$V\ \mathrm{vs}\ T\ (\mathrm{K})$};
\end{tikzpicture}
\end{document}
```

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % V vs T at different constant pressures P1, P2, P3
  \draw[->, thick] (1.2, 0.9) -- (7.6, 0.9) node[right] {$T\,(\mathrm{K})$};
  \draw[->, thick] (1.2, 0.9) -- (1.2, 4.8) node[above] {$V$};
  \node[below left] at (1.2, 0.85) {$0\,\mathrm{K}$};

  % Isobars
  \draw[dashed, thick, red] (1.2, 0.9) -- (2.0, 1.78);
  \draw[very thick, red] (2.0, 1.78) -- (4.5, 4.53) node[above right, red] {$P_1$};

  \draw[dashed, thick, teal] (1.2, 0.9) -- (2.2, 1.56);
  \draw[very thick, teal] (2.2, 1.56) -- (6.2, 4.20) node[above right, teal] {$P_2$};

  \draw[dashed, thick, blue] (1.2, 0.9) -- (2.4, 1.32);
  \draw[very thick, blue] (2.4, 1.32) -- (7.0, 2.93) node[right, blue] {$P_3$};

  % Vertical constant T line at x = 3.8
  \draw[dashed, thick, gray] (3.8, 0.9) -- (3.8, 3.76);
  \node[below] at (3.8, 0.85) {$T$};

  % Horizontal projections to V-axis
  \draw[dashed, gray] (1.2, 3.76) -- (3.8, 3.76);
  \node[left, red] at (1.15, 3.76) {$V_1$};

  \draw[dashed, gray] (1.2, 2.62) -- (3.8, 2.62);
  \node[left, teal] at (1.15, 2.62) {$V_2$};

  \draw[dashed, gray] (1.2, 1.81) -- (3.8, 1.81);
  \node[left, blue] at (1.15, 1.81) {$V_3$};

  \node at (4.4, 0.0) {$V_1 > V_2 > V_3 \Rightarrow P_3 > P_2 > P_1$};
\end{tikzpicture}
\end{document}
```

---

### ৩. চাপীয় সূত্র (Pressure Law / Gay-Lussac's Law)

> স্থির আয়তনে নির্দিষ্ট ভরের কোনো গ্যাসের চাপ প্রতি ডিগ্রি সেলসিয়াস ($1^\circ\text{C}$) তাপমাত্রা বৃদ্ধিতে বা হ্রাসে $0^\circ\text{C}$ তাপমাত্রায় ঐ গ্যাসের চাপের $\frac{1}{273}$ অংশ বৃদ্ধি বা হ্রাস পায়।

$$\boxed{\enspace P_\theta = P_0\left(1 + \frac{\theta}{273}\right) = P_0\left(\frac{273 + \theta}{273}\right) = \frac{P_0}{273}T \enspace}$$

$$\boxed{\enspace P \propto T \enspace} \qquad \text{(যখন } V \text{ ও } m \text{ স্থির)}$$

> [!note] চাপীয় সূত্রের লেখচিত্র
> চাপীয় সূত্রের লেখচিত্রগুলো হুবহু চার্লসের সূত্রের লেখচিত্রের মতোই হয়—শুধু $V$-এর পরিবর্তে $P$ এবং স্থির চাপের ($P_1, P_2, P_3$) পরিবর্তে স্থির আয়তন ($V_1, V_2, V_3$) বসবে।

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Left Panel: P vs theta (°C)
  \draw[->, thick] (0.5, 1.0) -- (4.4, 1.0) node[right] {$\theta\,({}^\circ\mathrm{C})$};
  \draw[->, thick] (2.4, 1.0) -- (2.4, 4.2) node[above] {$P$};
  \node[below] at (2.4, 0.95) {$0$};

  \draw[dashed, very thick, blue] (0.9, 1.0) -- (2.4, 2.2);
  \draw[very thick, blue] (2.4, 2.2) -- (4.0, 3.48);
  \fill[red] (0.9, 1.0) circle (0.07);
  \node[below, red] at (0.9, 0.92) {$-273^\circ\mathrm{C}$};
  \fill[blue] (2.4, 2.2) circle (0.07);
  \node[left, blue] at (2.35, 2.25) {$P_0$};

  \node at (2.4, 0.0) {$P\ \mathrm{vs}\ \theta\ ({}^\circ\mathrm{C})$};

  % Right Panel: P vs T (K) with V3 > V2 > V1
  \draw[->, thick] (6.1, 1.0) -- (9.6, 1.0) node[right] {$T\,(\mathrm{K})$};
  \draw[->, thick] (6.1, 1.0) -- (6.1, 4.2) node[above] {$P$};
  \node[below left] at (6.1, 0.95) {$0\,\mathrm{K}$};

  \draw[dashed, thick, red] (6.1, 1.0) -- (6.8, 1.84);
  \draw[very thick, red] (6.8, 1.84) -- (8.5, 3.88) node[above right, red] {$V_1$};

  \draw[dashed, thick, teal] (6.1, 1.0) -- (7.0, 1.65);
  \draw[very thick, teal] (7.0, 1.65) -- (9.2, 3.24) node[right, teal] {$V_2$};

  \draw[dashed, thick, blue] (6.1, 1.0) -- (7.1, 1.38);
  \draw[very thick, blue] (7.1, 1.38) -- (9.3, 2.22) node[right, blue] {$V_3$};

  \node at (7.85, 0.0) {$P\ \mathrm{vs}\ T\ (V_3 > V_2 > V_1)$};
\end{tikzpicture}
\end{document}
```

---

### ৪. অ্যাভোগেড্রোর প্রকল্প (Avogadro's Hypothesis)

> স্থির তাপমাত্রা ও চাপে সমআয়তন মৌলিক বা যৌগিক যেকোনো গ্যাসে একই সংখ্যক অণু থাকে।

$$\boxed{\enspace V \propto n \enspace} \qquad \text{(যখন } P \text{ ও } T \text{ স্থির)}$$

> [!note] অ্যাভোগেড্রোর প্রকল্প সম্পর্কিত তথ্য
> - দুটি গ্যাসের অণুসংখ্যা ($N$) সমান হলে তাদের মোলসংখ্যাও ($n$) সমান হবে।
> - প্রমাণ তাপমাত্রা ও চাপে ($\text{STP}$-তে, অর্থাৎ $T = 273\,K$ ও $P = 1\,\text{atm}$) যেকোনো $1\,\text{mol}$ আদর্শ গ্যাসের আয়তন $22.4\,L$ বা $22.4\,dm^3$।

---

## গ্যাসের সমন্বয় সূত্র ও আদর্শ গ্যাস সমীকরণ

বয়েল, চার্লস ও অ্যাভোগেড্রোর সূত্রের সমন্বয়ে আদর্শ গ্যাস সমীকরণ পাওয়া যায়:

$$\boxed{\enspace PV = nRT \enspace}$$

### বিভিন্ন অবস্থায় সমন্বয় সূত্রের রূপসমূহ

| শর্ত / অবস্থা | প্রযোজ্য সূত্র | ব্যাখ্যা |
| :--- | :--- | :--- |
| নির্দিষ্ট ভরের গ্যাস ($m, M$ স্থির) | $$\frac{P_1 V_1}{T_1} = \frac{P_2 V_2}{T_2}$$ | সমন্বয় সূত্র |
| স্থির তাপমাত্রা ($T_1 = T_2$) | $$P_1 V_1 = P_2 V_2$$ | বয়েলের সূত্র |
| স্থির আয়তন ($V_1 = V_2$) | $$\frac{P_1}{T_1} = \frac{P_2}{T_2}$$ | চাপীয় সূত্র |
| স্থির চাপ ($P_1 = P_2$) | $$\frac{V_1}{T_1} = \frac{V_2}{T_2}$$ | চার্লসের সূত্র |
| ঘনত্ব ($\rho$) ভিন্ন থাকলে ($m, M$ স্থির) | $$\frac{P_1}{\rho_1 T_1} = \frac{P_2}{\rho_2 T_2}$$ | যেহেতু $\rho = \frac{m}{V} \Rightarrow \rho \propto \frac{1}{V}$ |
| মোলসংখ্যা ($n$) ভিন্ন থাকলে | $$\frac{P_1 V_1}{n_1 T_1} = \frac{P_2 V_2}{n_2 T_2}$$ | যেহেতু $R = \frac{PV}{nT}$ ধ্রুবক |
| ভর ($m$) ও আণবিক ভর ($M$) উভয়ই ভিন্ন হলে | $$\frac{P_1 V_1 M_1}{m_1 T_1} = \frac{P_2 V_2 M_2}{m_2 T_2}$$ | যেহেতু $n = \frac{m}{M}$ (**মাস্টার সূত্র**) |
| একই গ্যাস কিন্তু ভর ভিন্ন ($M_1 = M_2$) | $$\frac{P_1 V_1}{m_1 T_1} = \frac{P_2 V_2}{m_2 T_2}$$ | $M_1 = M_2$ বাদ দিয়ে |
| সমভর কিন্তু ভিন্ন গ্যাস ($m_1 = m_2$) | $$\frac{P_1 V_1 M_1}{T_1} = \frac{P_2 V_2 M_2}{T_2}$$ | $m_1 = m_2$ বাদ দিয়ে |

> [!note] মাস্টার সূত্রের ব্যবহার
> $\frac{P_1 V_1 M_1}{m_1 T_1} = \frac{P_2 V_2 M_2}{m_2 T_2}$—এই একটি মাত্র সূত্র মনে রাখলেই গ্যাসের যেকোনো পরিবর্তিত অবস্থার সকল সূত্র সহজেই বের করা যায় (যে রাশিটি স্থির থাকবে তা উভয় পক্ষ থেকে বাদ দিলেই হবে)।

---

> [!important] 01: স্থির চাপে $3 \times 10^{-4}\,m^3$ বায়ুকে $0^\circ\text{C}$ হতে $50^\circ\text{C}$ পর্যন্ত তাপমাত্রা বৃদ্ধি করলে এর আয়তন $3.54 \times 10^{-4}\,m^3$ হয়। গ্যাসের আয়তন প্রসারণ গুণাঙ্ক কত?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > $0^\circ\text{C}$ তাপমাত্রায় আয়তন, $V_0 = 3 \times 10^{-4}\,m^3$  
> > $50^\circ\text{C}$ তাপমাত্রায় আয়তন, $V_\theta = 3.54 \times 10^{-4}\,m^3$  
> > তাপমাত্রা, $\theta = 50^\circ\text{C}$
> >
> > আমরা জানি,
> >
> > $$
> > V_\theta = V_0(1 + \gamma_p \theta)
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > 3.54 \times 10^{-4} = 3 \times 10^{-4}(1 + \gamma_p \times 50)
> > $$
> >
> > $$
> > \Rightarrow 1 + 50\gamma_p = \frac{3.54 \times 10^{-4}}{3 \times 10^{-4}}
> > $$
> >
> > $$
> > \Rightarrow 1 + 50\gamma_p = 1.18
> > $$
> >
> > $$
> > \Rightarrow 50\gamma_p = 1.18 - 1
> > $$
> >
> > $$
> > \Rightarrow 50\gamma_p = 0.18
> > $$
> >
> > $$
> > \Rightarrow \gamma_p = \frac{0.18}{50}
> > $$
> >
> > অতএব,
> >
> > $$
> > \gamma_p = \boxed{\enspace 0.0036\,^\circ\text{C}^{-1} \enspace}
> > $$

---

## গ্যাসের গতিতত্ত্ব ও অণুগুলোর বিভিন্ন বেগ

> [!note] তাপমাত্রা ও গতিশক্তি
> তাপমাত্রা ($T$) বৃদ্ধি করলে গ্যাসের অণুগুলোর বেগ বৃদ্ধি পায়। ফলে অণুগুলোর গতিশক্তি ($E_k$) তাপমাত্রার সমানুপাতিক:
> $$E_k \propto T$$

### গড়বেগ, গড় বর্গবেগ ও মূল গড় বর্গবেগ

ধরি, কোনো পাত্রে আবদ্ধ একটি গ্যাসের $N$-সংখ্যক অণুর বেগ যথাক্রমে $c_1, c_2, c_3, \dots, c_N$।

1. **গড়বেগ ($\bar{c}$ বা $c_{\text{avg}}$):** সকল অণুর বেগের গাণিতিক গড়।
$$\boxed{\enspace \bar{c} = \frac{c_1 + c_2 + c_3 + \dots + c_N}{N} \enspace}$$

2. **গড় বর্গবেগ ($\overline{c^2}$):** সকল অণুর বেগের বর্গের গাণিতিক গড়।
$$\boxed{\enspace \overline{c^2} = \frac{c_1^2 + c_2^2 + c_3^2 + \dots + c_N^2}{N} \enspace}$$

3. **মূল গড় বর্গবেগ ($c_{\text{rms}}$):** সকল অণুর বেগের বর্গের গড় মানের বর্গমূল।
$$\boxed{\enspace c_{\text{rms}} = \sqrt{\overline{c^2}} = \sqrt{\frac{c_1^2 + c_2^2 + c_3^2 + \dots + c_N^2}{N}} \enspace}$$

---

### কেন গড়বেগ ব্যবহার না করে মূল গড় বর্গবেগ ($c_{\text{rms}}$) ব্যবহার করা হয়?

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Container box
  \fill[blue!8] (1.0, 0.8) rectangle (7.4, 3.2);
  \draw[very thick, blue] (1.0, 0.8) rectangle (7.4, 3.2);

  % Molecule 1 moving right (+3 m/s)
  \fill[red] (2.4, 2.0) circle (0.18);
  \draw[->, very thick, red] (2.6, 2.0) -- (4.0, 2.0);
  \node[above, red] at (3.3, 2.1) {$+3\,\mathrm{m\,s^{-1}}$};

  % Molecule 2 moving left (-3 m/s)
  \fill[teal] (6.0, 2.0) circle (0.18);
  \draw[->, very thick, teal] (5.8, 2.0) -- (4.4, 2.0);
  \node[below, teal] at (5.1, 1.9) {$-3\,\mathrm{m\,s^{-1}}$};

  \node at (4.2, 0.25) {$\mathrm{Opposite\ velocities\ yield}\ \bar{c} = 0,\ \mathrm{but}\ c_{\mathrm{rms}} = 3\,\mathrm{m\,s^{-1}}$};
\end{tikzpicture}
\end{document}
```

> [!note] $c_{\text{rms}}$ ব্যবহারের যৌক্তিকতা
> ধরি, একটি পাত্রে দুটি অণু বিপরীত দিকে সমান দ্রুতিতে ($+3\,m\,s^{-1}$ এবং $-3\,m\,s^{-1}$) গতিশীল।
> - যেহেতু **বেগ একটি ভেক্টর রাশি**, তাই এদের গড়বেগ নির্ণয় করলে পাই:
>
> $$
> \bar{c} = \frac{+3 + (-3)}{2} = 0\,m\,s^{-1}
> $$
>
> - কিন্তু বেগ যেদিকেই থাকুক না কেন, সবদিকেই গতিশক্তি তৈরি হয়; কারণ **গতিশক্তি একটি স্কেলার রাশি**। ফলে গড়বেগ ($\bar{c} = 0$) ব্যবহার করলে গ্যাসের মোট গতিশক্তি শূন্য চলে আসে, যা বাস্তবে সত্য নয়।
> - পক্ষান্তরে, মূল গড় বর্গবেগ ($c_{\text{rms}}$) নির্ণয়ের সময় প্রথমে বেগগুলোর বর্গ করা হয় বলে ঋণাত্মক চিহ্ন ধনাত্মক হয়ে যায়:
>
> $$
> \overline{c^2} = \frac{(+3)^2 + (-3)^2}{2} = \frac{9 + 9}{2} = 9\,m^2\,s^{-2}
> $$
>
> $$
> \Rightarrow c_{\text{rms}} = \sqrt{\overline{c^2}} = \sqrt{9} = 3\,m\,s^{-1}
> $$
>
> - এজন্যই গ্যাসের চাপ ও গতিশক্তি নির্ণয়ে গড়বেগের পরিবর্তে **$c_{\text{rms}}$** ব্যবহার করা হয়।

---

## আদর্শ গ্যাসের চাপের রাশিমালা

> গ্যাসের গতিতত্ত্ব অনুসারে কোনো আবদ্ধ পাত্রে রক্ষিত আদর্শ গ্যাসের চাপ, গ্যাসের ঘনত্ব ও গড় বর্গবেগের গুণফলের এক-তৃতীয়াংশের সমান।

$$\boxed{\enspace P = \frac{1}{3}\frac{mN}{V}c_{\text{rms}}^2 = \frac{1}{3}\rho c_{\text{rms}}^2 = \frac{1}{3}mn\overline{c^2} \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Left Panel: 3D Cube of side l
  % Front face: (1.2, 1.0) to (3.8, 3.6)
  % Back face shifted by (+0.9, +0.7): (2.1, 1.7) to (4.7, 4.3)
  \draw[dashed, thick, gray] (1.2, 1.0) -- (2.1, 1.7);
  \draw[dashed, thick, gray] (2.1, 1.7) -- (4.7, 1.7);
  \draw[dashed, thick, gray] (2.1, 1.7) -- (2.1, 4.3);

  \draw[very thick, blue] (1.2, 1.0) rectangle (3.8, 3.6);
  \draw[very thick, blue] (1.2, 3.6) -- (2.1, 4.3) -- (4.7, 4.3) -- (3.8, 3.6);
  \draw[very thick, blue] (4.7, 4.3) -- (4.7, 1.7) -- (3.8, 1.0);

  % Axes from front-bottom-left corner
  \draw[->, thick] (1.2, 1.0) -- (5.3, 1.0) node[right] {$X$};
  \draw[->, thick] (1.2, 1.0) -- (1.2, 4.9) node[above] {$Y$};
  \draw[->, thick] (1.2, 1.0) -- (0.3, 0.3) node[below left] {$Z$};

  % Side length label l
  \node[below] at (2.5, 0.92) {$l$};
  \node[left] at (1.12, 2.3) {$l$};

  % Molecule inside cube
  \fill[red] (2.8, 2.4) circle (0.12);
  \node[below left, red] at (2.75, 2.35) {$m$};
  \draw[->, very thick, red] (2.8, 2.4) -- (3.55, 3.15) node[above, red] {$\vec{c}_1$};
  \draw[->, thick, teal] (2.8, 2.4) -- (3.55, 2.4) node[below right, teal] {$u_1$};
  \draw[->, thick, orange] (2.8, 2.4) -- (2.8, 3.15) node[left, orange] {$v_1$};

  \node at (2.9, -0.3) {$\mathrm{Cubic\ vessel}\ (V = l^3)$};

  % Right Panel: Elastic collision along X-axis
  \fill[gray!20] (6.4, 1.2) rectangle (6.7, 3.8);
  \draw[very thick] (6.7, 1.2) -- (6.7, 3.8);
  \fill[gray!20] (9.1, 1.2) rectangle (9.4, 3.8);
  \draw[very thick] (9.1, 1.2) -- (9.1, 3.8);

  % Molecule going right and bouncing left
  \fill[red] (7.5, 2.8) circle (0.13);
  \draw[->, very thick, blue] (7.68, 2.8) -- (8.85, 2.8);
  \node[above, blue] at (8.25, 2.88) {$+mu_1$};

  \fill[red!40] (8.85, 2.1) circle (0.13);
  \draw[thick, red] (8.85, 2.1) circle (0.13);
  \draw[->, very thick, red] (8.65, 2.1) -- (7.45, 2.1);
  \node[below, red] at (8.05, 2.02) {$-mu_1$};

  \draw[<->, thick] (6.7, 0.85) -- (9.1, 0.85);
  \node[below] at (7.9, 0.80) {$l$};

  \node at (7.9, -0.3) {$\mathrm{Elastic\ collision\ along\ } X$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof (আদর্শ গ্যাসের চাপের রাশিমালা প্রতিপাদন)
> ধরি, একটি ঘনকাকার পাত্রে আবদ্ধ কোনো আদর্শ গ্যাসের:  
> মোট অণুর সংখ্যা $= N$  
> ঘনকের প্রতি বাহুর দৈর্ঘ্য $= l$  
> পাত্রের বা গ্যাসের আয়তন, $V = l^3$  
> প্রতিটি অণুর ভর $= m$  
> মোট গ্যাসের ভর, $M = mN$
>
> ধরি, ১ম অণুটির বেগ $\vec{c}_1$, যার $X, Y, Z$ অক্ষ বরাবর উপাংশ যথাক্রমে $u_1, v_1, w_1$। তাহলে,
>
> $$
> \vec{c}_1 = u_1\hat{i} + v_1\hat{j} + w_1\hat{k}
> $$
>
> সুতরাং বেগের বর্গের মান,
>
> $$
> c_1^2 = u_1^2 + v_1^2 + w_1^2 \qquad \dots\enspace (i)
> $$
>
> অনুরূপভাবে ২য় হতে $N$-তম অণুর জন্য,
>
> $$
> c_2^2 = u_2^2 + v_2^2 + w_2^2
> $$
>
> $$
> \vdots
> $$
>
> $$
> c_N^2 = u_N^2 + v_N^2 + w_N^2
> $$
>
> ---
>
> $\Rightarrow$ **$X$-অক্ষ বরাবর ভরবেগের পরিবর্তনের হার:**
>
> $m$ ভরের ১ম অণুটি $x$-অক্ষ বরাবর $u_1$ বেগে গতিশীল হয়ে পাত্রের একটি দেয়ালে আঘাত করে। যেহেতু সংঘর্ষটি **স্থিতিস্থাপক**, তাই আঘাতের পর বেগের মান একই রেখে বিপরীত দিকে ($-u_1$ বেগে) ফিরে আসে।
>
> সুতরাং, অণুটির ভরবেগের পরিবর্তন,
>
> $$
> \Delta p = -mu_1 - mu_1 = -2mu_1
> $$
>
> $x$-অক্ষের দুই বিপরীত দেয়ালে ক্রমিক দুটি ধাক্কার মধ্যবর্তী সময় $t = \frac{l}{u_1}$ হলে পাত্রের দেয়াল দ্বারা অণুটির ওপর প্রযুক্ত বল,
>
> $$
> F_{\text{অণু}} = -\frac{2mu_1}{t}
> $$
>
> নিউটনের ৩য় সূত্রানুসারে, অণুটি দ্বারা দেয়ালের ওপর প্রযুক্ত বল,
>
> $$
> F_x = -\left(-\frac{2mu_1}{t}\right) = +\frac{2mu_1}{t}
> $$
>
> $t = \frac{l}{u_1}$ বসিয়ে পাই,
>
> $$
> F_x = \frac{2mu_1}{\frac{l}{u_1}}
> $$
>
> $$
> = \frac{2mu_1^2}{l}
> $$
>
> ---
>
> $\Rightarrow$ **তিন অক্ষ বরাবর ১ম অণুর মোট ভরবেগের পরিবর্তনের হার:**
>
> - $x$-অক্ষ বরাবর ভরবেগের পরিবর্তনের হার $= \frac{2mu_1^2}{l}$
> - $y$-অক্ষ বরাবর ভরবেগের পরিবর্তনের হার $= \frac{2mv_1^2}{l}$
> - $z$-অক্ষ বরাবর ভরবেগের পরিবর্তনের হার $= \frac{2mw_1^2}{l}$
>
> সুতরাং, ঐ অণুর জন্য পাত্রের ছয়টি দেয়ালের ওপর মোট ভরবেগের পরিবর্তনের হার (নিউটনের ২য় সূত্রানুসারে প্রযুক্ত বল),
>
> $$
> F_1 = \frac{2mu_1^2}{l} + \frac{2mv_1^2}{l} + \frac{2mw_1^2}{l}
> $$
>
> $$
> = \frac{2m}{l}\left(u_1^2 + v_1^2 + w_1^2\right)
> $$
>
> $(i)$ নং হতে মান বসিয়ে পাই,
>
> $$
> F_1 = \frac{2m}{l} c_1^2
> $$
>
> ---
>
> $\Rightarrow$ **সমস্ত গ্যাসের অণু দ্বারা দেয়ালের ওপর মোট প্রযুক্ত বল ($F$):**
>
> $N$-সংখ্যক অণুর জন্য মোট ভরবেগের পরিবর্তনের হার (= মোট প্রযুক্ত বল $F$),
>
> $$
> F = \frac{2m}{l}c_1^2 + \frac{2m}{l}c_2^2 + \frac{2m}{l}c_3^2 + \dots + \frac{2m}{l}c_N^2
> $$
>
> $$
> = \frac{2m}{l}\left(c_1^2 + c_2^2 + c_3^2 + \dots + c_N^2\right)
> $$
>
> লব ও হরকে $N$ দ্বারা গুণ করে পাই,
>
> $$
> F = \frac{2m}{l} \times N \left(\frac{c_1^2 + c_2^2 + c_3^2 + \dots + c_N^2}{N}\right)
> $$
>
> যেহেতু $\frac{c_1^2 + c_2^2 + \dots + c_N^2}{N} = \overline{c^2} = c_{\text{rms}}^2$, তাই
>
> $$
> F = \frac{2mN}{l} c_{\text{rms}}^2
> $$
>
> ---
>
> $\Rightarrow$ **গ্যাসের চাপ ($P$):**
>
> ঘনকের ছয়টি তলের মোট ক্ষেত্রফল $A = 6l^2$। আমরা জানি, চাপ $P = \frac{F}{A}$।
>
> $$
> P = \frac{2mN c_{\text{rms}}^2}{l \times 6l^2}
> $$
>
> $$
> = \frac{1}{3}\frac{mN}{l^3} c_{\text{rms}}^2
> $$
>
> যেহেতু ঘনকের আয়তন $V = l^3$, তাই মূল সূত্র,
>
> $$
> \boxed{\enspace P = \frac{1}{3}\frac{mN}{V} c_{\text{rms}}^2 \enspace}
> $$

> [!note] কেন ঋণাত্মক চিহ্ন (`-`) বাদ গেল?
> ভরবেগের পরিবর্তন যে বস্তুর হয়, প্রযুক্ত বল সেই বস্তুর ওপরই ক্রিয়া করে। এখানে অণুর ভরবেগের পরিবর্তনের হার $-\frac{2mu_1}{t}$ হলো **দেয়াল কর্তৃক অণুর ওপর প্রযুক্ত বল**। কিন্তু গ্যাসের চাপ নির্ণয়ের জন্য আমাদের প্রয়োজন **অণু কর্তৃক দেয়ালের ওপর প্রযুক্ত বল**, যা নিউটনের ৩য় সূত্রানুসারে সমান ও বিপরীতমুখী অর্থাৎ $-\left(-\frac{2mu_1}{t}\right) = +\frac{2mu_1}{t}$।

---

### চাপের সূত্র থেকে প্রাপ্ত অন্যান্য গুরুত্বপূর্ণ সম্পর্ক

#### ১. চাপ ও ঘনত্বের সম্পর্ক

$$\boxed{\enspace P = \frac{1}{3}\rho c_{\text{rms}}^2 \enspace} \qquad \Rightarrow \qquad \boxed{\enspace c_{\text{rms}} = \sqrt{\frac{3P}{\rho}} \enspace}$$

> [!tip]- Proof ($P = \frac{1}{3}\rho c_{\text{rms}}^2$ এবং $P = \frac{1}{3}mn\overline{c^2}$)
> আমরা জানি,
>
> $$
> P = \frac{1}{3}\frac{mN}{V} c_{\text{rms}}^2
> $$
>
> যেহেতু মোট ভর $M = mN$ এবং গ্যাসের ঘনত্ব $\rho = \frac{M}{V}$, তাই
>
> $$
> P = \frac{1}{3}\frac{M}{V} c_{\text{rms}}^2 = \frac{1}{3}\rho c_{\text{rms}}^2
> $$
>
> এখান থেকে মূল গড় বর্গবেগ,
>
> $$
> c_{\text{rms}}^2 = \frac{3P}{\rho}
> $$
>
> $$
> \Rightarrow \boxed{\enspace c_{\text{rms}} = \sqrt{\frac{3P}{\rho}} \enspace}
> $$
>
> আবার, একক আয়তনে অণুর সংখ্যা $n = \frac{N}{V}$ বসালে পাই,
>
> $$
> \boxed{\enspace P = \frac{1}{3}mn\overline{c^2} \enspace}
> $$

---

#### ২. চাপ ও গতিশক্তির সম্পর্ক

$$\boxed{\enspace P = \frac{2}{3}\frac{E}{V} \enspace} \qquad \Rightarrow \qquad \boxed{\enspace E = \frac{3}{2}PV \enspace}$$

> [!tip]- Proof ($P = \frac{2}{3}\frac{E}{V}$)
> আমরা জানি,
>
> $$
> P = \frac{1}{3}\frac{mN}{V}\overline{c^2}
> $$
>
> যেহেতু মোট ভর $M = mN$, তাই
>
> $$
> P = \frac{1}{3}M\overline{c^2} \cdot \frac{1}{V}
> $$
>
> লব ও হরকে $2$ দ্বারা গুণ করে পাই,
>
> $$
> P = \frac{2}{3}\left(\frac{1}{2}M\overline{c^2}\right)\frac{1}{V}
> $$
>
> এখানে গ্যাসের মোট গতিশক্তি $E = \frac{1}{2}M\overline{c^2}$। সুতরাং,
>
> $$
> \boxed{\enspace P = \frac{2}{3}\frac{E}{V} \enspace}
> $$
>
> *(অর্থাৎ, কোনো আদর্শ গ্যাসের চাপ এর একক আয়তনের গতিশক্তির $\frac{2}{3}$ গুণ।)*

---

#### ৩. গতিশক্তি ও তাপমাত্রার সম্পর্ক

| পরিমাণ | গ্যাসের গতিশক্তি ($E$) |
| :--- | :--- |
| $n$ মোল গ্যাসের গতিশক্তি | $$E = \frac{3}{2}PV = \frac{3}{2}nRT$$ |
| $1$ মোল গ্যাসের গতিশক্তি | $$E = \frac{3}{2}RT$$ |
| $1$-টি অণুর গড় গতিশক্তি | $$E = \frac{3}{2}\frac{RT}{N_A} = \frac{3}{2}kT$$ |

> [!tip]- Proof (তাপমাত্রার মাধ্যমে গতিশক্তির রাশিমালা)
> আমরা জানি, চাপ ও গতিশক্তির সম্পর্ক হতে,
>
> $$
> P = \frac{2}{3}\frac{E}{V}
> $$
>
> $$
> \Rightarrow E = \frac{3}{2}PV
> $$
>
> আদর্শ গ্যাস সমীকরণ $PV = nRT$ বসিয়ে পাই, $n$ মোল গ্যাসের গতিশক্তি:
>
> $$
> \boxed{\enspace E = \frac{3}{2}nRT \enspace}
> $$
>
> - $n = 1\,\text{mol}$ গ্যাসের জন্য:
>
> $$
> \boxed{\enspace E = \frac{3}{2}RT \enspace}
> $$
>
> - $1$ মোল গ্যাসে অণুর সংখ্যা অ্যাভোগেড্রোর সংখ্যা $N_A$ ($6.023 \times 10^{23}$)। সুতরাং $1$-টি অণুর গড় গতিশক্তি:
>
> $$
> E = \frac{3}{2}\frac{RT}{N_A}
> $$
>
> এখানে বোল্টজম্যান ধ্রুবক $k = \frac{R}{N_A} = 1.38 \times 10^{-23}\,J\,K^{-1}$। অতএব,
>
> $$
> \boxed{\enspace E = \frac{3}{2}kT \enspace}
> $$

---

#### ৪. তাপমাত্রা ও মূল গড় বর্গবেগের ($c_{\text{rms}}$) সম্পর্ক

$$\boxed{\enspace c_{\text{rms}} = \sqrt{\frac{3RT}{M}} = \sqrt{\frac{3kT}{m}} \enspace}$$

$$\boxed{\enspace c_{\text{rms}} \propto \sqrt{T} \enspace}$$

> [!note] প্রতীকের তাৎপর্য (ভরের পার্থক্য)
> - $M \rightarrow$ **এক মোল** গ্যাসের ভর বা আণবিক ভর ($kg\,mol^{-1}$ এককে)
> - $m \rightarrow$ **একটি অণুর** ভর ($kg$ এককে)

> [!tip]- Proof ($c_{\text{rms}} = \sqrt{\frac{3RT}{M}} = \sqrt{\frac{3kT}{m}}$)
> $1$ মোল আদর্শ গ্যাসের জন্য ($n = 1$ এবং মোট ভর $= M$),
>
> $$
> PV = \frac{1}{3}M c_{\text{rms}}^2
> $$
>
> আবার $1$ মোল গ্যাসের জন্য $PV = RT$। সুতরাং,
>
> $$
> \frac{1}{3}M c_{\text{rms}}^2 = RT
> $$
>
> $$
> \Rightarrow c_{\text{rms}}^2 = \frac{3RT}{M}
> $$
>
> $$
> \Rightarrow \boxed{\enspace c_{\text{rms}} = \sqrt{\frac{3RT}{M}} \enspace}
> $$
>
> আবার লব ও হরকে $N_A$ দ্বারা ভাগ করলে $\frac{R}{N_A} = k$ (বোল্টজম্যান ধ্রুবক) এবং $\frac{M}{N_A} = m$ (একটি অণুর ভর)। সুতরাং,
>
> $$
> \boxed{\enspace c_{\text{rms}} = \sqrt{\frac{3kT}{m}} \enspace}
> $$

---

### গ্যাসের অণুর তিন ধরনের বেগের তুলনা

| বেগের নাম | মোলার ভরের ($M$) মাধ্যমে | একক অণুর ভরের ($m$) মাধ্যমে | চাপ ও ঘনত্বের মাধ্যমে |
| :--- | :--- | :--- | :--- |
| মূল গড় বর্গবেগ ($c_{\text{rms}}$) | $$\sqrt{\frac{3RT}{M}}$$ | $$\sqrt{\frac{3kT}{m}}$$ | $$\sqrt{\frac{3P}{\rho}} = \sqrt{\frac{3PV}{M_{\text{total}}}}$$ |
| গড়বেগ ($c_{\text{avg}}$) | $$\sqrt{\frac{8RT}{\pi M}}$$ | $$\sqrt{\frac{8kT}{\pi m}}$$ | $$\sqrt{\frac{8P}{\pi\rho}}$$ |
| সর্বাধিক সম্ভাব্য বেগ ($c_{\text{mp}}$) | $$\sqrt{\frac{2RT}{M}}$$ | $$\sqrt{\frac{2kT}{m}}$$ | $$\sqrt{\frac{2P}{\rho}}$$ |

---

### চাপের পরিবর্তনে গতিশক্তি ও $c_{\text{rms}}$-এর ওপর প্রভাব (MCQ কনসেপ্ট)

> [!important] 02: কোনো আদর্শ গ্যাসের ওপর প্রযুক্ত চাপ $2$ গুণ করা হলে গ্যাসের গতিশক্তি কত গুণ হবে?  
> <span style="font-weight: normal;">*[(ক) $2$ গুণ $\quad$ (খ) $4$ গুণ $\quad$ (গ) $\sqrt{2}$ গুণ $\quad$ (ঘ) অপরিবর্তিত (None)]*</span>
>
> > [!tip]- Solution
> >
> > সূত্র $E = \frac{3}{2}PV$ দেখে প্রথমে মনে হতে পারে যে চাপ ($P$) দ্বিগুণ হলে গতিশক্তি ($E$)-ও দ্বিগুণ হবে।
> >
> > কিন্তু আদর্শ গ্যাসের ক্ষেত্রে স্থির তাপমাত্রায় চাপ দ্বিগুণ ($P' = 2P$) করা হলে বয়েলের সূত্রানুসারে ($P \propto \frac{1}{V}$) আয়তন অর্ধেক ($V' = \frac{1}{2}V$) হয়ে যায়।
> >
> > সুতরাং, পরিবর্তিত অবস্থায়,
> >
> > $$
> > E' = \frac{3}{2}P'V'
> > $$
> >
> > $$
> > = \frac{3}{2}(2P)\left(\frac{1}{2}V\right)
> > $$
> >
> > $$
> > = \frac{3}{2}PV = E
> > $$
> >
> > অর্থাৎ, চাপ দ্বিগুণ করলেও আয়তন অর্ধেক হয়ে যাওয়ায় গতিশক্তি **অপরিবর্তিত** থাকবে।
> >
> > অতএব, সঠিক উত্তর: $\boxed{\enspace \text{অপরিবর্তিত (None)} \enspace}$

> [!note] গতিশক্তির নির্ভরশীলতা (গুরুত্বপূর্ণ কনসেপ্ট)
> - নির্দিষ্ট মোলের যেকোনো আদর্শ গ্যাসের গতিশক্তি **একমাত্র তাপমাত্রা ($T$)-এর ফাংশন** ($E = \frac{3}{2}nRT$)—গ্যাস যেকোনো প্রকারেরই হোক না কেন (যদি মোলসংখ্যা ও স্বাধীনতার মাত্রা একই থাকে)। কেবল তাপমাত্রা পরিবর্তিত হলেই গতিশক্তি পরিবর্তিত হবে।
> - **ব্যতিক্রম (সতর্কতা):** প্রশ্নে যদি **গ্যাস সিলিন্ডার** বা এমন কোনো পাত্রের কথা উল্লেখ থাকে যেখানে **আয়তন ($V$) স্থির**, তবে সেখানে চাপ পরিবর্তনের প্রভাব গতিশক্তিতে থাকবে (কারণ স্থির আয়তনে $P$ দ্বিগুণ হলে $T$-ও দ্বিগুণ হবে, ফলে $E$ দ্বিগুণ হবে)।

---

> [!important] 03: কোনো গ্যাসের চাপ $4$ গুণ করলে অণুগুলোর মূল গড় বর্গবেগ ($c_{\text{rms}}$) কত গুণ হবে?  
> <span style="font-weight: normal;">*[(ক) $2$ গুণ $\quad$ (খ) $4$ গুণ $\quad$ (গ) $\frac{1}{2}$ গুণ $\quad$ (ঘ) অপরিবর্তিত (None)]*</span>
>
> > [!tip]- Solution
> >
> > আমরা জানি,
> >
> > $$
> > c_{\text{rms}} = \sqrt{\frac{3PV}{M}} = \sqrt{\frac{3P}{\rho}}
> > $$
> >
> > স্থির তাপমাত্রায় চাপ $4$ গুণ ($P' = 4P$) করা হলে বয়েলের সূত্রানুসারে আয়তন $\frac{1}{4}$ গুণ ($V' = \frac{V}{4}$) হয়ে যায়।
> >
> > যেহেতু ঘনত্ব $\rho = \frac{M}{V}$, তাই পরিবর্তিত ঘনত্ব হয় $\rho' = \frac{M}{V/4} = 4\rho$।
> >
> > সুতরাং, পরিবর্তিত মূল গড় বর্গবেগ,
> >
> > $$
> > c'_{\text{rms}} = \sqrt{\frac{3 \times 4P}{4\rho}}
> > $$
> >
> > $$
> > = \sqrt{\frac{3P}{\rho}} = c_{\text{rms}}
> > $$
> >
> > অতএব, সঠিক উত্তর: $\boxed{\enspace \text{অপরিবর্তিত (None)} \enspace}$

> [!note] $c_{\text{rms}}$-এর নির্ভরশীলতা
> একই গ্যাসের (অর্থাৎ আণবিক ভর $M$ স্থির) ক্ষেত্রে $c_{\text{rms}}$ **একমাত্র তাপমাত্রা ($T$) পরিবর্তনেই** পরিবর্তিত হয়। তবে গ্যাস ভিন্ন হলে (আণবিক ভর $M$ ভিন্ন হলে) একই তাপমাত্রাতেও $c_{\text{rms}}$ ভিন্ন হয়।

---

### একই তাপমাত্রায় সকল গ্যাসের অণুর গড় গতিশক্তি সমান

> [!tip]- Proof (একই তাপমাত্রায় সকল গ্যাসের অণুর গড় গতিশক্তি সমান)
> ধরি, একই পরম তাপমাত্রা $T$-তে দুটি ভিন্ন গ্যাসের প্রতিটি অণুর ভর যথাক্রমে $m_1$ ও $m_2$ এবং তাদের মূল গড় বর্গবেগ যথাক্রমে $c_1$ ও $c_2$।
>
> ১ম গ্যাসের একটি অণুর গতিশক্তি $E_1 = \frac{1}{2}m_1 c_1^2$ এবং ২য় গ্যাসের একটি অণুর গতিশক্তি $E_2 = \frac{1}{2}m_2 c_2^2$।
>
> ১ম গ্যাসের জন্য আমরা জানি,
>
> $$
> c_1 = \sqrt{\frac{3kT}{m_1}}
> $$
>
> $$
> \Rightarrow c_1^2 = \frac{3kT}{m_1}
> $$
>
> $$
> \Rightarrow T = \frac{m_1 c_1^2}{3k} \qquad \dots\enspace (i)
> $$
>
> অনুরূপভাবে ২য় গ্যাসের জন্য,
>
> $$
> c_2 = \sqrt{\frac{3kT}{m_2}}
> $$
>
> $$
> \Rightarrow c_2^2 = \frac{3kT}{m_2}
> $$
>
> $$
> \Rightarrow T = \frac{m_2 c_2^2}{3k} \qquad \dots\enspace (ii)
> $$
>
> $(i)$ ও $(ii)$ নং সমীকরণ তুলনা করে পাই,
>
> $$
> \frac{m_1 c_1^2}{3k} = \frac{m_2 c_2^2}{3k}
> $$
>
> $$
> \Rightarrow m_1 c_1^2 = m_2 c_2^2
> $$
>
> উভয় পক্ষকে $\frac{1}{2}$ দ্বারা গুণ করে পাই,
>
> $$
> \frac{1}{2}m_1 c_1^2 = \frac{1}{2}m_2 c_2^2
> $$
>
> $$
> \Rightarrow \boxed{\enspace E_1 = E_2 \enspace} \qquad \text{(প্রমাণিত)}
> $$

---

## গ্রাহামের ব্যাপন সূত্র ও ডাল্টনের আংশিক চাপ সূত্র

### গ্রাহামের ব্যাপন সূত্র (Graham's Law of Diffusion)

> স্থির তাপমাত্রা ও চাপে কোনো গ্যাসের ব্যাপন হার বা অণুগুলোর মূল গড় বর্গবেগ ঐ গ্যাসের ঘনত্বের বর্গমূলের ব্যস্তানুপাতিক।

$$\boxed{\enspace \frac{c_1}{c_2} = \frac{r_1}{r_2} = \sqrt{\frac{\rho_2}{\rho_1}} \enspace}$$

> [!tip]- Proof (গতিতত্ত্ব হতে গ্রাহামের ব্যাপন সূত্র)
> আমরা জানি,
>
> $$
> c_{\text{rms}} = c = \sqrt{\frac{3P}{\rho}}
> $$
>
> স্থির চাপে ($P$ ধ্রুবক),
>
> $$
> c \propto \frac{1}{\sqrt{\rho}}
> $$
>
> সুতরাং দুটি গ্যাসের জন্য,
>
> $$
> \frac{c_1}{c_2} = \sqrt{\frac{\rho_2}{\rho_1}}
> $$
>
> যেহেতু গ্যাসের ব্যাপন হার ($r$) অণুগুলোর বেগের ($c$) সমানুপাতিক, তাই
>
> $$
> \boxed{\enspace \frac{r_1}{r_2} = \sqrt{\frac{\rho_2}{\rho_1}} \enspace}
> $$

---

### ডাল্টনের আংশিক চাপ সূত্র (Dalton's Law of Partial Pressures)

> নির্দিষ্ট তাপমাত্রায় পরস্পর বিক্রিয়াহীন একাধিক গ্যাসকে সমআয়তন ($V$) পাত্রে মিশ্রিত করলে মিশ্রণের মোট চাপ উপাদান গ্যাসগুলোর আংশিক চাপের সমষ্টির সমান হয়।

$$\boxed{\enspace P = P_1 + P_2 + P_3 + \dots \enspace}$$

$$\boxed{\enspace P = \frac{1}{3}\rho_1 c_1^2 + \frac{1}{3}\rho_2 c_2^2 + \frac{1}{3}\rho_3 c_3^2 + \dots \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Container of volume V
  \fill[gray!10] (1.6, 0.9) rectangle (6.8, 3.7);
  \draw[very thick, blue] (1.6, 0.9) rectangle (6.8, 3.7);

  % Gas 1 molecules (red)
  \fill[red] (2.4, 2.9) circle (0.14);
  \fill[red] (3.6, 1.8) circle (0.14);
  \node[right, red] at (2.6, 2.95) {$m_1, c_1, \rho_1$};

  % Gas 2 molecules (teal)
  \fill[teal] (4.8, 3.1) circle (0.14);
  \fill[teal] (2.8, 1.4) circle (0.14);
  \node[right, teal] at (5.0, 3.1) {$m_2, c_2, \rho_2$};

  % Gas 3 molecules (orange)
  \fill[orange] (4.8, 1.6) circle (0.14);
  \fill[orange] (5.9, 2.3) circle (0.14);
  \node[right, orange] at (5.0, 1.6) {$m_3, c_3, \rho_3$};

  \node[above] at (4.2, 3.8) {$\mathrm{Equal\ volume}\ V$};
  \node at (4.2, 0.25) {$P = P_1 + P_2 + P_3$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof (গতিতত্ত্ব হতে ডাল্টনের আংশিক চাপ সূত্র)
> ধরি, $V$ আয়তনের পাত্রে $m_1, m_2, m_3$ ভরের তিনটি বিক্রিয়াহীন গ্যাস মিশ্রিত আছে, যাদের মূল গড় বর্গবেগ যথাক্রমে $c_1, c_2, c_3$ এবং ঘনত্ব যথাক্রমে $\rho_1, \rho_2, \rho_3$।
>
> গ্যাসগুলোর আংশিক চাপ যথাক্রমে $P_1, P_2, P_3$ হলে মিশ্রণের মোট চাপ,
>
> $$
> P = P_1 + P_2 + P_3
> $$
>
> $$
> = \frac{1}{3}\frac{m_1}{V}c_1^2 + \frac{1}{3}\frac{m_2}{V}c_2^2 + \frac{1}{3}\frac{m_3}{V}c_3^2
> $$
>
> যেহেতু $\rho_1 = \frac{m_1}{V}$, $\rho_2 = \frac{m_2}{V}$ এবং $\rho_3 = \frac{m_3}{V}$, তাই
>
> $$
> \boxed{\enspace P = \frac{1}{3}\rho_1 c_1^2 + \frac{1}{3}\rho_2 c_2^2 + \frac{1}{3}\rho_3 c_3^2 \enspace}
> $$

> [!note] শর্ত ও মোলসংখ্যার সূত্রাবলি
> - **শর্ত:** ডাল্টনের আংশিক চাপের উপরের রূপটি প্রয়োগের জন্য গ্যাসগুলোকে **সমআয়তনে ($V$)** মিশ্রিত থাকতে হবে।
> - **মোলসংখ্যা ($n$) নির্ণয়ের সকল সূত্র:**
>   $$\boxed{\enspace n = \frac{m}{M} = \frac{N}{N_A} = \frac{V_{\text{STP}}}{22.4} = S \times V \enspace}$$

---

## গাণিতিক সমস্যাবলি ($c_{\text{rms}}$, ঘনত্ব ও গ্যাস মিশ্রণ)

> [!important] 04: $0^\circ\text{C}$ উষ্ণতায় কোনো গ্যাসের একটি অণুর (কণার) ভর $2 \times 10^{-3}\,kg$ হলে তার $c_{\text{rms}}$ বেগ কত?  
> <span style="font-weight: normal;">*[দেওয়া আছে: বোল্টজম্যান ধ্রুবক, $k = 1.38 \times 10^{-23}\,J\,K^{-1}$]*</span>
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > তাপমাত্রা, $T = 0^\circ\text{C} = 273\,K$  
> > একটি অণুর ভর, $m = 2 \times 10^{-3}\,kg$  
> > বোল্টজম্যান ধ্রুবক, $k = 1.38 \times 10^{-23}\,J\,K^{-1}$
> >
> > আমরা জানি,
> >
> > $$
> > c_{\text{rms}} = \sqrt{\frac{3kT}{m}}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > c_{\text{rms}} = \sqrt{\frac{3 \times 1.38 \times 10^{-23} \times 273}{2 \times 10^{-3}}}
> > $$
> >
> > $$
> > = \sqrt{\frac{1.13022 \times 10^{-20}}{2 \times 10^{-3}}}
> > $$
> >
> > $$
> > = \sqrt{5.6511 \times 10^{-18}}
> > $$
> >
> > অতএব,
> >
> > $$
> > c_{\text{rms}} = \boxed{\enspace 2.38 \times 10^{-9}\,m\,s^{-1} \enspace}
> > $$

---

> [!important] 05: $0^\circ\text{C}$ তাপমাত্রায় $N_2$ গ্যাসের $c_{\text{rms}} = 493\,m\,s^{-1}$ হলে—  
> (i) স্বাভাবিক চাপ ও তাপমাত্রায় $N_2$-এর ঘনত্ব বের কর।  
> (ii) $2 \times 10^5\,Pa$ চাপে ও $27^\circ\text{C}$ তাপমাত্রায় $N_2$-এর ঘনত্ব কত?  
> <span style="font-weight: normal;">*[দেওয়া আছে: স্বাভাবিক চাপ ও তাপমাত্রায় পারদের ঘনত্ব $13.59 \times 10^3\,kg\,m^{-3}$ এবং $g = 9.81\,m\,s^{-2}$]*</span>
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > প্রাথমিক তাপমাত্রা, $T_1 = 0^\circ\text{C} = 273\,K$  
> > $c_{\text{rms}} = 493\,m\,s^{-1}$  
> > প্রমাণ পারদ স্তম্ভের উচ্চতা, $h = 76\,cm = 0.76\,m$  
> > পারদের ঘনত্ব, $\rho_{\text{Hg}} = 13.59 \times 10^3\,kg\,m^{-3}$  
> > অভিকর্ষজ ত্বরণ, $g = 9.81\,m\,s^{-2}$
> >
> > ---
> >
> > $\Rightarrow$ **(i) স্বাভাবিক চাপ ও তাপমাত্রায় $N_2$-এর ঘনত্ব ($\rho_1$):**
> >
> > স্বাভাবিক চাপ,
> >
> > $$
> > P_1 = h \rho_{\text{Hg}} g
> > $$
> >
> > $$
> > = 0.76 \times 13.59 \times 10^3 \times 9.81
> > $$
> >
> > $$
> > = 101321.6\,Pa
> > $$
> >
> > আমরা জানি,
> >
> > $$
> > c_{\text{rms}} = \sqrt{\frac{3P_1}{\rho_1}}
> > $$
> >
> > $$
> > \Rightarrow \rho_1 = \frac{3P_1}{c_{\text{rms}}^2}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > \rho_1 = \frac{3 \times 0.76 \times 13.59 \times 10^3 \times 9.81}{(493)^2}
> > $$
> >
> > $$
> > = \frac{303964.81}{243049}
> > $$
> >
> > অতএব,
> >
> > $$
> > \rho_1 = \boxed{\enspace 1.25\,kg\,m^{-3} \enspace}
> > $$
> >
> > *(কনসেপ্ট নোট: যেহেতু স্থির তাপমাত্রায় চাপ পরিবর্তনে $c_{\text{rms}}$ পরিবর্তিত হয় না, তাই স্বাভাবিক চাপেও $c_{\text{rms}}$-এর প্রদত্ত মানটিই ব্যবহৃত হয়েছে।)*
> >
> > ---
> >
> > $\Rightarrow$ **(ii) $2 \times 10^5\,Pa$ চাপে ও $27^\circ\text{C}$ তাপমাত্রায় $N_2$-এর ঘনত্ব ($\rho_2$):**
> >
> > এখানে,  
> > $P_2 = 2 \times 10^5\,Pa$  
> > $T_2 = (273 + 27)\,K = 300\,K$
> >
> > চাপ ও তাপমাত্রা পরিবর্তনে গ্যাসের আয়তন পরিবর্তিত হয় বলে ঘনত্বও পরিবর্তিত হবে। আমরা জানি,
> >
> > $$
> > \frac{P_1}{\rho_1 T_1} = \frac{P_2}{\rho_2 T_2}
> > $$
> >
> > $$
> > \Rightarrow \rho_2 = \frac{P_2 \rho_1 T_1}{P_1 T_2}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > \rho_2 = \frac{2 \times 10^5 \times 1.25 \times 273}{0.76 \times 13.59 \times 10^3 \times 9.81 \times 300}
> > $$
> >
> > $$
> > = \frac{6.825 \times 10^7}{3.0396 \times 10^7}
> > $$
> >
> > অতএব,
> >
> > $$
> > \rho_2 = \boxed{\enspace 2.245\,kg\,m^{-3} \enspace}
> > $$

---

> [!important] 06: $57^\circ\text{C}$ তাপমাত্রার $1\,\text{mol}$ হিলিয়াম ($\text{He}$) গ্যাসকে $27^\circ\text{C}$ তাপমাত্রার $1\,\text{mol}$ আর্গন ($\text{Ar}$) গ্যাসের সাথে মেশানো হলে মিশ্রণের চূড়ান্ত তাপমাত্রা কত হবে?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Vessel 1: He
>   \fill[red!15] (0.5, 1.0) rectangle (2.6, 2.8);
>   \draw[very thick, red] (0.5, 1.0) rectangle (2.6, 2.8);
>   \node at (1.55, 2.3) {$1\,\mathrm{mol\ He}$};
>   \node at (1.55, 1.75) {$57^\circ\mathrm{C}$};
>   \node[below, red] at (1.55, 0.9) {$E_1$};
>
>   % Plus sign
>   \node at (3.05, 1.9) {$+$};
>
>   % Vessel 2: Ar
>   \fill[blue!15] (3.5, 1.0) rectangle (5.6, 2.8);
>   \draw[very thick, blue] (3.5, 1.0) rectangle (5.6, 2.8);
>   \node at (4.55, 2.3) {$1\,\mathrm{mol\ Ar}$};
>   \node at (4.55, 1.75) {$27^\circ\mathrm{C}$};
>   \node[below, blue] at (4.55, 0.9) {$E_2$};
>
>   % Arrow
>   \draw[->, very thick, teal] (5.95, 1.9) -- (6.75, 1.9);
>
>   % Combined vessel
>   \fill[teal!15] (7.1, 0.8) rectangle (9.6, 3.0);
>   \draw[very thick, teal] (7.1, 0.8) rectangle (9.6, 3.0);
>   \node at (8.35, 2.35) {$n = 2\,\mathrm{mol}$};
>   \node at (8.35, 1.75) {$T = ?$};
>   \node[below, teal] at (8.35, 0.7) {$E = E_1 + E_2$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > হিলিয়ামের ($\text{He}$) মোলসংখ্যা, $n_1 = 1\,\text{mol}$  
> > হিলিয়ামের তাপমাত্রা, $T_1 = (57 + 273)\,K = 330\,K$  
> > আর্গনের ($\text{Ar}$) মোলসংখ্যা, $n_2 = 1\,\text{mol}$  
> > আর্গনের তাপমাত্রা, $T_2 = (27 + 273)\,K = 300\,K$  
> > মোট মোলসংখ্যা, $n = n_1 + n_2 = 1 + 1 = 2\,\text{mol}$
> >
> > যেহেতু $\text{He}$ এবং $\text{Ar}$ উভয়ই এক-পারমাণবিক গ্যাস ($f = 3$), তাই শক্তির সংরক্ষণশীলতা নীতি অনুসারে,
> >
> > $$
> > E = E_1 + E_2
> > $$
> >
> > $$
> > \Rightarrow \frac{3}{2}nRT = \frac{3}{2}n_1 R T_1 + \frac{3}{2}n_2 R T_2
> > $$
> >
> > উভয় পক্ষ হতে $\frac{3}{2}R$ বাদ দিয়ে পাই,
> >
> > $$
> > nT = n_1 T_1 + n_2 T_2
> > $$
> >
> > $$
> > \Rightarrow T = \frac{n_1 T_1 + n_2 T_2}{n}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > T = \frac{1 \times (57 + 273) + 1 \times (27 + 273)}{2}
> > $$
> >
> > $$
> > = \frac{330 + 300}{2}
> > $$
> >
> > $$
> > = \frac{630}{2}
> > $$
> >
> > $$
> > = 315\,K
> > $$
> >
> > সেলসিয়াস স্কেলে চূড়ান্ত তাপমাত্রা,
> >
> > $$
> > \theta = (315 - 273)^\circ\text{C} = \boxed{\enspace 42^\circ\text{C} \enspace}
> > $$

> [!warning] গ্যাস মিশ্রণের তাপমাত্রা নির্ণয়ে গুরুত্বপূর্ণ সতর্কতা (Admission Level)
> - সরাসরি শর্টকাট $T = \frac{n_1 T_1 + n_2 T_2}{n}$ ব্যবহার না করে সবসময় মূল শক্তির সংরক্ষণশীলতা নীতি ($E_{\text{মোট}} = E_1 + E_2$) প্রয়োগ করা নিরাপদ।
> - **সকল গ্যাসের গতিশক্তি $\frac{3}{2}nRT$ নয়**, বরং সাধারণ সূত্র হলো **$E = \frac{f}{2}nRT$**, যেখানে $f$ হলো গ্যাসের স্বাধীনতার মাত্রা (এক-পারমাণবিক গ্যাসের জন্য $f = 3$, দ্বি-পারমাণবিক গ্যাসের জন্য $f = 5$, বহু-পারমাণবিক গ্যাসের জন্য $f = 6$)।
> - উপরের অঙ্কে উভয় গ্যাস এক-পারমাণবিক এবং মোলসংখ্যা সমান ($1\,\text{mol}$) হওয়ায় কাকতালীয়ভাবে উত্তরটি দুই তাপমাত্রার সাধারণ গড় ($\frac{57+27}{2} = 42^\circ\text{C}$) এসেছে; কিন্তু মোলসংখ্যা বা স্বাধীনতার মাত্রা ভিন্ন হলে সাধারণ গড় হতো না।

---

> [!important] 07: কোনো একটি ঘরের তাপমাত্রা $0^\circ\text{C}$ এবং ঐ ঘরে $250\,\text{mol}$ দ্বি-পারমাণবিক গ্যাস (বাতাস) আছে। অন্তরক পদার্থে তৈরি একটি সিলিন্ডারে $60^\circ\text{C}$ তাপমাত্রায় $5\,\text{mol}$ হিলিয়াম ($\text{He}$) গ্যাস আছে। পাত্রটি খুলে দিলে ঘরের চূড়ান্ত তাপমাত্রা কত হবে?
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Room boundary
>   \fill[blue!8] (0.8, 0.8) rectangle (8.4, 4.0);
>   \draw[very thick, blue] (0.8, 0.8) rectangle (8.4, 4.0);
>   \node[above, blue] at (4.6, 4.05) {$\mathrm{Room\ (Diatomic\ gas,\ } f_1 = 5\mathrm{)}$};
>   \node[right, blue] at (1.1, 3.35) {$n_1 = 250\,\mathrm{mol}$};
>   \node[right, blue] at (1.1, 2.75) {$T_1 = 0^\circ\mathrm{C} = 273\,\mathrm{K}$};
>
>   % Insulated cylinder inside room
>   \fill[orange!20] (5.2, 1.3) rectangle (7.8, 3.1);
>   \draw[very thick, orange] (5.2, 1.3) rectangle (7.8, 3.1);
>   \node at (6.5, 2.65) {$\mathrm{He}\ (f_2 = 3)$};
>   \node at (6.5, 2.15) {$n_2 = 5\,\mathrm{mol}$};
>   \node at (6.5, 1.65) {$T_2 = 60^\circ\mathrm{C}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > ঘরের দ্বি-পারমাণবিক গ্যাসের জন্য: $f_1 = 5$, $n_1 = 250\,\text{mol}$, $T_1 = 0^\circ\text{C} = 273\,K$  
> > সিলিন্ডারের হিলিয়াম (এক-পারমাণবিক) গ্যাসের জন্য: $f_2 = 3$, $n_2 = 5\,\text{mol}$, $T_2 = (60 + 273)\,K = 333\,K$
> >
> > ধরি, সিলিন্ডারটি খুলে দেওয়ার পর ঘরের চূড়ান্ত তাপমাত্রা $= T$।
> >
> > শক্তির সংরক্ষণশীলতা নীতি অনুসারে, মেশার পূর্বে মোট শক্তি = মেশার পরের মোট শক্তি:
> >
> > $$
> > E_1 + E_2 = E'_1 + E'_2
> > $$
> >
> > $$
> > \Rightarrow \frac{5}{2}n_1 R T_1 + \frac{3}{2}n_2 R T_2 = \frac{5}{2}n_1 R T + \frac{3}{2}n_2 R T
> > $$
> >
> > উভয় পক্ষ হতে $R$ বাদ দিয়ে পাই,
> >
> > $$
> > \frac{5}{2}n_1 T_1 + \frac{3}{2}n_2 T_2 = T\left(\frac{5}{2}n_1 + \frac{3}{2}n_2\right)
> > $$
> >
> > $$
> > \Rightarrow T = \frac{\frac{5}{2}n_1 T_1 + \frac{3}{2}n_2 T_2}{\frac{5}{2}n_1 + \frac{3}{2}n_2}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > T = \frac{\frac{5}{2} \times 250 \times 273 + \frac{3}{2} \times 5 \times 333}{\frac{5}{2} \times 250 + \frac{3}{2} \times 5}
> > $$
> >
> > $$
> > = \frac{5 \times 250 \times 273 + 3 \times 5 \times 333}{5 \times 250 + 3 \times 5}
> > $$
> >
> > $$
> > = \frac{341250 + 4995}{1250 + 15}
> > $$
> >
> > $$
> > = \frac{346245}{1265}
> > $$
> >
> > $$
> > = 273.71\,K
> > $$
> >
> > সেলসিয়াস স্কেলে চূড়ান্ত তাপমাত্রা,
> >
> > $$
> > \theta = (273.71 - 273)^\circ\text{C} = \boxed{\enspace 0.71^\circ\text{C} \enspace}
> > $$

> [!note] গ্যাস মিশ্রণের সাধারণ সূত্র ও তাত্ত্বিক ভিত্তি
> - আদর্শ গ্যাসের মোট অভ্যন্তরীণ শক্তিই এর গতিশক্তি; এতে কোনো বিভবশক্তি নেই। এখানে গ্যাসগুলোকে আদর্শ ধরেই শক্তির সংরক্ষণশীলতা নীতি প্রয়োগ করা হয়েছে।
> - ভিন্ন স্বাধীনতার মাত্রা ($f_1, f_2$) ও ভিন্ন মোলসংখ্যার ($n_1, n_2$) দুটি গ্যাস মিশ্রিত করলে চূড়ান্ত তাপমাত্রার সাধারণ সূত্র:
>   $$\boxed{\enspace T = \frac{\frac{f_1}{2}n_1 T_1 + \frac{f_2}{2}n_2 T_2}{\frac{f_1}{2}n_1 + \frac{f_2}{2}n_2} = \frac{f_1 n_1 T_1 + f_2 n_2 T_2}{f_1 n_1 + f_2 n_2} \enspace}$$

---

> [!important] 08: $0^\circ\text{C}$ তাপমাত্রায় এবং $1.0 \times 10^5\,Pa$ চাপে $\text{CO}_2$ গ্যাসের ঘনত্ব $1.98\,kg\,m^{-3}$ হলে $30^\circ\text{C}$ তাপমাত্রায় একই চাপে উক্ত গ্যাসের $c_{\text{rms}}$ বেগ কত?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > প্রাথমিক তাপমাত্রা, $T_0 = 0^\circ\text{C} = 273\,K$  
> > চাপ, $P = 1.0 \times 10^5\,Pa$  
> > $0^\circ\text{C}$ তাপমাত্রায় ঘনত্ব, $\rho = 1.98\,kg\,m^{-3}$  
> > পরিবর্তিত তাপমাত্রা, $T_{30} = (273 + 30)\,K = 303\,K$
> >
> > *(নোট: এখানে যেহেতু অতিরিক্ত উপাত্ত হিসেবে ঘনত্ব দেওয়া আছে, তাই সরাসরি $\sqrt{\frac{3RT}{M}}$ ব্যবহার না করে ঘনত্বকে কাজে লাগাতে হবে; নতুবা বইয়ের উত্তরের সাথে সূক্ষ্ম পার্থক্য আসতে পারে।)*
> >
> > প্রথমে $0^\circ\text{C}$ তাপমাত্রায় $\text{CO}_2$ গ্যাসের মূল গড় বর্গবেগ ($c_0$) নির্ণয় করি:
> >
> > $$
> > c_0 = \sqrt{\frac{3P}{\rho}}
> > $$
> >
> > $$
> > = \sqrt{\frac{3 \times 1.0 \times 10^5}{1.98}}
> > $$
> >
> > $$
> > = \sqrt{151515.15}
> > $$
> >
> > $$
> > = 389.25\,m\,s^{-1}
> > $$
> >
> > আবার, আমরা জানি $c_{\text{rms}} \propto \sqrt{T}$। সুতরাং,
> >
> > $$
> > \frac{c_0}{c_{30}} = \sqrt{\frac{T_0}{T_{30}}}
> > $$
> >
> > $$
> > \Rightarrow c_{30} = c_0 \times \sqrt{\frac{T_{30}}{T_0}}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > c_{30} = 389.25 \times \sqrt{\frac{273 + 30}{273}}
> > $$
> >
> > $$
> > = 389.25 \times \sqrt{\frac{303}{273}}
> > $$
> >
> > $$
> > = 389.25 \times 1.0535
> > $$
> >
> > অতএব,
> >
> > $$
> > c_{30} = \boxed{\enspace 410.08\,m\,s^{-1} \enspace}
> > $$

---

> [!important] 09: স্থির চাপে কত তাপমাত্রায় কোনো গ্যাসের অণুর মূল গড় বর্গবেগ প্রমাণ চাপ ও তাপমাত্রার মূল গড় বর্গবেগের দ্বিগুণ হবে?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > প্রমাণ তাপমাত্রা, $T_1 = 0^\circ\text{C} = 273\,K$  
> > প্রমাণ তাপমাত্রায় মূল গড় বর্গবেগ, $c_1 = c$  
> > পরিবর্তিত মূল গড় বর্গবেগ, $c_2 = 2c$  
> > পরিবর্তিত তাপমাত্রা, $T_2 = ?$
> >
> > আমরা জানি, $c = \sqrt{\frac{3RT}{M}}$ অর্থাৎ $c \propto \sqrt{T}$। সুতরাং,
> >
> > $$
> > \frac{c_1}{c_2} = \sqrt{\frac{T_1}{T_2}}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > \frac{c}{2c} = \sqrt{\frac{273}{T_2}}
> > $$
> >
> > $$
> > \Rightarrow \frac{1}{2} = \sqrt{\frac{273}{T_2}}
> > $$
> >
> > উভয় পক্ষকে বর্গ করে পাই,
> >
> > $$
> > \frac{1}{4} = \frac{273}{T_2}
> > $$
> >
> > $$
> > \Rightarrow T_2 = 4 \times 273
> > $$
> >
> > অতএব,
> >
> > $$
> > T_2 = \boxed{\enspace 1092\,K \text{ বা } 819^\circ\text{C} \enspace}
> > $$

---

## গড় মুক্ত পথ (Mean Free Path, $\lambda$)

> গ্যাসের অণুগুলোর মধ্যে সংঘটিত দুটি ক্রমিক সংঘর্ষের মধ্যবর্তী সময়ে কোনো অণু মুক্তভাবে যে সরলরৈখিক পথ অতিক্রম করে, তাকে **মুক্ত পথ (Free Path)** বলে। এরূপ সকল মুক্ত পথের গড় মানকে **গড় মুক্ত পথ ($\lambda$)** বলে।

$$\boxed{\enspace \lambda = \frac{d_1 + d_2 + d_3 + \dots + d_N}{N} = \frac{\text{মোট অতিক্রান্ত মুক্ত পথ}}{\text{ধাক্কার সংখ্যা বা অণুর সংখ্যা}} \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Zigzag trajectory of red target molecule
  \draw[->, very thick, red] (1.0, 2.2) -- (2.4, 3.2);
  \node[above left, red] at (1.7, 2.75) {$d_1$};

  \draw[->, very thick, red] (2.6, 3.2) -- (4.0, 1.4);
  \node[right, red] at (3.4, 2.35) {$d_2$};

  \draw[->, very thick, red] (4.2, 1.4) -- (5.8, 3.1);
  \node[above left, red] at (5.0, 2.35) {$d_3$};

  \draw[->, very thick, red] (6.0, 3.1) -- (7.2, 1.8);
  \node[right, red] at (6.7, 2.55) {$d_4$};

  \draw[->, very thick, red] (7.4, 1.8) -- (8.8, 2.6);
  \node[above, red] at (8.1, 2.28) {$d_5$};

  % Target molecule at start
  \fill[red] (0.9, 2.13) circle (0.14);

  % Collided blue molecules
  \fill[blue!35] (2.5, 3.32) circle (0.16);
  \draw[thick, blue] (2.5, 3.32) circle (0.16);

  \fill[blue!35] (4.1, 1.25) circle (0.16);
  \draw[thick, blue] (4.1, 1.25) circle (0.16);

  \fill[blue!35] (5.9, 3.25) circle (0.16);
  \draw[thick, blue] (5.9, 3.25) circle (0.16);

  \fill[blue!35] (7.3, 1.65) circle (0.16);
  \draw[thick, blue] (7.3, 1.65) circle (0.16);

  \node at (4.9, 0.45) {$\mathrm{Free\ paths}\ (d_1, d_2, \dots, d_5)\ \mathrm{between\ successive\ collisions}$};
\end{tikzpicture}
\end{document}
```

> [!note] ধাক্কার সংখ্যা বা অণুর সংখ্যা
> আমরা যে নির্দিষ্ট অণুটির (চিত্রে লাল অণুটি) গতিপথ বিবেচনা করছি, সেটি চলার পথে যতগুলো অন্য অণুর সাথে ধাক্কা খায়, সেই সংখ্যাই হলো **মোট ধাক্কার সংখ্যা**।

---

### ক্লসিয়াসের গড় মুক্ত পথের রাশিমালা প্রতিপাদন

$$\boxed{\enspace \lambda_c = \frac{1}{\pi\sigma^2 n} \enspace}$$

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Imaginary collision cylinder of radius sigma and length l
  \fill[blue!10] (1.6, 1.4) rectangle (7.4, 3.8);
  \draw[very thick, blue] (1.6, 3.8) -- (7.4, 3.8);
  \draw[very thick, blue] (1.6, 1.4) -- (7.4, 1.4);
  \draw[thick, blue] (1.6, 2.6) ellipse (0.35 and 1.2);
  \draw[thick, blue] (7.4, 2.6) ellipse (0.35 and 1.2);

  % Center axis
  \draw[dashed, thick, gray] (1.6, 2.6) -- (7.4, 2.6);

  % Moving red molecule (diameter sigma = 1.2 -> radius = 0.6)
  \fill[red!30] (2.4, 2.6) circle (0.6);
  \draw[very thick, red] (2.4, 2.6) circle (0.6);
  \draw[->, very thick, red] (3.0, 2.6) -- (4.1, 2.6);
  \node[red] at (2.4, 2.6) {$\sigma$};

  % Radius sigma marker
  \draw[<->, thick, teal] (1.0, 2.6) -- (1.0, 3.8);
  \node[left, teal] at (0.95, 3.2) {$\sigma$};

  % Molecule INSIDE cylinder (center inside -> collides)
  \fill[teal!25] (5.3, 3.35) circle (0.6);
  \draw[thick, teal] (5.3, 3.35) circle (0.6);
  \fill[black] (5.3, 3.35) circle (0.06);
  \draw[<-, thick, teal] (5.6, 3.92) -- (6.3, 4.45) node[right, teal] {$\mathrm{Collides\ (center\ inside)}$};

  % Molecule OUTSIDE cylinder (center outside -> misses)
  \fill[orange!25] (5.0, 0.72) circle (0.6);
  \draw[thick, orange] (5.0, 0.72) circle (0.6);
  \fill[black] (5.0, 0.72) circle (0.06);
  \draw[<-, thick, orange] (5.55, 0.55) -- (6.3, 0.45) node[right, orange] {$\mathrm{No\ collision\ (center\ outside)}$};

  % Length l marker
  \draw[<->, thick] (1.6, 4.25) -- (4.4, 4.25);
  \node[above] at (3.0, 4.3) {$l$};
\end{tikzpicture}
\end{document}
```

> [!tip]- Proof (ক্লসিয়াসের গড় মুক্ত পথের রাশিমালা)
> ধরি,  
> প্রতিটি অণুর ব্যাস $= \sigma$  
> একক আয়তনে অণুর সংখ্যা $= n$
>
> একটি বদ্ধ সিস্টেমে $\sigma$ ব্যাসার্ধ ও $l$ দৈর্ঘ্যের একটি কাল্পনিক ক্ষুদ্র সিলিন্ডার কল্পনা করি, যার অক্ষ বরাবর একটি লাল অণু (ব্যাস $\sigma$, ব্যাসার্ধ $\frac{\sigma}{2}$) গতিশীল এবং বাকি সকল অণু স্থির আছে বলে ধরা হলো।
>
> জ্যামিতিকভাবে দেখা যায়, যে সকল অণুর কেন্দ্র এই সিলিন্ডারের মধ্যে (অর্থাৎ লাল অণুটির কেন্দ্র থেকে $\sigma$ দূরত্বের মধ্যে) থাকবে, কেবল তাদের সাথেই লাল অণুটির ধাক্কা লাগবে। যাদের কেন্দ্র সিলিন্ডারের বাইরে থাকবে, তাদের সাথে ধাক্কা লাগবে না।
>
> - যেহেতু লাল অণুটি সিলিন্ডারের এক প্রান্ত থেকে ধাক্কা খেতে খেতে অন্য প্রান্তে যায়, তাই মোট অতিক্রান্ত মুক্ত পথ $= l$।
> - সিলিন্ডারটির আয়তন,
>
> $$
> V = \pi\sigma^2 l
> $$
>
> - সিলিন্ডারের ভেতরে অবস্থিত মোট অণুর সংখ্যা (= মোট ধাক্কার সংখ্যা),
>
> $$
> N = \text{আয়তন} \times \text{একক আয়তনে অণুর সংখ্যা} = \pi\sigma^2 l n
> $$
>
> অতএব, ক্লসিয়াসের মতে গড় মুক্ত পথ,
>
> $$
> \lambda_c = \frac{\text{মোট মুক্ত পথ}}{\text{ধাক্কার সংখ্যা বা অণুর সংখ্যা}}
> $$
>
> $$
> = \frac{l}{\pi\sigma^2 l n}
> $$
>
> $$
> \Rightarrow \boxed{\enspace \lambda_c = \frac{1}{\pi\sigma^2 n} \enspace}
> $$

---

### তিন বিজ্ঞানীর গড় মুক্ত পথের রাশিমালার তুলনা

| বিজ্ঞানীর নাম | গড় মুক্ত পথের সূত্র | সংখ্যাগত সহগ |
| :--- | :--- | :--- |
| **ক্লসিয়াস (Clausius)** | $$\lambda_c = \frac{1}{\pi\sigma^2 n}$$ | $$1.000$$ |
| **বোল্টজম্যান (Boltzmann)** | $$\lambda_b = \frac{3}{4\pi\sigma^2 n}$$ | $$0.750$$ |
| **ম্যাক্সওয়েল (Maxwell)** | $$\lambda_m = \frac{1}{\sqrt{2}\pi\sigma^2 n}$$ | $$0.707$$ |

**তুলনামূলক ক্রম:**

$$\boxed{\enspace \lambda_c > \lambda_b > \lambda_m \enspace}$$

> [!warning] পরীক্ষার জন্য নিয়ম
> গাণিতিক সমস্যায় যদি কোনো নির্দিষ্ট বিজ্ঞানীর নাম বা নীতি উল্লেখ না থাকে, তবে সর্বদা **ম্যাক্সওয়েলের সূত্র** ($\lambda = \frac{1}{\sqrt{2}\pi\sigma^2 n}$) ব্যবহার করতে হবে।

---

### প্রতি একক সময়ে ধাক্কার সংখ্যা ($N$)

$$\boxed{\enspace N = \frac{\bar{c}}{\lambda} \enspace} \qquad \text{অথবা (বোর্ড বই অনুসারে)} \qquad \boxed{\enspace N = \frac{c_{\text{rms}}}{\lambda} \enspace}$$

> [!tip]- Proof (একক সময়ে ধাক্কার সংখ্যা)
> আমরা জানি,
>
> $$
> \lambda = \frac{\text{মোট মুক্ত পথ}}{\text{ধাক্কার সংখ্যা}}
> $$
>
> $$
> \Rightarrow \text{ধাক্কার সংখ্যা} = \frac{\text{মোট মুক্ত পথ}}{\lambda}
> $$
>
> উভয় পক্ষকে সময় ($t$) দ্বারা ভাগ করে পাই,
>
> $$
> \frac{\text{ধাক্কার সংখ্যা}}{\text{সময়}} = \frac{\text{মোট মুক্ত পথ}}{\text{সময়}} \times \frac{1}{\lambda}
> $$
>
> এখানে $\frac{\text{মোট মুক্ত পথ}}{\text{সময়}} = \bar{c}$ (গড়বেগ)। সুতরাং প্রতি একক সময়ে ধাক্কার সংখ্যা,
>
> $$
> \boxed{\enspace N = \frac{\bar{c}}{\lambda} \enspace}
> $$

> [!warning] বোর্ড বই ও পরীক্ষার সতর্কতা
> প্রকৃত তাত্ত্বিক হিসাব (Real calculation) অনুযায়ী একক সময়ে ধাক্কার সংখ্যা নির্ণয়ে **গড়বেগ ($\bar{c}$)** ব্যবহৃত হওয়ার কথা। তবে HSC বোর্ড বইয়ে গড়বেগ নিয়ে বিস্তারিত আলোচনা না থাকায় সেখানে $c_{\text{rms}}$ ব্যবহার করা হয়েছে। তাই **পরীক্ষার অঙ্কে $N = \frac{c_{\text{rms}}}{\lambda}$** ব্যবহার করতে হবে।

---

### গড় মুক্ত পথের সাথে ঘনত্ব, চাপ ও তাপমাত্রার সম্পর্ক

> [!note] মূল কনসেপ্ট (Common Sense)
> গড় মুক্ত পথের ক্ষেত্রে **সকল পরিস্থিতিতেই মূলত ঘনত্ব ($\rho$)** নিয়ামক হিসেবে কাজ করে। ঘনত্ব বাড়লে অণুগুলো কাছাকাছি চলে আসে ও দ্রুত ধাক্কা লাগে (তাই $\lambda$ কমে), আর ঘনত্ব কমলে অণুগুলো দূরে সরে যায় (তাই $\lambda$ বাড়ে)।

1. **ঘনত্বের সাথে সম্পর্ক ($\lambda \propto \frac{1}{\rho}$):** ঘনত্ব বাড়লে একক আয়তনে অণুর সংখ্যা ($n$) বাড়ে, ফলে $\lambda$ কমে।
2. **চাপের সাথে সম্পর্ক ($\lambda \propto \frac{1}{P}$):** স্থির তাপমাত্রায় চাপ বাড়লে আয়তন কমে ও ঘনত্ব বাড়ে, তাই $\lambda$ কমে।
3. **তাপমাত্রার সাথে সম্পর্ক ($\lambda \propto T$):** স্থির চাপে তাপমাত্রা বাড়লে আয়তন বাড়ে, ফলে ঘনত্ব কমে, তাই $\lambda$ বাড়ে।

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Left Panel: lambda vs rho
  \draw[->, thick] (0.6, 0.9) -- (4.2, 0.9) node[right] {$\rho$};
  \draw[->, thick] (0.6, 0.9) -- (0.6, 4.1) node[above] {$\lambda$};
  \node[below left] at (0.6, 0.85) {$0$};

  \draw[very thick, blue] plot[domain=1.05:3.9, samples=100] (\x, {0.9 + 1.2/(\x - 0.6)});
  \node at (2.4, 0.05) {$\lambda \propto \frac{1}{\rho}$};

  % Right Panel: lambda vs P
  \draw[->, thick] (5.9, 0.9) -- (9.5, 0.9) node[right] {$P$};
  \draw[->, thick] (5.9, 0.9) -- (5.9, 4.1) node[above] {$\lambda$};
  \node[below left] at (5.9, 0.85) {$0$};

  \draw[very thick, red] plot[domain=6.35:9.2, samples=100] (\x, {0.9 + 1.2/(\x - 5.9)});
  \draw[dashed, gray] (6.9, 0.9) -- (6.9, 2.1);
  \node[below] at (6.9, 0.85) {$P_1$};
  \draw[dashed, gray] (8.2, 0.9) -- (8.2, 1.42);
  \node[below] at (8.2, 0.85) {$P_2$};

  \node at (7.7, 0.05) {$\lambda \propto \frac{1}{P}\ (P_1 < P_2)$};
\end{tikzpicture}
\end{document}
```

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % lambda vs T
  \draw[->, thick] (1.6, 0.9) -- (6.6, 0.9) node[right] {$T\,(\mathrm{K})$};
  \draw[->, thick] (1.6, 0.9) -- (1.6, 4.3) node[above] {$\lambda$};
  \node[below left] at (1.6, 0.85) {$0$};

  \draw[very thick, teal] (1.6, 0.9) -- (5.8, 3.9);
  \draw[dashed, gray] (3.0, 0.9) -- (3.0, 1.9);
  \node[below] at (3.0, 0.85) {$T_1$};
  \draw[dashed, gray] (4.8, 0.9) -- (4.8, 3.19);
  \node[below] at (4.8, 0.85) {$T_2$};

  \node at (4.1, 0.05) {$\lambda \propto T\ (T_1 < T_2)$};
\end{tikzpicture}
\end{document}
```

---

## গড় মুক্ত পথ সংক্রান্ত গাণিতিক সমস্যাবলি

> [!important] 10: কোনো গ্যাসের অণুর ব্যাসার্ধ $3.6 \times 10^{-8}\,cm$ এবং প্রতি ঘন সেন্টিমিটারে অণুর সংখ্যা $2.79 \times 10^{19}$ হলে অণুর গড় মুক্ত পথ কত?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > অণুর ব্যাসার্ধ, $r = 3.6 \times 10^{-8}\,cm$  
> > অণুর ব্যাস, $\sigma = 2r = 2 \times 3.6 \times 10^{-8}\,cm = 7.2 \times 10^{-8}\,cm$  
> > প্রতি ঘন সেন্টিমিটারে অণুর সংখ্যা, $n = 2.79 \times 10^{19}\,cm^{-3}$
> >
> > *(নোট: সূত্রে অণুর ব্যাস $\sigma$ লাগে, তাই প্রদত্ত ব্যাসার্ধকে $2$ দ্বারা গুণ করতে হবে। যেহেতু কোনো বিজ্ঞানীর নাম উল্লেখ নেই, তাই ম্যাক্সওয়েলের সূত্র ব্যবহার করা হলো।)*
> >
> > আমরা জানি,
> >
> > $$
> > \lambda = \frac{1}{\sqrt{2}\pi\sigma^2 n}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > \lambda = \frac{1}{\sqrt{2} \times 3.1416 \times \left(2 \times 3.6 \times 10^{-8}\right)^2 \times 2.79 \times 10^{19}}
> > $$
> >
> > $$
> > = \frac{1}{4.4429 \times 5.184 \times 10^{-15} \times 2.79 \times 10^{19}}
> > $$
> >
> > $$
> > = \frac{1}{6.426 \times 10^5}
> > $$
> >
> > $$
> > = 1.556 \times 10^{-6}\,cm
> > $$
> >
> > অতএব,
> >
> > $$
> > \lambda = \boxed{\enspace 1.556 \times 10^{-8}\,m \enspace}
> > $$

---

> [!important] 11: একটি পাত্রে $28^\circ\text{C}$ তাপমাত্রায় ও $3\,\text{atm}$ চাপে $16\,g$ অক্সিজেন ($\text{O}_2$) গ্যাস আছে। অণুগুলোর ব্যাসার্ধ $1.5 \times 10^{-10}\,m$।  
> (i) ম্যাক্সওয়েলের হিসাবে গড় মুক্ত পথ নির্ণয় কর।  
> (ii) ক্লসিয়াস ও বোল্টজম্যান প্রদত্ত নীতি অনুযায়ী প্রতি একক সময়ে সংঘটিত ধাক্কার সংখ্যার তারতম্য বের কর।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Gas cylinder
>   \fill[blue!12] (2.4, 0.8) rectangle (6.2, 3.4);
>   \draw[very thick, blue] (2.4, 0.8) rectangle (6.2, 3.4);
>   \node at (4.3, 2.75) {$16\,\mathrm{g\ O_2}$};
>   \node at (4.3, 2.15) {$T = 28^\circ\mathrm{C}$};
>   \node at (4.3, 1.55) {$P = 3\,\mathrm{atm}$};
>   \node at (4.3, 0.25) {$r = 1.5 \times 10^{-10}\,\mathrm{m}$};
> \end{tikzpicture}
> \end{document}
> ```
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > চাপ, $P = 3\,\text{atm} = 3 \times 101325\,Pa$  
> > তাপমাত্রা, $T = (273 + 28)\,K = 301\,K$  
> > অণুর ব্যাসার্ধ, $r = 1.5 \times 10^{-10}\,m$  
> > অণুর ব্যাস, $\sigma = 2r = 2 \times 1.5 \times 10^{-10}\,m = 3 \times 10^{-10}\,m$  
> > মোলার গ্যাস ধ্রুবক, $R = 8.316\,J\,mol^{-1}\,K^{-1}$
> >
> > ---
> >
> > $\Rightarrow$ **(i) ম্যাক্সওয়েলের হিসাবে গড় মুক্ত পথ ($\lambda$):**
> >
> > প্রথমে একক আয়তনে ($V = 1\,m^3$) গ্যাসের মোলসংখ্যা $n'$ এবং অণুর সংখ্যা $n$ নির্ণয় করি।
> >
> > আদর্শ গ্যাস সমীকরণ হতে পাই,
> >
> > $$
> > PV = n'RT
> > $$
> >
> > $$
> > \Rightarrow n' = \frac{PV}{RT}
> > $$
> >
> > মান বসিয়ে পাই ($V = 1\,m^3$),
> >
> > $$
> > n' = \frac{3 \times 101325 \times 1}{8.316 \times (273 + 28)}
> > $$
> >
> > $$
> > = \frac{303975}{2503.116}
> > $$
> >
> > $$
> > = 121.4386\,mol
> > $$
> >
> > *(সতর্কতা নোট: যদি $\text{atm}$ ও লিটার এককে বের করতে হয়, তবে একক আয়তন হিসেবে $V = 1\,L$ ধরা যাবে না। কারণ $\text{SI}$ এককে একক আয়তন বলতে $1\,m^3$ বোঝায়। তাই $L\text{-atm}$ এককে করতে হলে $V = 1\,m^3 = 1000\,dm^3 = 1000\,L$ বসাতে হবে:*
> > *$$n' = \frac{3 \times 1000}{0.08206 \times 301} \approx 121.45\,mol$$)*
> >
> > সুতরাং, একক আয়তনে অণুর সংখ্যা,
> >
> > $$
> > n = n' \times N_A
> > $$
> >
> > $$
> > = 121.4386 \times 6.023 \times 10^{23}
> > $$
> >
> > $$
> > = 7.314 \times 10^{25}\,m^{-3} \approx 7.31 \times 10^{25}\,m^{-3}
> > $$
> >
> > অতএব, ম্যাক্সওয়েলের সূত্রানুসারে গড় মুক্ত পথ,
> >
> > $$
> > \lambda = \frac{1}{\sqrt{2}\pi\sigma^2 n}
> > $$
> >
> > $$
> > = \frac{1}{\sqrt{2} \times \pi \times \left(2 \times 1.5 \times 10^{-10}\right)^2 \times 7.31 \times 10^{25}}
> > $$
> >
> > $$
> > = \boxed{\enspace 3.42 \times 10^{-8}\,m \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ii) ক্লসিয়াস ও বোল্টজম্যানের নীতি অনুসারে একক সময়ে ধাক্কার তারতম্য:**
> >
> > প্রথমে $\text{O}_2$ গ্যাসের অণুগুলোর মূল গড় বর্গবেগ ($c_{\text{rms}}$) নির্ণয় করি।
> >
> > *(নোট: প্রশ্নে $16\,g\,\text{O}_2$ দেওয়া থাকলেও $c_{\text{rms}} = \sqrt{\frac{3RT}{M}}$ সূত্রে সর্বদা **এক মোল গ্যাসের ভর (আণবিক ভর)** কেজিতে বসাতে হবে। $\text{O}_2$-এর আণবিক ভর $M = 32\,g\,mol^{-1} = 32 \times 10^{-3}\,kg\,mol^{-1}$।)*
> >
> > $$
> > c_{\text{rms}} = \sqrt{\frac{3RT}{M}}
> > $$
> >
> > $$
> > = \sqrt{\frac{3 \times 8.316 \times (273 + 28)}{32 \times 10^{-3}}}
> > $$
> >
> > $$
> > = \sqrt{\frac{7509.35}{0.032}}
> > $$
> >
> > $$
> > = 484.42\,m\,s^{-1}
> > $$
> >
> > আমরা জানি, প্রতি একক সময়ে ধাক্কার সংখ্যা $N = \frac{c_{\text{rms}}}{\lambda}$।
> >
> > ক্লসিয়াসের মতে, $\lambda_c = \frac{1}{\pi\sigma^2 n}$ এবং বোল্টজম্যানের মতে, $\lambda_b = \frac{3}{4\pi\sigma^2 n}$।
> >
> > যেহেতু $\lambda_b < \lambda_c$, তাই $N_b > N_c$। ($N_c - N_b$ করলে ঋণাত্মক মান আসবে; তাই ধনাত্মক তারতম্যের জন্য $N_b - N_c$ নির্ণয় করি।)
> >
> > সুতরাং, প্রতি একক সময়ে ধাক্কার সংখ্যার তারতম্য,
> >
> > $$
> > \Delta N = N_b - N_c
> > $$
> >
> > $$
> > = \frac{c_{\text{rms}}}{\lambda_b} - \frac{c_{\text{rms}}}{\lambda_c}
> > $$
> >
> > $$
> > = \frac{c_{\text{rms}}}{\frac{3}{4\pi\sigma^2 n}} - \frac{c_{\text{rms}}}{\frac{1}{\pi\sigma^2 n}}
> > $$
> >
> > $$
> > = c_{\text{rms}} \times \pi\sigma^2 n \left(\frac{4}{3} - 1\right)
> > $$
> >
> > $$
> > = c_{\text{rms}} \times \pi\sigma^2 n \times \frac{1}{3}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > \Delta N = 484.42 \times \pi \times \left(2 \times 1.5 \times 10^{-10}\right)^2 \times 7.31 \times 10^{25} \times \frac{1}{3}
> > $$
> >
> > $$
> > = \boxed{\enspace 3.34 \times 10^9\text{ টি}\,s^{-1} \enspace}
> > $$
---

## স্বাধীনতার মাত্রা (Degree of Freedom, $f$)

> কোনো গতিশীল সিস্টেমের অবস্থা (State) বা অবস্থান (Position) নির্দিষ্টভাবে প্রকাশ করার জন্য যত সংখ্যক স্বাধীন চলরাশির প্রয়োজন হয়, তাকে ঐ গতীয় সিস্টেমের **স্বাধীনতার মাত্রা ($f$)** বলে।

কোনো গ্যাসীয় অণুর স্বাধীনতার মাত্রা মূলত তিন ধরনের গতির কারণে সৃষ্টি হতে পারে:
1. **রৈখিক গতির জন্য (Translational)**
2. **আবর্তন বা ঘূর্ণনের জন্য (Rotational)**
3. **স্পন্দন বা কম্পনের জন্য (Vibrational)**

### কণার গতির মাত্রা অনুযায়ী রৈখিক স্বাধীনতার মাত্রা

- কোনো বস্তু বা কণার গতি **সরলরৈখিক (1D)** হলে: $f = 1$
- কোনো বস্তুর গতি **একটি তলে (2D)** সীমাবদ্ধ হলে: $f = 2$
- কোনো বস্তু **শূন্যে বা ত্রিমাত্রিক স্থানে (3D)** গতিশীল হলে: $f = 3$

> [!note] অক্ষ অনুযায়ী রৈখিক স্বাধীনতার মাত্রা
> $X, Y, Z$—এই তিনটি অক্ষের মধ্যে কণাটি যতটি অক্ষ বরাবর গতিশীল থাকতে পারে, তার রৈখিক স্বাধীনতার মাত্রা ঠিক ততটি হয়।

---

### বিভিন্ন ধরনের গ্যাস অণুর স্বাধীনতার মাত্রা

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Left Panel: Diatomic molecule (f = 5)
  \draw[->, thick, gray] (0.5, 2.3) -- (4.3, 2.3) node[right] {$X$};
  \draw[->, thick, gray] (2.4, 0.9) -- (2.4, 4.1) node[above] {$Y$};
  \draw[->, thick, gray] (2.4, 2.3) -- (1.1, 1.1) node[below left] {$Z$};

  % Bond along X-axis
  \draw[very thick, black] (1.6, 2.3) -- (3.2, 2.3);
  \fill[red!70] (1.6, 2.3) circle (0.24);
  \draw[thick, red] (1.6, 2.3) circle (0.24);
  \fill[red!70] (3.2, 2.3) circle (0.24);
  \draw[thick, red] (3.2, 2.3) circle (0.24);

  % Rotation curved arrows around Y and Z
  \draw[->, thick, blue] (2.15, 3.55) arc (200:340:0.28 and 0.12);
  \draw[->, thick, teal] (1.45, 1.65) arc (120:290:0.18 and 0.25);

  \node at (2.4, 0.25) {$\mathrm{Diatomic:}\ f = 3 + 2 = 5$};

  % Right Panel: Polyatomic non-linear molecule (f = 6)
  \draw[->, thick, gray] (5.9, 2.3) -- (9.6, 2.3) node[right] {$X$};
  \draw[->, thick, gray] (7.7, 0.9) -- (7.7, 4.1) node[above] {$Y$};
  \draw[->, thick, gray] (7.7, 2.3) -- (6.4, 1.1) node[below left] {$Z$};

  % Triangle of 3 atoms P, Q, R
  \draw[very thick, black] (7.7, 3.15) -- (7.05, 1.85) -- (8.45, 1.95) -- cycle;
  \fill[teal!70] (7.7, 3.15) circle (0.22);
  \draw[thick, teal] (7.7, 3.15) circle (0.22);
  \node[above right, teal] at (7.88, 3.15) {$P$};

  \fill[teal!70] (7.05, 1.85) circle (0.22);
  \draw[thick, teal] (7.05, 1.85) circle (0.22);
  \node[left, teal] at (6.80, 1.85) {$Q$};

  \fill[teal!70] (8.45, 1.95) circle (0.22);
  \draw[thick, teal] (8.45, 1.95) circle (0.22);
  \node[right, teal] at (8.68, 1.95) {$R$};

  % Rotation arrows around all 3 axes
  \draw[->, thick, blue] (7.45, 3.75) arc (200:340:0.26 and 0.11);
  \draw[->, thick, orange] (9.15, 2.55) arc (100:260:0.12 and 0.26);

  \node at (7.75, 0.25) {$\mathrm{Polyatomic:}\ f = 3 + 3 = 6$};
\end{tikzpicture}
\end{document}
```

#### ১. এক-পারমাণবিক গ্যাস (Monatomic Gas)
এক-পারমাণবিক গ্যাসের অণু কেবল তিনটি অক্ষ ($X, Y, Z$) বরাবর রৈখিক গতিতে চলতে পারে। সুতরাং,
$$\boxed{\enspace f = 3 \enspace}$$

#### ২. দ্বি-পারমাণবিক গ্যাস (Diatomic Gas)
দ্বি-পারমাণবিক গ্যাসের অণু তিনটি অক্ষ বরাবরই রৈখিক গতিশীল থাকে ($3$টি) এবং দুটি অক্ষের সাপেক্ষে ঘুরতে পারে ($2$টি)। সুতরাং,
$$\boxed{\enspace f = 3 + 2 = 5 \enspace}$$

> [!note] দ্বি-পারমাণবিক গ্যাসের ঘূর্ণন স্বাধীনতার মাত্রা ৩-এর পরিবর্তে ২ হয় কেন?
> দ্বি-পারমাণবিক অণুটি এর নিজস্ব **বন্ধন অক্ষ (Bond axis)** বরাবর ঘুরলে এর অবস্থানের কোনো পরিবর্তন হয় না (জড়তার ভ্রামক অতি নগণ্য)। তাই কেবল বাকি দুই অক্ষের সাপেক্ষে এর ঘূর্ণন হিসাব করা হয়, কারণ তখনই অবস্থানের পরিবর্তন ঘটে। অণুটি যেভাবেই ঘুরুক না কেন, এর ঘূর্ণনকে উক্ত দুটি অক্ষের সাপেক্ষেই প্রকাশ করা যায়।

#### ৩. বহু-পারমাণবিক গ্যাস (Non-linear Polyatomic Gas)
বহু-পারমাণবিক গ্যাসের অণু তিনটি অক্ষ বরাবর রৈখিক গতিশীল থাকে ($3$টি) এবং এদের ঘূর্ণনও তিনটি অক্ষের সাপেক্ষেই হয় ($3$টি)—অর্থাৎ একটি বহু-পারমাণবিক অণু যেকোনো অক্ষের সাপেক্ষে ঘুরলেই এর অবস্থানের পরিবর্তন হয়। সুতরাং,
$$\boxed{\enspace f = 3 + 3 = 6 \enspace}$$

### গ্যাসের স্বাধীনতার মাত্রার সারসংক্ষেপ

| গ্যাসের ধরন | রৈখিক মাত্রা | ঘূর্ণন মাত্রা | মোট স্বাধীনতার মাত্রা ($f$) |
| :--- | :--- | :--- | :--- |
| এক-পারমাণবিক (যেমন: $\text{He}, \text{Ne}, \text{Ar}$) | $$3$$ | $$0$$ | $$f = 3$$ |
| দ্বি-পারমাণবিক (যেমন: $\text{H}_2, \text{O}_2, \text{N}_2$) | $$3$$ | $$2$$ | $$f = 5$$ |
| বহু-পারমাণবিক (অরৈখিক, যেমন: $\text{H}_2\text{O}, \text{NH}_3$) | $$3$$ | $$3$$ | $$f = 6$$ |

> [!warning] সাধারণ সূত্র ও সীমাবদ্ধতা
> স্বাধীনতার মাত্রা নির্ণয়ের সাধারণ সূত্র:
> $$\boxed{\enspace f = 3x - y \enspace}$$
> যেখানে,  
> $x \rightarrow$ একটি অণুতে পরমাণুর সংখ্যা  
> $y \rightarrow$ পরমাণুগুলোর মধ্যকার স্বাধীন বন্ধন বা সম্পর্কের সংখ্যা
>
> **সতর্কতা:** এই সূত্রটি সবক্ষেত্রে (বিশেষত ৩-এর অধিক পরমাণুবিশিষ্ট জটিল অণু বা উচ্চ তাপমাত্রায় কম্পনশীল অণুর ক্ষেত্রে) সরাসরি কাজ করে না।

---

## শক্তির সমবিভাজন নীতি (Law of Equipartition of Energy)

> তাপীয় সাম্যাবস্থায় আছে এমন কোনো তাপগতীয় সিস্টেমের মোট শক্তি এর বিভিন্ন স্বাধীনতার মাত্রার ভেতর সমানভাবে বণ্টিত হয় এবং প্রতি স্বাধীনতার মাত্রাপিছু শক্তির পরিমাণ হয় $\frac{1}{2}kT$।

$$\boxed{\enspace \text{প্রতিটি অণুর মোট গড় গতিশক্তি, } E_k = \frac{f}{2}kT \enspace}$$

$$\boxed{\enspace 1 \text{ মোল গ্যাসের মোট গতিশক্তি, } E_k = \frac{f}{2}RT \enspace}$$

> [!tip]- Proof (এক-পারমাণবিক ও বহু-পারমাণবিক গ্যাসে শক্তির সমবিভাজন)
> কোনো গ্যাসীয় অণুর বেগ সাধারণত মূল গড় বর্গবেগ ($c_{\text{rms}}$) হিসেবে হিসাব করা হয়। যেহেতু এটি এক ধরনের গড় বেগ, তাই ত্রিমাত্রিক (3D) স্থানাঙ্ক ব্যবস্থার তিনটি অক্ষ বরাবর এর উপাংশগুলো সমান ধরা যায়।
>
> অর্থাৎ,
>
> $$
> c_{\text{rms}}^2 = u^2 + v^2 + w^2
> $$
>
> যেখানে,
>
> $$
> u^2 = v^2 = w^2 = \frac{1}{3}c_{\text{rms}}^2
> $$
>
> প্রতিটি অক্ষ বরাবর একটি অণুর গড় রৈখিক গতিশক্তি,
>
> $$
> \frac{1}{2}mu^2 = \frac{1}{2}mv^2 = \frac{1}{2}mw^2 = \frac{1}{3} \times \frac{1}{2}mc_{\text{rms}}^2
> $$
>
> যেহেতু একটি অণুর মোট রৈখিক গতিশক্তি $E_k = \frac{1}{2}mc_{\text{rms}}^2 = \frac{3}{2}kT$, তাই
>
> $$
> \frac{1}{2}mu^2 = \frac{1}{2}mv^2 = \frac{1}{2}mw^2 = \frac{1}{3} \times \frac{3}{2}kT
> $$
>
> $$
> \Rightarrow \frac{1}{2}mu^2 = \frac{1}{2}mv^2 = \frac{1}{2}mw^2 = \frac{1}{2}kT
> $$
>
> ---
>
> $\Rightarrow$ **বহু-পারমাণবিক গ্যাসের ক্ষেত্রে ($f = 6$):**
>
> সকল স্বাধীনতার মাত্রা বরাবর একটি অণুর মোট গতিশক্তি (রৈখিক গতিশক্তি + ঘূর্ণন গতিশক্তি),
>
> $$
> E_k = \underbrace{\frac{1}{2}mu^2 + \frac{1}{2}mv^2 + \frac{1}{2}mw^2}_{\text{রৈখিক গতিশক্তি}} + \underbrace{\frac{1}{2}I_x\omega_x^2 + \frac{1}{2}I_y\omega_y^2 + \frac{1}{2}I_z\omega_z^2}_{\text{ঘূর্ণন গতিশক্তি}} = \frac{6}{2}kT = 3kT
> $$
>
> তাপীয় সাম্যাবস্থায় জড়তার ভ্রামক ($I$) ও কৌণিক বেগ ($\omega$)-এর গড় মান বসালে দেখা যায়,
>
> $$
> \frac{1}{2}mu^2 = \frac{1}{2}I_x\omega_x^2, \qquad \frac{1}{2}mv^2 = \frac{1}{2}I_y\omega_y^2, \qquad \frac{1}{2}mw^2 = \frac{1}{2}I_z\omega_z^2
> $$
>
> আবার যেহেতু $\frac{1}{2}mu^2 = \frac{1}{2}mv^2 = \frac{1}{2}mw^2$, তাই
>
> $$
> \frac{1}{2}mu^2 = \frac{1}{2}mv^2 = \frac{1}{2}mw^2 = \frac{1}{2}I_x\omega_x^2 = \frac{1}{2}I_y\omega_y^2 = \frac{1}{2}I_z\omega_z^2 = \frac{1}{2}kT
> $$
>
> অর্থাৎ, মোট শক্তি $3kT$ মোট $6$টি স্বাধীনতার মাত্রায় সমানভাবে বণ্টিত হয় এবং প্রতি স্বাধীনতার মাত্রায় $\frac{1}{2}kT$ পরিমাণ শক্তি থাকে। সুতরাং $f$-সংখ্যক স্বাধীনতার মাত্রার জন্য মোট গতিশক্তি:
>
> $$
> \boxed{\enspace E_k = \frac{f}{2}kT \enspace}
> $$

> [!warning] HSC বোর্ড পরীক্ষার জন্য বিশেষ সতর্কতা
> তাত্ত্বিকভাবে যেকোনো গ্যাসের মোট গতিশক্তি $E_k = \frac{f}{2}kT$ (বা ১ মোলের জন্য $E_k = \frac{f}{2}RT$) হওয়ার কথা। তবে HSC বোর্ড পরীক্ষার সাধারণ গাণিতিক সমস্যায় (যদি বিশেষভাবে স্বাধীনতার মাত্রা বা অ্যাডমিশন লেভেলের গ্যাস মিশ্রণ উল্লেখ না থাকে) গ্যাস এক-পারমাণবিক বা বহু-পারমাণবিক যাই হোক না কেন, প্রচলিত নিয়মে রৈখিক গতিশক্তির সূত্রই অর্থাৎ **$E_k = \frac{3}{2}kT$** এবং **$E_k = \frac{3}{2}RT$** ব্যবহার করা হয়।

---

## সম্পৃক্ত বাষ্প ও অসম্পৃক্ত বাষ্প

### সম্পৃক্ত বাষ্প ও সম্পৃক্ত বাষ্পচাপ

> কোনো নির্দিষ্ট তাপমাত্রায় কোনো আবদ্ধ স্থানের বায়ুতে সর্বোচ্চ যে পরিমাণ বাষ্প থাকতে পারে, যদি ঐ পরিমাণ বাষ্পই উপস্থিত থাকে, তবে ঐ বাষ্পকে **সম্পৃক্ত বাষ্প (Saturated Vapor)** বলে এবং এর দ্বারা সৃষ্ট চাপকে **সম্পৃক্ত বাষ্পচাপ (Saturated Vapor Pressure)** বলে।

### অসম্পৃক্ত বাষ্প ও অসম্পৃক্ত বাষ্পচাপ

> কোনো নির্দিষ্ট তাপমাত্রায় কোনো স্থানের বায়ুতে সর্বোচ্চ ধারণক্ষমতার চেয়ে কম পরিমাণ বাষ্প উপস্থিত থাকলে তাকে **অসম্পৃক্ত বাষ্প (Unsaturated Vapor)** বলে এবং এর দ্বারা সৃষ্ট চাপকে **অসম্পৃক্ত বাষ্পচাপ** বলে।

#### সম্পৃক্ত অবস্থায় গতীয় সাম্যাবস্থা

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Closed container
  \fill[blue!15] (1.8, 0.8) rectangle (6.6, 2.0);
  \draw[very thick, blue] (1.8, 0.8) rectangle (6.6, 4.1);
  \draw[very thick, blue] (1.8, 2.0) -- (6.6, 2.0);

  % Lid
  \fill[gray!30] (1.6, 4.1) rectangle (6.8, 4.35);
  \draw[thick] (1.6, 4.1) rectangle (6.8, 4.35);

  % Label water & vapor
  \node[blue] at (4.2, 1.35) {$\mathrm{Liquid\ Water}$};
  \node[teal] at (4.2, 3.65) {$\mathrm{Saturated\ Vapor}$};

  % Evaporation arrows (Up)
  \draw[->, very thick, red] (2.9, 2.15) -- (2.9, 3.15);
  \draw[->, very thick, red] (3.5, 2.15) -- (3.5, 3.15);
  \node[left, red] at (2.8, 2.65) {$\mathrm{Evaporation}$};

  % Condensation arrows (Down)
  \draw[->, very thick, blue] (4.9, 3.15) -- (4.9, 2.15);
  \draw[->, very thick, blue] (5.5, 3.15) -- (5.5, 2.15);
  \node[right, blue] at (5.6, 2.65) {$\mathrm{Condensation}$};

  \node at (4.2, 0.25) {$\mathrm{Rate\ of\ evaporation} = \mathrm{Rate\ of\ condensation}$};
\end{tikzpicture}
\end{document}
```

> [!note] সম্পৃক্ত অবস্থায় সাম্যাবস্থা ও অতিপৃক্ত বাষ্প
> - সম্পৃক্ত অবস্থায় তরল (পানি) ও বায়ুর মধ্যে এক ধরনের **গতীয় সাম্যাবস্থা (Dynamic Equilibrium)** বিরাজ করে। অর্থাৎ, পানি যে হারে বাষ্পে পরিণত (বাষ্পীভবন) হতে থাকে, ঠিক একই হারে কিছু বাষ্প পুনরায় ঘনীভূত হয়ে পানিতে পরিণত হতে থাকে—কারণ সম্পৃক্ত অবস্থা মানে বায়ু তার সর্বোচ্চ ধারণক্ষমতায় পৌঁছে গেছে।
> - **অতিপৃক্ত অবস্থা:** এখানে আলাদাভাবে অতিপৃক্ত (Supersaturated) অবস্থার উল্লেখ করা হয় না। কারণ, তরল দ্রবণের ক্ষেত্রে নিচে জমে যাওয়া অধঃক্ষেপ অথবা বায়ুর ক্ষেত্রে ঘনীভূত হয়ে নিচে পড়া পানি (শিশির) বাদ দিলে উপরের বাকি বায়ু ঠিক **সম্পৃক্ত অবস্থাতেই** থাকে।

---

### সম্পৃক্ত বাষ্পচাপ ও অসম্পৃক্ত বাষ্পচাপের মধ্যে পার্থক্য

| বৈশিষ্ট্য | সম্পৃক্ত বাষ্পচাপ | অসম্পৃক্ত বাষ্পচাপ |
| :--- | :--- | :--- |
| অবস্থান / স্থান | কেবল আবদ্ধ স্থানে তৈরি হয়। | খোলা ও আবদ্ধ উভয় স্থানেই তৈরি হয়। |
| তরলের সাথে সাম্যাবস্থা | সম্পৃক্ত বাষ্প নিজ তরলের সাথে সাম্যাবস্থা তৈরি করে। | তরলের সাথে কোনো সাম্যাবস্থা তৈরি করে না। |
| গ্যাসের সূত্রের প্রয়োগ | চার্লস ও বয়েলের সূত্র মানে না। | চার্লস ও বয়েলের সূত্র মেনে চলে। |
| তাপমাত্রার প্রভাবে রূপান্তর | তাপমাত্রা বৃদ্ধিতে সম্পৃক্ত বাষ্পকে অসম্পৃক্ত করা যায়। | তাপমাত্রা হ্রাসে অসম্পৃক্ত বাষ্পকে সম্পৃক্ত করা যায়। |

> [!note] তাপমাত্রা ও বায়ুর ধারণক্ষমতা
> তাপমাত্রা বৃদ্ধি পেলে খোলা বায়ুমণ্ডলে গ্যাসের আয়তন ও অণুগুলোর মধ্যবর্তী ফাঁকা স্থান বৃদ্ধি পায়; ফলে বায়ুর জলীয় বাষ্প **ধারণক্ষমতা বৃদ্ধি পায়**।

---

### কেন সম্পৃক্ত বাষ্প বয়েল ও চার্লসের সূত্র মানে না?

> [!warning] অনুধাবনমূলক ব্যাখ্যা
> বয়েল ও চার্লস উভয় সূত্র প্রযোজ্য হওয়ার অপরিহার্য শর্ত হলো **গ্যাসের ভর ($m$) স্থির থাকতে হবে**।
>
> 1. **চার্লসের সূত্রের ক্ষেত্রে:** তাপমাত্রা বাড়ালে আয়তন বাড়ার কথা; কিন্তু সম্পৃক্ত বাষ্পের তাপমাত্রা বাড়ালে এর বাষ্প ধারণক্ষমতা বেড়ে যায়, ফলে সংস্পর্শে থাকা কিছু তরল (পানি) নতুন করে বাষ্পে পরিণত হয়। আবার তাপমাত্রা হ্রাস করলে কিছু বাষ্প ঘনীভূত হয়ে পানিতে পরিণত হয়। ফলে বাষ্পের **ভর ধ্রুব থাকে না** এবং চার্লসের সূত্রানুযায়ী পরিবর্তন ঘটে না।
> 2. **বয়েলের সূত্রের ক্ষেত্রে:** স্থির তাপমাত্রায় আয়তন বাড়ালে চাপ কমার কথা; কিন্তু আয়তন বাড়ালে সম্পৃক্ত বাষ্পের ধারণক্ষমতা বেড়ে যাওয়ায় আরও কিছু পানি বাষ্পে পরিণত হয় (ফলে চাপ কমে না)। আবার আয়তন হ্রাস করলে অতিরিক্ত বাষ্প পানিতে পরিণত হয়ে যায়। এখানেও বাষ্পের **ভর ধ্রুব থাকে না**।
> 3. **অসম্পৃক্ত বাষ্পের ক্ষেত্রে:** অসম্পৃক্ত বায়ুতে ধারণক্ষমতার চেয়ে বাষ্প কম থাকে। ফলে তাপমাত্রা বা চাপ সামান্য পরিবর্তন করলে বাষ্প জমে পানি হয় না এবং বাষ্পের ভর স্থির থাকে। তাই অসম্পৃক্ত বাষ্প বয়েল ও চার্লসের সূত্র মেনে চলে।
>
> *(দ্রষ্টব্য: এই বিশ্লেষণে আপাতত আদর্শ গ্যাস বনাম বাস্তব গ্যাসের বিচ্যুতিকে আলাদাভাবে বিবেচনা করা হয়নি।)*

---

## আর্দ্রতা ও শিশিরাঙ্ক (Humidity & Dew Point)

> কোনো স্থানের আর্দ্রতা নির্ভর করে ঐ স্থানের বায়ুতে উপস্থিত জলীয় বাষ্পের পরিমাণের ওপর।

আর্দ্রতা প্রধানত দুইভাবে প্রকাশ করা হয়:
1. **পরম আর্দ্রতা (Absolute Humidity)**
2. **আপেক্ষিক আর্দ্রতা (Relative Humidity)**

---

### ১. পরম আর্দ্রতা (Absolute Humidity)

> কোনো অঞ্চলে প্রতি একক আয়তনের বায়ুতে উপস্থিত জলীয় বাষ্পের ভরকে ঐ স্থানের **পরম আর্দ্রতা** বলে।

- **একক:** $kg\,m^{-3}$ বা $g\,m^{-3}$।

---

### ২. আপেক্ষিক আর্দ্রতা (Relative Humidity, $R$)

> কোনো সময়ে নির্দিষ্ট তাপমাত্রায় বায়ুতে উপস্থিত জলীয় বাষ্পের ভর এবং ঐ একই তাপমাত্রায় একই আয়তনের বায়ুকে সম্পৃক্ত করতে প্রয়োজনীয় মোট জলীয় বাষ্পের ভরের অনুপাতকে ঐ স্থানের **আপেক্ষিক আর্দ্রতা ($R$)** বলে। অর্থাৎ, বায়ু সর্বোচ্চ যতটুকু জলীয় বাষ্প ধারণ করতে পারে তার কত শতাংশ (%) উপস্থিত আছে।

$$\boxed{\enspace R = \frac{\text{নির্দিষ্ট তাপমাত্রায় উপস্থিত জলীয় বাষ্পের ভর}}{\text{একই তাপমাত্রায় বায়ুকে সম্পৃক্ত করতে প্রয়োজনীয় মোট জলীয় বাষ্পের ভর}} \times 100\% \enspace}$$

$$\boxed{\enspace R = \frac{f}{F} \times 100\% \enspace}$$

> [!tip]- Proof (ভরের অনুপাত হতে বাষ্পচাপের অনুপাত $R = \frac{f}{F} \times 100\%$)
> স্থির তাপমাত্রা ও আয়তনে জলীয় বাষ্পের চাপ ($P$) এর ভরের ($m$) সমানুপাতিক ($P \propto m$)।
>
> সুতরাং ভরের অনুপাতের পরিবর্তে বাষ্পচাপের অনুপাত বসিয়ে পাই,
>
> $$
> R = \frac{\text{উপস্থিত জলীয় বাষ্পের চাপ}}{\text{একই তাপমাত্রায় বায়ুকে সম্পৃক্ত করতে প্রয়োজনীয় মোট জলীয় বাষ্পের চাপ}} \times 100\%
> $$
>
> এখন, কোনো তাপমাত্রায় কোনো স্থানের বায়ুতে উপস্থিত জলীয় বাষ্পের চাপ ঐ স্থানের **শিশিরাঙ্কে সম্পৃক্ত বাষ্পচাপের ($f$)** সমান।
>
> *(কারণ: শিশিরাঙ্ক হলো সেই তাপমাত্রা যেখানে বায়ু এর মধ্যে বিদ্যমান জলীয় বাষ্প দ্বারাই সম্পৃক্ত হয়—অর্থাৎ তাপমাত্রা আর একটু কমলেই শিশির পড়া শুরু হবে। যেহেতু শিশিরাঙ্কে নামার সময় জলীয় বাষ্পের ভর অপরিবর্তিত থাকে, তাই চাপদ্বয় সমান হয়।)*
>
> অতএব,
>
> $$
> R = \frac{\text{শিশিরাঙ্কে সম্পৃক্ত জলীয় বাষ্পচাপ}}{\text{বায়ুর তাপমাত্রায় সম্পৃক্ত জলীয় বাষ্পচাপ}} \times 100\%
> $$
>
> যদি শিশিরাঙ্কে সম্পৃক্ত বাষ্পচাপ $= f$ এবং বায়ুর তাপমাত্রায় সম্পৃক্ত বাষ্পচাপ $= F$ হয়, তবে
>
> $$
> \boxed{\enspace R = \frac{f}{F} \times 100\% \enspace}
> $$

> [!note] $f$ ও $F$-এর পার্থক্য এবং অনুধাবন প্রশ্ন
> - **$f$ (শিশিরাঙ্কে সম্পৃক্ত বাষ্পচাপ):** বায়ুতে জলীয় বাষ্পের পরিমাণ একই রেখে তাপমাত্রা কমিয়ে (শিশিরাঙ্কে এনে) বায়ুকে সম্পৃক্ত করলে যে সম্পৃক্ত বাষ্পচাপ পাওয়া যায়।
> - **$F$ (বায়ুর তাপমাত্রায় সম্পৃক্ত বাষ্পচাপ):** তাপমাত্রা একই রেখে বাইরে থেকে আরও জলীয় বাষ্প যোগ করে বায়ুকে সম্পৃক্ত করলে যে সম্পৃক্ত বাষ্পচাপ পাওয়া যায়।
> - **প্রশ্ন:** *কোনো স্থানের আপেক্ষিক আর্দ্রতা $75\%$ বলতে কী বোঝ?*  
>   **উত্তর:** ঐ তাপমাত্রায় বায়ু সর্বোচ্চ যতটুকু জলীয় বাষ্প ধারণ করতে পারে, তার $75$ ভাগ ($75\%$) জলীয় বাষ্প ঐ স্থানের বায়ুতে উপস্থিত আছে।

---

### ৩. শিশিরাঙ্ক (Dew Point)

> যে তাপমাত্রায় বায়ুমণ্ডলের কোনো নির্দিষ্ট আয়তনের বায়ু এর মধ্যে থাকা জলীয় বাষ্প দ্বারাই সম্পৃক্ত হয়, তাকে **শিশিরাঙ্ক** বলে। সহজ কথায়, যে তাপমাত্রায় শিশির পড়তে শুরু করে।

#### বায়ুকে সম্পৃক্ত করার দুটি উপায়

1. **জলীয় বাষ্প বৃদ্ধি করে (তাপমাত্রা ধ্রুব রেখে):** অসম্পৃক্ত বায়ুতে জলীয় বাষ্প এর ধারণক্ষমতার চেয়ে কম থাকে। তাপমাত্রা ধ্রুব রেখে বাইরে থেকে আরও জলীয় বাষ্প যোগ করে বায়ুকে সম্পৃক্ত করা যায়।
2. **তাপমাত্রা পরিবর্তন বা হ্রাস করে (জলীয় বাষ্পের পরিমাণ ধ্রুব রেখে):** তাপমাত্রা কমতে থাকলে বায়ুর বাষ্প ধারণক্ষমতা কমতে থাকে। এভাবে কমতে কমতে একটি নির্দিষ্ট তাপমাত্রায় বিদ্যমান জলীয় বাষ্প দ্বারাই বায়ু সম্পৃক্ত হয়ে যায়—এই তাপমাত্রাই **শিশিরাঙ্ক**। তাপমাত্রা এর চেয়ে আরেকটু কমালে ধারণক্ষমতা আরও কমে যায়, ফলে বাড়তি জলীয় বাষ্প শিশির হিসেবে ঘনীভূত হয়ে তরলে পরিণত হয়।

#### উদাহরণের মাধ্যমে শিশিরাঙ্ক ও ঘনীভবনের ধারণা

| তাপমাত্রা ($^\circ\text{C}$) | বায়ুর বাষ্প ধারণক্ষমতা ($g$) | বিদ্যমান জলীয় বাষ্প ($g$) | বায়ুর অবস্থা ও পর্যবেক্ষণ |
| :--- | :--- | :--- | :--- |
| $$45^\circ\text{C}$$ | $$100\,g$$ | $$60\,g$$ | অসম্পৃক্ত বায়ু |
| $$40^\circ\text{C}$$ | $$80\,g$$ | $$60\,g$$ | অসম্পৃক্ত বায়ু |
| $$30^\circ\text{C}$$ | $$60\,g$$ | $$60\,g$$ | **সম্পৃক্ত বায়ু (শিশিরাঙ্ক)** |
| $$25^\circ\text{C}$$ | $$50\,g$$ | $$50\,g$$ | সম্পৃক্ত বায়ু এবং বাকি $10\,g$ জলীয় বাষ্প শিশির হিসেবে পড়বে |

---

### আর্দ্রতা ও শিশিরাঙ্ক সংক্রান্ত গাণিতিক সমস্যাবলি

> [!important] 12: কোনো একদিন শিশিরাঙ্ক $8.5^\circ\text{C}$ এবং বায়ুর উষ্ণতা $18.4^\circ\text{C}$। নিচের ছক হতে ঐ দিনের আপেক্ষিক আর্দ্রতা নির্ণয় কর।  
> <span style="font-weight: normal;">*[দেওয়া আছে: $8^\circ\text{C}$-এ সম্পৃক্ত বাষ্পচাপ $8.04\,\text{mmHg}$, $9^\circ\text{C}$-এ $8.61\,\text{mmHg}$, $18^\circ\text{C}$-এ $15.46\,\text{mmHg}$ এবং $19^\circ\text{C}$-এ $16.46\,\text{mmHg}$]*</span>
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > শিশিরাঙ্ক, $\theta = 8.5^\circ\text{C}$  
> > বায়ুর তাপমাত্রা, $\theta_1 = 18.4^\circ\text{C}$
> >
> > ---
> >
> > $\Rightarrow$ **ধাপ ১: শিশিরাঙ্কে ($8.5^\circ\text{C}$) সম্পৃক্ত বাষ্পচাপ ($f$) নির্ণয়:**
> >
> > $8^\circ\text{C}$ হতে $9^\circ\text{C}$ ব্যবধানে $1^\circ\text{C}$ উষ্ণতা বৃদ্ধিতে জলীয় বাষ্পচাপ বৃদ্ধি,
> >
> > $$
> > = (8.61 - 8.04)\,\text{mmHg}
> > $$
> >
> > $$
> > = 0.57\,\text{mmHg}
> > $$
> >
> > সুতরাং, $0.5^\circ\text{C}$ উষ্ণতা বৃদ্ধিতে বাষ্পচাপ বৃদ্ধি,
> >
> > $$
> > = 0.57 \times 0.5\,\text{mmHg}
> > $$
> >
> > $$
> > = 0.285\,\text{mmHg}
> > $$
> >
> > অতএব, $8.5^\circ\text{C}$ (শিশিরাঙ্ক) তাপমাত্রায় সম্পৃক্ত বাষ্পচাপ,
> >
> > $$
> > f = (8.04 + 0.285)\,\text{mmHg}
> > $$
> >
> > $$
> > = 8.325\,\text{mmHg}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **ধাপ ২: বায়ুর উষ্ণতায় ($18.4^\circ\text{C}$) সম্পৃক্ত বাষ্পচাপ ($F$) নির্ণয়:**
> >
> > একইভাবে, $18^\circ\text{C}$ হতে $19^\circ\text{C}$ ব্যবধানে $1^\circ\text{C}$ উষ্ণতা বৃদ্ধিতে বাষ্পচাপ বৃদ্ধি,
> >
> > $$
> > = (16.46 - 15.46)\,\text{mmHg}
> > $$
> >
> > $$
> > = 1.00\,\text{mmHg}
> > $$
> >
> > সুতরাং, $0.4^\circ\text{C}$ উষ্ণতা বৃদ্ধিতে বাষ্পচাপ বৃদ্ধি,
> >
> > $$
> > = 1.00 \times 0.4\,\text{mmHg} = 0.4\,\text{mmHg}
> > $$
> >
> > অতএব, $18.4^\circ\text{C}$ (বায়ুর উষ্ণতা) তাপমাত্রায় সম্পৃক্ত বাষ্পচাপ,
> >
> > $$
> > F = (15.46 + 0.4)\,\text{mmHg}
> > $$
> >
> > $$
> > = 15.86\,\text{mmHg}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **ধাপ ৩: আপেক্ষিক আর্দ্রতা ($R$) নির্ণয়:**
> >
> > আমরা জানি,
> >
> > $$
> > R = \frac{f}{F} \times 100\%
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > R = \frac{8.325}{15.86} \times 100\%
> > $$
> >
> > অতএব,
> >
> > $$
> > R = \boxed{\enspace 52.49\% \approx 52.5\% \enspace}
> > $$

> [!note] কেন দুইবার পৃথকভাবে $1^\circ\text{C}$ ব্যবধানে বাষ্পচাপ বৃদ্ধি হিসাব করা হলো?
> তাপমাত্রার ($T$) সাথে সম্পৃক্ত জলীয় বাষ্পচাপের ($P$) পরিবর্তন **সরলরৈখিক নয়**, বরং বক্ররৈখিক (উচ্চ তাপমাত্রায় চাপ বৃদ্ধির হার অনেক বেশি)। ফলে যে তাপমাত্রার বাষ্পচাপ বের করতে বলবে, তার সবচেয়ে কাছাকাছি যে দুটি তাপমাত্রার বাষ্পচাপ দেওয়া থাকবে, কেবল তাদের মধ্যকার ক্ষুদ্র ব্যবধানকে সরলরৈখিক ধরে ঐকিক নিয়মে ঐ তাপমাত্রার চাপ বের করতে হবে।
>
> ```tikz
> \begin{document}
> \begin{tikzpicture}[>=stealth]
>   % Axes
>   \draw[->, thick] (1.2, 0.9) -- (7.0, 0.9) node[right] {$T$};
>   \draw[->, thick] (1.2, 0.9) -- (1.2, 4.7) node[above] {$P$};
>
>   % Upward-curving vapor pressure curve: y = 0.9 + 0.1*(x-1.2) + 0.12*(x-1.2)^2
>   \draw[very thick, blue] plot[domain=1.2:6.15, samples=100] (\x, {0.9 + 0.1*(\x - 1.2) + 0.12*(\x - 1.2)*(\x - 1.2)});
>
>   % Point at 8°C (x=2.2, y=1.12)
>   \draw[dashed, red] (1.2, 1.12) -- (2.2, 1.12);
>   \draw[thick] (2.2, 0.82) -- (2.2, 0.98);
>   \node[below] at (2.15, 0.80) {$8^\circ$};
>   \fill[red] (2.2, 1.12) circle (0.07);
>
>   % Point at 9°C (x=2.8, y=1.37)
>   \draw[dashed, red] (1.2, 1.37) -- (2.8, 1.37);
>   \draw[thick] (2.8, 0.82) -- (2.8, 0.98);
>   \node[below] at (2.85, 0.80) {$9^\circ$};
>   \fill[red] (2.8, 1.37) circle (0.07);
>
>   % Point at 18°C (x=5.0, y=3.01)
>   \draw[dashed, red] (1.2, 3.01) -- (5.0, 3.01);
>   \draw[thick] (5.0, 0.82) -- (5.0, 0.98);
>   \node[below] at (4.95, 0.80) {$18^\circ$};
>   \fill[red] (5.0, 3.01) circle (0.07);
>
>   % Point at 19°C (x=5.6, y=3.66)
>   \draw[dashed, red] (1.2, 3.66) -- (5.6, 3.66);
>   \draw[thick] (5.6, 0.82) -- (5.6, 0.98);
>   \node[below] at (5.65, 0.80) {$19^\circ$};
>   \fill[red] (5.6, 3.66) circle (0.07);
>
>   % Pressure gap brackets
>   \draw[<->, thick, teal] (0.95, 1.12) -- (0.95, 1.37);
>   \node[left, teal] at (0.9, 1.24) {$\Delta P_1$};
>
>   \draw[<->, thick, orange] (0.95, 3.01) -- (0.95, 3.66);
>   \node[left, orange] at (0.9, 3.34) {$\Delta P_2$};
>
>   \node at (4.1, 0.05) {$\Delta P_2\ (18^\circ\mathrm{C}-19^\circ\mathrm{C}) \gg \Delta P_1\ (8^\circ\mathrm{C}-9^\circ\mathrm{C})$};
> \end{tikzpicture}
> \end{document}
> ```
>
> গ্রাফ হতে স্পষ্ট দেখা যায় যে, $(8^\circ\text{C} - 9^\circ\text{C})$-এ $1^\circ\text{C}$ ব্যবধানে চাপের পার্থক্যের ($\Delta P_1$) তুলনায় $(18^\circ\text{C} - 19^\circ\text{C})$-এ $1^\circ\text{C}$ ব্যবধানে চাপের পার্থক্য ($\Delta P_2$) অনেক বেশি। *(দ্রষ্টব্য: সাধারণত ছকে প্রদত্ত বাষ্পচাপ বলতেই সম্পৃক্ত বাষ্পচাপ বা সর্বোচ্চ বাষ্পচাপ বোঝায়।)*

---

> [!important] 13: কোনো একদিন বায়ুর তাপমাত্রা $23^\circ\text{C}$, শিশিরাঙ্ক $18^\circ\text{C}$ এবং আপেক্ষিক আর্দ্রতা $60\%$। $23^\circ\text{C}$ ও $16^\circ\text{C}$ তাপমাত্রায় সম্পৃক্ত জলীয় বাষ্পচাপ যথাক্রমে $20.5\,\text{mmHg}$ ও $10.5\,\text{mmHg}$ হলে—  
> (i) শিশিরাঙ্কে সম্পৃক্ত জলীয় বাষ্পের চাপ কত?  
> (ii) বায়ুতে বিদ্যমান জলীয় বাষ্পের চাপ কত?  
> (iii) তাপমাত্রা $16^\circ\text{C}$-এ নেমে আসলে বায়ুস্থ জলীয় বাষ্পের কত শতাংশ ঘনীভূত হবে?
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > আপেক্ষিক আর্দ্রতা, $R = 60\% = 0.6$  
> > বায়ুর তাপমাত্রায় ($23^\circ\text{C}$) সম্পৃক্ত বাষ্পচাপ, $F = 20.5\,\text{mmHg}$  
> > $16^\circ\text{C}$ তাপমাত্রায় সম্পৃক্ত বাষ্পচাপ $= 10.5\,\text{mmHg}$
> >
> > ---
> >
> > $\Rightarrow$ **(i) শিশিরাঙ্কে সম্পৃক্ত জলীয় বাষ্পের চাপ ($f$):**
> >
> > আমরা জানি,
> >
> > $$
> > R = \frac{f}{F}
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > 0.6 = \frac{f}{20.5}
> > $$
> >
> > $$
> > \Rightarrow f = 0.6 \times 20.5
> > $$
> >
> > অতএব,
> >
> > $$
> > f = \boxed{\enspace 12.3\,\text{mmHg} \enspace}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **(ii) বায়ুতে বিদ্যমান জলীয় বাষ্পের চাপ:**
> >
> > শিশিরাঙ্কে সম্পৃক্ত জলীয় বাষ্পচাপ এবং বায়ুতে বিদ্যমান জলীয় বাষ্পচাপ পরস্পর সমান। কারণ বায়ুতে থাকা জলীয় বাষ্প দ্বারাই শিশিরাঙ্কে বায়ু সম্পৃক্ত হয়। যেহেতু বাষ্পচাপ বাষ্পের ভরের সমানুপাতিক ($P \propto m$) এবং শিশিরাঙ্কে নামার সময় বাষ্পের ভর অপরিবর্তিত থাকে, তাই চাপও একই থাকবে।
> >
> > অতএব, বায়ুতে বিদ্যমান জলীয় বাষ্পের চাপ $= \boxed{\enspace 12.3\,\text{mmHg} \enspace}$
> >
> > ---
> >
> > $\Rightarrow$ **(iii) $16^\circ\text{C}$ তাপমাত্রায় ঘনীভূত জলীয় বাষ্পের শতকরা হার:**
> >
> > বায়ুতে বিদ্যমান (শিশিরাঙ্কে) জলীয় বাষ্পচাপ $= 12.3\,\text{mmHg}$  
> > $16^\circ\text{C}$ তাপমাত্রায় বায়ুর সর্বোচ্চ বাষ্প ধারণক্ষমতার চাপ $= 10.5\,\text{mmHg}$
> >
> > সুতরাং, ঘনীভূত বাষ্পের চাপ,
> >
> > $$
> > \Delta P = (12.3 - 10.5)\,\text{mmHg} = 1.8\,\text{mmHg}
> > $$
> >
> > *(অর্থাৎ, $1.8\,\text{mmHg}$ চাপ সৃষ্টি করতে পারে এমন পরিমাণ জলীয় বাষ্প শিশির হিসেবে ঘনীভূত হবে। যেহেতু জলীয় বাষ্পের ভর $\propto$ চাপ, তাই চাপের শতকরা অনুপাত থেকেই ঘনীভূত জলীয় বাষ্পের শতকরা পরিমাণ পাওয়া যাবে।)*
> >
> > আমরা জানি,
> >
> > $$
> > \text{ঘনীভূত জলীয় বাষ্পের শতকরা হার} = \frac{\text{ঘনীভূত বাষ্পের চাপ}}{\text{বিদ্যমান বাষ্পের চাপ}} \times 100\%
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > = \frac{12.3 - 10.5}{12.3} \times 100\%
> > $$
> >
> > $$
> > = \frac{1.8}{12.3} \times 100\%
> > $$
> >
> > অতএব, ঘনীভূত জলীয় বাষ্পের পরিমাণ $= \boxed{\enspace 14.63\% \enspace}$

---

## হাইগ্রোমিটার (Wet & Dry Bulb Hygrometer)

> কোনো স্থানে কোনো সময়ের আর্দ্রতা পরিমাপের জন্য যে যন্ত্র ব্যবহৃত হয়, তাকে **হাইগ্রোমিটার (Hygrometer)** বলে।

```tikz
\begin{document}
\begin{tikzpicture}[>=stealth]
  % Wooden stand board (3D effect)
  \fill[orange!10] (2.0, 0.7) rectangle (6.6, 5.2);
  \draw[very thick, brown] (2.0, 0.7) rectangle (6.6, 5.2);
  \fill[orange!20] (6.6, 0.7) -- (7.1, 1.0) -- (7.1, 5.5) -- (6.6, 5.2) -- cycle;
  \draw[very thick, brown] (6.6, 0.7) -- (7.1, 1.0) -- (7.1, 5.5) -- (6.6, 5.2);
  \draw[very thick, brown] (2.0, 5.2) -- (2.5, 5.5) -- (7.1, 5.5);

  % Shelf line
  \draw[thick, brown] (2.0, 1.85) -- (6.6, 1.85);

  % Left Thermometer: Dry Bulb (theta_1)
  \fill[white] (3.1, 2.2) rectangle (3.45, 4.85);
  \draw[thick, black] (3.1, 2.2) rectangle (3.45, 4.85);
  % Higher mercury column
  \fill[red!75] (3.16, 2.15) rectangle (3.39, 4.15);
  \fill[red!75] (3.275, 2.02) circle (0.22);
  \draw[thick, black] (3.275, 2.02) circle (0.22);
  % Scale ticks
  \foreach \y in {2.5, 2.8, 3.1, 3.4, 3.7, 4.0, 4.3, 4.6} {
    \draw[thin] (3.1, \y) -- (3.22, \y);
  }
  \draw[<-, thick, red] (3.05, 3.85) -- (1.45, 3.85) node[left, red] {$\theta_1\ (\mathrm{Dry\ bulb})$};

  % Right Thermometer: Wet Bulb (theta_2)
  \fill[white] (5.1, 2.2) rectangle (5.45, 4.85);
  \draw[thick, black] (5.1, 2.2) rectangle (5.45, 4.85);
  % Lower mercury column
  \fill[red!75] (5.16, 2.15) rectangle (5.39, 3.35);
  \fill[red!75] (5.275, 2.02) circle (0.22);
  \draw[thick, black] (5.275, 2.02) circle (0.22);
  % Scale ticks
  \foreach \y in {2.5, 2.8, 3.1, 3.4, 3.7, 4.0, 4.3, 4.6} {
    \draw[thin] (5.1, \y) -- (5.22, \y);
  }
  \draw[<-, thick, blue] (5.52, 3.25) -- (7.35, 3.25) node[right, blue] {$\theta_2\ (\mathrm{Wet\ bulb})$};

  % Muslin/linen cloth wick wrapping wet bulb into water cup
  \fill[teal!20] (5.08, 1.80) .. controls (5.15, 1.50) and (5.20, 1.35) .. (5.20, 1.10) -- (5.38, 1.10) .. controls (5.38, 1.35) and (5.42, 1.50) .. (5.47, 1.80) -- cycle;
  \draw[thick, teal] (5.08, 1.80) .. controls (5.15, 1.50) and (5.20, 1.35) .. (5.20, 1.10);
  \draw[thick, teal] (5.47, 1.80) .. controls (5.42, 1.50) and (5.38, 1.35) .. (5.38, 1.10);
  \draw[thick, teal] (5.04, 1.98) arc (180:360:0.235 and 0.16);

  % Water cup
  \fill[blue!20] (4.75, 0.88) rectangle (5.82, 1.25);
  \draw[thick, blue] (4.75, 1.32) -- (4.75, 0.88) -- (5.82, 0.88) -- (5.82, 1.32);
  \draw[thick, blue] (5.285, 1.32) ellipse (0.535 and 0.10);
  \draw[<-, thick, teal] (5.86, 1.10) -- (7.35, 1.10) node[right, teal] {$\mathrm{Water\ cup\ \&\ wick}$};

  \node at (4.55, 0.15) {$\mathrm{Wet\ and\ Dry\ Bulb\ Hygrometer}\ (\theta_1 > \theta_2)$};
\end{tikzpicture}
\end{document}
```

### গঠন ও কার্যপ্রণালী

- এই যন্ত্রে একটি **শুষ্ক বাল্ব থার্মোমিটার** (পাঠ $\theta_1$) এবং একটি **সিক্ত বাল্ব থার্মোমিটার** (পাঠ $\theta_2$) থাকে।
- সিক্ত থার্মোমিটারের বাল্বের সাথে পানিতে ডুবানো মসলিন বা লিনেনের কাপড় (সলতে) পরানো থাকে।
- কাপড় বেয়ে পানি উপরে ওঠার সময় বাষ্পায়িত হয়। বাষ্পীভবনের জন্য প্রয়োজনীয় সুপ্ততাপ পানি আশেপাশের পরিবেশ ও বাল্ব থেকে গ্রহণ করে, ফলে সিক্ত বাল্বের আশেপাশের তাপমাত্রা হ্রাস পায় এবং **সিক্ত থার্মোমিটারের পাঠ কম হয়** ($\theta_2 < \theta_1$)।
- বায়ুর আপেক্ষিক আর্দ্রতা যত **কম** হবে, পানি তত বেশি হারে বাষ্পায়িত হতে পারবে এবং সিক্ত থার্মোমিটারে তত কম পাঠ পাওয়া যাবে।
- ফলে আপেক্ষিক আর্দ্রতা যত কম হবে, শুষ্ক ও সিক্ত থার্মোমিটারের পাঠের ব্যবধান $(\theta_1 - \theta_2)$ তত **বেশি** হবে।

---

### গ্লেশিয়ারের সূত্র (Glaisher's Formula)

শুষ্ক থার্মোমিটারের পাঠ $\theta_1$, সিক্ত থার্মোমিটারের পাঠ $\theta_2$ এবং শিশিরাঙ্ক $\theta$ হলে গ্লেশিয়ারের সূত্রানুসারে,

$$\boxed{\enspace \theta_1 - \theta = G(\theta_1 - \theta_2) \enspace}$$

$$\boxed{\enspace \theta = \theta_1 - G(\theta_1 - \theta_2) \enspace}$$

> [!note] গ্লেশিয়ারের ধ্রুবক ($G$)
> এখানে $G$ হলো **গ্লেশিয়ারের ধ্রুবক (Glaisher's Factor)**। এর মান সর্বদা **বায়ুর তাপমাত্রা অর্থাৎ শুষ্ক বাল্ব থার্মোমিটারের পাঠ ($\theta_1$)** অনুযায়ী নির্ণয় করতে হয়।

---

### শুষ্ক ও সিক্ত বাল্বের পাঠের পার্থক্য ($\theta_1 - \theta_2$) দেখে আবহাওয়ার পূর্বাভাস

| শুষ্ক ও সিক্ত বাল্বের পার্থক্য ($\theta_1 - \theta_2$) | বায়ুতে জলীয় বাষ্পের অবস্থা | আবহাওয়ার পূর্বাভাস |
| :--- | :--- | :--- |
| পার্থক্য **কম** হলে | বায়ুতে জলীয় বাষ্প বেশি | আবহাওয়া **আর্দ্র** |
| পার্থক্য **বেশি** হলে | বায়ুতে জলীয় বাষ্প কম | আবহাওয়া **শুষ্ক** |
| পার্থক্য **ধীরে ধীরে কমতে থাকলে** | জলীয় বাষ্প ধীরে ধীরে বাড়ছে | **বৃষ্টি** হওয়ার সম্ভাবনা |
| পার্থক্য **হঠাৎ কমে গেলে** | দ্রুত আর্দ্রতা বেড়ে যাওয়া / নিম্নচাপ | **ঝড়** হওয়ার সম্ভাবনা |
| পার্থক্য **শূন্য ($\theta_1 = \theta_2$)** হলে | বায়ু জলীয় বাষ্প দ্বারা সম্পূর্ণ সম্পৃক্ত | আপেক্ষিক আর্দ্রতা $100\%$ (ঘন কুয়াশা/বৃষ্টি) |

> [!note] আর্দ্র আবহাওয়ায় অস্বস্তি লাগে কেন?
> বায়ুতে যত বেশি জলীয় বাষ্প থাকবে (অর্থাৎ বায়ু যত বেশি আর্দ্র হবে বা আপেক্ষিক আর্দ্রতা যত বেশি হবে), শরীর থেকে ঘাম তত কম হারে বাষ্পায়িত হবে। ফলে ঘাম শুকিয়ে শরীরকে শীতল করতে পারে না; তাই বায়ুতে জলীয় বাষ্প বেশি হলে অস্বস্তি লাগে।

---

### হাইগ্রোমিটার সংক্রান্ত গাণিতিক সমস্যা

> [!important] 14: কোনো একদিন একটি হাইগ্রোমিটারের শুষ্ক বাল্ব থার্মোমিটারের পাঠ $30^\circ\text{C}$ এবং সিক্ত বাল্ব থার্মোমিটারের পাঠ $28^\circ\text{C}$ পাওয়া গেল। নিচের উপাত্তসমূহ হতে ঐ দিনের আপেক্ষিক আর্দ্রতা নির্ণয় কর।  
> <span style="font-weight: normal;">*[দেওয়া আছে: $26^\circ\text{C}, 28^\circ\text{C}$ এবং $30^\circ\text{C}$ তাপমাত্রায় সম্পৃক্ত জলীয় বাষ্পচাপ যথাক্রমে $25.25\,\text{mmHg}$, $28.45\,\text{mmHg}$ এবং $31.85\,\text{mmHg}$। $29^\circ\text{C}$ ও $31^\circ\text{C}$ তাপমাত্রায় গ্লেশিয়ারের ধ্রুবক $G$-এর মান যথাক্রমে $1.66$ এবং $1.64$।]*</span>
>
> > [!tip]- Solution
> >
> > দেওয়া আছে,  
> > শুষ্ক বাল্বের পাঠ (বায়ুর তাপমাত্রা), $\theta_1 = 30^\circ\text{C}$  
> > সিক্ত বাল্বের পাঠ, $\theta_2 = 28^\circ\text{C}$  
> > বায়ুর তাপমাত্রায় ($30^\circ\text{C}$) সম্পৃক্ত বাষ্পচাপ, $F = 31.85\,\text{mmHg}$
> >
> > ---
> >
> > $\Rightarrow$ **ধাপ ১: শুষ্ক বাল্বের তাপমাত্রায় ($30^\circ\text{C}$) গ্লেশিয়ারের ধ্রুবক ($G$) নির্ণয়:**
> >
> > $(31^\circ\text{C} - 29^\circ\text{C}) = 2^\circ\text{C}$ তাপমাত্রা বৃদ্ধিতে $G$-এর হ্রাস,
> >
> > $$
> > = 1.66 - 1.64 = 0.02
> > $$
> >
> > সুতরাং, $1^\circ\text{C}$ তাপমাত্রা বৃদ্ধিতে $G$-এর হ্রাস,
> >
> > $$
> > = \frac{0.02}{2} = 0.01
> > $$
> >
> > অতএব, $30^\circ\text{C}$ তাপমাত্রায় গ্লেশিয়ারের ধ্রুবক,
> >
> > $$
> > G = 1.66 - 0.01 = 1.65
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **ধাপ ২: শিশিরাঙ্ক ($\theta$) নির্ণয়:**
> >
> > গ্লেশিয়ারের সূত্রানুসারে,
> >
> > $$
> > \theta = \theta_1 - G(\theta_1 - \theta_2)
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > \theta = 30 - 1.65(30 - 28)
> > $$
> >
> > $$
> > = 30 - 1.65 \times 2
> > $$
> >
> > $$
> > = 30 - 3.3
> > $$
> >
> > $$
> > = 26.7^\circ\text{C}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **ধাপ ৩: শিশিরাঙ্কে ($26.7^\circ\text{C}$) সম্পৃক্ত জলীয় বাষ্পচাপ ($f$) নির্ণয়:**
> >
> > $(28^\circ\text{C} - 26^\circ\text{C}) = 2^\circ\text{C}$ ব্যবধানে বাষ্পচাপ বৃদ্ধি,
> >
> > $$
> > = (28.45 - 25.25)\,\text{mmHg}
> > $$
> >
> > $$
> > = 3.2\,\text{mmHg}
> > $$
> >
> > সুতরাং, $0.7^\circ\text{C}$ তাপমাত্রা বৃদ্ধিতে বাষ্পচাপ বৃদ্ধি,
> >
> > $$
> > = \frac{3.2}{2} \times 0.7\,\text{mmHg}
> > $$
> >
> > $$
> > = 1.12\,\text{mmHg}
> > $$
> >
> > অতএব, শিশিরাঙ্কে ($26.7^\circ\text{C}$) সম্পৃক্ত জলীয় বাষ্পচাপ,
> >
> > $$
> > f = (25.25 + 1.12)\,\text{mmHg}
> > $$
> >
> > $$
> > = 26.37\,\text{mmHg}
> > $$
> >
> > ---
> >
> > $\Rightarrow$ **ধাপ ৪: আপেক্ষিক আর্দ্রতা ($R$) নির্ণয়:**
> >
> > আমরা জানি,
> >
> > $$
> > R = \frac{f}{F} \times 100\%
> > $$
> >
> > মান বসিয়ে পাই,
> >
> > $$
> > R = \frac{26.37}{31.85} \times 100\%
> > $$
> >
> > অতএব,
> >
> > $$
> > R = \boxed{\enspace 82.79\% \enspace}
> > $$
