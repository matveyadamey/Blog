---
title: "Jordan normal form"
date: 2026-06-06
excerpt: "Nilpotent operators, Jordan blocks, and how to assemble a canonical form close to a diagonal one."
cover: 1787076602.png
---

Globally, the goal of the JNF is to find a canonical form for all operators, as close as possible to a diagonal one (since by no means all operators are diagonalizable).  

First we consider the case of nilpotent operators, and then we generalize.

The structure will be as follows: first I will give all the rigorous statements and definitions, and then we will assemble all of this into one construction for a coherent understanding. 

## Nilpotent operators

[def] **Nilpotent operator**  

An operator $\varphi$ is called **nilpotent of index $k$** if $\varphi^{k}=0$, but $\varphi^{k-1}\neq0$.  

[def] **Spectrum of a nilpotent operator**  

The spectrum consists only of zero: $\mathrm{Spec}(\varphi)=\{0 \}$. 

[def] **Maximal index of nilpotency**  

The index of nilpotency $k$ never exceeds the dimension of the space: $k \leq \dim V$.

[def] **Jordan block**  

A square matrix with a fixed number $\lambda$ on the main diagonal and ones above the main diagonal  

$$
\begin{pmatrix}\lambda & 1 & 0 & 0 \\ 0 & \lambda & 1 & 0 \\ 0 & 0 & \lambda & 1 \\ 0 & 0 & 0 & \lambda \end{pmatrix}
$$

It is denoted $J_{k}(\lambda)$, where k is the size of the matrix (for example, k=4 means a 4 by 4 matrix)

## Jordan block and Jordan chain

Now, a very important construction.  

Let V be a vector space, and $\varphi$ some operator on it  

And suppose there is a subspace in it with basis $v_{1},...,v_{k}$  

Moreover, this basis is arranged as follows: $v_{m}=\phi(v_{m+1})$ for all $m \in \{1,k-1 \}$ and $\phi(v_{1})=0$  

That is, we have the following "chain", in which each basis vector is obtained by applying the operator to the previous one, and after k applications we land at zero.  

$$
v_{k} \xrightarrow{\varphi} v_{k-1} \xrightarrow{\varphi} \cdots \xrightarrow{\varphi} v_{1} \xrightarrow{\varphi} 0
$$

Note that this subspace is $\varphi$-invariant, that is, for any vector v from this subspace, $\varphi(v)$ lies in this subspace.

The form of the matrix of the restriction of the operator in this basis is of interest:

[def] **Jordan chain**  

If we take a vector $v_{k}$ such that $\varphi^{k-1} v_{k}\neq0$, and construct the sequence:  

$$
v_{k} \xrightarrow{\varphi} v_{k-1} \xrightarrow{\varphi} \cdots \xrightarrow{\varphi} v_{1} \xrightarrow{\varphi} 0
$$

then we obtain a basis of an invariant subspace. In this basis the matrix of the operator has the form of the Jordan block $J_{k}(0)$ 

## Kernels of powers

[def] **Kernels of powers**  

Consider the chain of subspaces:  

$\ker \varphi \subseteq \ker \varphi^{2}\subseteq \ker \varphi^{3}\subseteq \dots$  

It is strictly increasing.

If at some step the kernels coincide ($\ker \varphi^{k}=\ker \varphi^{k+1}$), then they coincide for all further powers as well.

**Proof:**  

Let $\ker \varphi^{k}=\ker \varphi^{k+1}$ ; we must show that $\ker \phi^{k+2}=\ker \phi^{k+1}$.  

Here it suffices to show only the inclusion $\ker \phi^{k+2}\subseteq \ker \phi^{k+1}$  

Take a vector $v \in \ker \phi^{k+2}$; then $\phi v \in \ker \phi^{k+1}$, but since $\ker \phi^{k}=\ker \phi^{k+1}$, we have $\phi v \in \ker \phi^{k}\implies v \in \ker \phi^{k+1}$

We also note that this stabilization *always* occurs no later than the step $n=\dim V$, by the pigeonhole principle for the dimensions of nested subspaces.

## Decomposition of a nilpotent operator into Jordan chains

This is the most important part; the entire subsequent exposition will be built on it.

**Theorem on the decomposition.**  

Let $\varphi \in End(V)$ be nilpotent of index $k$. Then there exists a decomposition into a direct sum of $\varphi$-invariant subspaces

$$
V=C_{m_{1}}\oplus \cdots \oplus C_{m_{s}},1 \leq m_{i}\leq k,
$$

where on each $C_{m_{i}}$ the operator $\varphi$ has a chain basis

$$
v_{m_{i}}\mapsto v_{m_{i}-1}\mapsto \cdots \mapsto v_{1}\mapsto0,
$$

and therefore $\varphi|_{C_{m_{i}}}$ is given by the Jordan block $J_{m_{i}}(0)$.

*Idea of the proof:* induction on $\dim V$. A vector of maximal depth is chosen; it generates a chain $C_{k}$. Using the quotient space $V/C_{k}$ (or a linear functional), an invariant complement is constructed, to which the induction hypothesis is applied.

---

Now we would like to learn how to *compute* the dimensions of these subspaces, in order to obtain the full matrix of the operator on the whole space (it will be block-diagonal, made up of the Jordan blocks $J_{m_{i}}(0)$, whose sizes are exactly these dimensions)

---

[def] **Counting the number of chains**  

Note that *any* chain arrives at zero by construction, that is, the vector $v_{1}$ lies in the kernel of the operator $\varphi$. Moreover, since the union of the chains is a basis of the whole space, the vectors $v_{1}$ from each chain are linearly independent. And therefore they form a basis of the kernel!  

From this we obtain that the dimension of the kernel of $\varphi$ is precisely the number of chains! That is, of the invariant subspaces into which we decomposed the original space. 

We go further. Consider the operator $\varphi^{2}$: its kernel contains both every $v_{1}$ from each chain and $v_{2}$ as well! That is, the dimension of the kernel of $\varphi^{2}$ is the number of all chains plus the number of chains of length 2 or more.  

Then $\dim  \ker \phi^{2}-\dim  \ker \phi$ is exactly the number of chains of length more than 2.

Further, by analogy, we obtain that the number of chains of length k or more equals 

$$
\dim  \ker \phi^{k}-\dim  \ker \phi^{k-1}
$$

And if we want to count the number of chains of length exactly k, we must subtract the number of chains of length more than k+1 from the number of chains of length more than k.

Then, if we denote $d_{k}:=\dim  \ker \phi^{k}$,  the formula for the exact number of blocks $N(k)$ of size exactly $k$ is:  

$$
N(k)=(d_{k}-d_{k-1})-(d_{k+1}-d_{k})=2d_{k}-d_{k-1}-d_{k+1}
$$

Moreover, it is important to remember here that $d_{n+l}=d_{n}$, by the fact already established about the stabilization of kernels.

Thus, in order to find the sizes of the Jordan blocks (the dimensions of all our subspaces), one must compute all the N(k).

[def] **Minimal polynomial and index of nilpotency**  

It is also worth noting that the minimal polynomial of the operator will, first of all, have the form $x^{m}$, since the spectrum is zero, and the degree m itself (the index of nilpotency) equals the largest of the sizes of the Jordan blocks.  

Since the minimal polynomial must annihilate the operator on each of the $C_{m_{j}}$, and on a given $C_{m_{j}}$ it annihilates precisely in degree $m_{j}$, one must choose the maximum in order to annihilate all of them.

### Problems

**Problem 1. (seminar)**  

**Condition:** Let $A$ be a nilpotent matrix of size $6 \times6$, and $\dim  \ker A=3$, $\dim  \ker A^{2}=5$, $\dim  \ker A^{3}=6$. Recover the sizes of the Jordan blocks of the matrix $A$.

**Method:** use the formula $N(k)=2d_{k}-d_{k-1}-d_{k+1}$, taking into account that $d_{0}=0$, and that upon stabilization ($d_{k}=\dim V$) the subsequent kernel dimensions equal $\dim V$.

**Solution:**  

Since $d_{3}=6=\dim V$, the chain has stabilized, so $d_{4}=6$. We compute step by step:

- Blocks $1 \times1$: $N(1)=d_{1}-(d_{2}-d_{1})=2d_{1}-d_{2}=2(3)-5=1$.

- Blocks $2 \times2$: $N(2)=(d_{2}-d_{1})-(d_{3}-d_{2})=2d_{2}-d_{1}-d_{3}=2(5)-3-6=1$.

- Blocks $3 \times3$: $N(3)=(d_{3}-d_{2})-(d_{4}-d_{3})=d_{3}-d_{2}=6-5=1$ (since $d_{4}=d_{3}$).

*Check:* the sum of the sizes $1 \times1+2 \times1+3 \times1=6$, which agrees with $\dim V$.

**Answer:** The JNF of the matrix $A$ consists of three blocks: $J_{1}(0)$, $J_{2}(0)$, $J_{3}(0)$.

## Generalized eigenspaces

Now we know that if an operator is nilpotent, then we can find its matrix in the union of the chain bases.

And what is one to do if the operator is not nilpotent? Decompose it into a sum of a nilpotent operator and a certain extra term. That is what we will do now.

But since this cannot be done on the whole space, we will decompose it into a direct sum of subspaces as follows.

[def] **Generalized eigenspace**  

Let $V$ be a finite-dimensional space over the field $\mathbb{C}$ (or another field over which the characteristic polynomial $\chi_{\varphi}$ splits into linear factors). The **generalized eigenspace** of the operator $\varphi$ corresponding to the number $\lambda$ is:  

$$
G_{\varphi}(\lambda):=\{v \in V∣\exists k \geq1:(\varphi-\lambda \mathrm{id})^{k} v=0 \}=\ker (\varphi-\lambda \mathrm{id})^{n},n=\dim V
$$

Vectors from $G_{\varphi}(\lambda)$ are called **root (generalized eigen)** vectors for $\lambda$.

 In essence, this is a weakening of the condition of "being an eigenvector", from $(\varphi-\lambda \mathrm{id})v=0$ to $(\varphi-\lambda \mathrm{id})^{k} v=0$, in order to "diagonalize" operators that are not diagonalizable.

[def] **Decomposition into generalized eigenspaces**  

If $\chi_{\varphi}(x)=(x-\lambda_{1})^{m_{1}}\dots(x-\lambda_{s})^{m_{s}}$ with pairwise distinct $\lambda_{i}$, then:  

$$
V=G_{\varphi}(\lambda_{1})\oplus \cdots \oplus G_{\varphi}(\lambda_{s})
$$

So we have obtained a decomposition; now let us see how the restriction of the operator behaves on each of these subspaces.

[def] **Reduction to a nilpotent operator**  

On each generalized eigenspace $G_{\varphi}(\lambda)$ the operator $\varphi$ acts as:  

$$
\varphi|_{G_{\varphi}(\lambda)}=\lambda \mathrm{id}+N,\text{ where } N=(\varphi-\lambda \mathrm{id})|_{G_{\varphi}(\lambda)} \text{ is a nilpotent operator}
$$

*Proof of nilpotency:* By definition $G_{\varphi}(\lambda)=\ker (\varphi-\lambda \mathrm{id})^{n}$, so $N^{n}=(\varphi-\lambda \mathrm{id})^{n}|_{G_{\varphi}(\lambda)}=0$.

We have obtained the desired decomposition. And now let us apply what we have learned about nilpotent operators and combine it with the extra term $\lambda \mathrm{id}$

## Jordan normal form

[def] **Jordan normal form**  

There exists a basis of the space $V$ in which the matrix of the operator $\varphi$ has block-diagonal form, made up of Jordan blocks:  

$$
[\varphi]=diag(J_{k_{1}}(\lambda_{i_{1}}),\dots,J_{k_{t}}(\lambda_{i_{t}})),J_{k}(\lambda)=\begin{pmatrix}\lambda & 1 & & \\ & \lambda & \ddots & \\ & & \ddots & 1 \\ & & & \lambda \end{pmatrix}
$$

*Idea of the proof:* On each $G_{\varphi}(\lambda)$ we apply the theorem on the decomposition of the nilpotent $N$ into a direct sum of chains. In the basis of a chain the matrix of $N$ has the form $J_{k}(0)$. Adding $\lambda \mathrm{id}$, we obtain $J_{k}(\lambda)$.

And now let us return to the idea of the minimal polynomial for our new decomposition. Previously the spectrum was zero, whereas now on each generalized eigenspace we have its own eigenvalue. The principle, however, remains the same: one must choose the maximum among the sizes of the bases for the corresponding eigenvalue, in order to annihilate the operator on the whole generalized eigenspace.

[def] **Relation of the minimal polynomial to the JNF**  

If $m_{\varphi}(x)=(x-\lambda_{1})^{d_{1}}\dots(x-\lambda_{s})^{d_{s}}$, then $d_{i}$ equals the size of the **largest** Jordan block for the eigenvalue $\lambda_{i}$.

*Idea of the proof:* On the generalized eigenspace $G_{\varphi}(\lambda_{i})$ the operator $(\varphi-\lambda_{i} id)^{k}$ is $N^{k}$. The Jordan block $J_{m}(\lambda_{i})$ is annihilated when $N$ is raised to the power $k \geq m$. To annihilate all the blocks at once, one must take $k=max \{m_{j}\}$ — the size of the largest block. This is precisely the degree $d_{i}$ of the factor $(x-\lambda_{i})^{d_{i}}$ in the minimal polynomial.

#### Problem

**Condition:** (Seminar 26, Problem 2) Find the JNF of the operator $\varphi:\mathbb{C}^{3}\to \mathbb{C}^{3}$ if it is known that:

- (a) $\chi_{\varphi}(x)=m_{\varphi}(x)=(x-2)^{2}(x+5)$;

- (b) $\chi_{\varphi}(x)=(x-2)^{2}(x+5)$, $m_{\varphi}(x)=(x-2)(x+5)$;

- (c) $\chi_{\varphi}(x)=(x-2)^{3}$, $m_{\varphi}(x)=(x-2)^{2}$;

- (d) $\chi_{\varphi}(x)=m_{\varphi}(x)=(x-2)^{3}$.

**Method:** Use the relation of the minimal polynomial to the JNF: the degree of $(x-\lambda)$ in $m_{\varphi}$ equals the size of the **largest** Jordan block for $\lambda$. The sum of the sizes of all blocks for $\lambda$ equals its algebraic multiplicity (the degree in $\chi_{\varphi}$).

**Solution:**

- **(a)** $\lambda=2$ (multiplicity 2), $\lambda=-5$ (multiplicity 1). In $m_{\varphi}$ the factor $(x-2)$ has degree 2, so the largest block for $\lambda=2$ has size 2. Since the algebraic multiplicity is also 2, this is a single block $J_{2}(2)$. For $\lambda=-5$ there is one block $J_{1}(-5)$. **Answer:** $J_{2}(2)\oplus J_{1}(-5)$.

- **(b)** $\lambda=2$ (multiplicity 2), $\lambda=-5$ (multiplicity 1). In $m_{\varphi}$ the factor $(x-2)$ has degree 1, so all blocks for $\lambda=2$ have size 1. The algebraic multiplicity is 2, so there are two blocks $J_{1}(2)$. For $\lambda=-5$ there is one block $J_{1}(-5)$. **Answer:** $J_{1}(2)\oplus J_{1}(2)\oplus J_{1}(-5)$ (a diagonal matrix).

- **(c)** $\lambda=2$ (multiplicity 3). In $m_{\varphi}$ the factor $(x-2)$ has degree 2, so the largest block has size 2. The sum of the sizes of all blocks is 3. A possible partition: $2+1$. **Answer:** $J_{2}(2)\oplus J_{1}(2)$.

- **(d)** $\lambda=2$ (multiplicity 3). In $m_{\varphi}$ the factor $(x-2)$ has degree 3, so the largest block has size 3. Since the sum of the sizes is 3, this is a single block. **Answer:** $J_{3}(2)$.

---

### Construction (general scheme for building the JNF)

- Find the eigenvalues of the operator $\varphi$ on the space $V$ (the roots of the characteristic polynomial $\chi_{\varphi}$).

- For each eigenvalue $\lambda_{i}$ (without repetitions) find the generalized eigenspace $G_{\varphi}(\lambda_{i})=\ker (\varphi-\lambda_{i} id)^{n}$.

- The space $V$ splits into a direct sum of generalized eigenspaces: $V=G_{\varphi}(\lambda_{1})\oplus \cdots \oplus G_{\varphi}(\lambda_{s})$.

- In each generalized eigenspace $G_{\varphi}(\lambda_{i})$ we write our operator as $\varphi=(\varphi-\lambda_{i} id)+\lambda_{i} id$.

- The operator $N_{i}=\varphi-\lambda_{i} id$ is obviously nilpotent on $G_{\varphi}(\lambda_{i})$, since that is exactly how we defined this subspace ($N_{ni}^{}=0$ on $G_{\varphi}(\lambda_{i})$).

- Next we have the theorem that a space with a nilpotent operator decomposes into a direct sum of chain subspaces $C_{m_{j}}$, on each of which there is a chain basis (a Jordan block with zero on the diagonal). And now we bring back our original $\varphi$, adding $\lambda_{i} E$ to the matrix of $N_{i}$ on each $C_{m_{j}}$, and obtain the Jordan block $J_{m_{j}}(\lambda_{i})$ with $\lambda_{i}$ on the diagonal, of the same size as this chain subspace.

- It follows that the matrix of $\varphi$ on the generalized eigenspace $G_{\varphi}(\lambda_{i})$ consists of Jordan blocks $J_{m_{j}}(\lambda_{i})$ with $\lambda_{i}$ on the diagonal.

- Then the index of nilpotency of $N_{i}=\varphi-\lambda_{i} id$ on the generalized eigenspace $G_{\varphi}(\lambda_{i})$ equals the size of the largest Jordan block = the length of the longest chain = the greatest of the dimensions of the chain subspaces $C_{m_{j}}$ inside $G_{\varphi}(\lambda_{i})$.

- Then the minimal polynomial will contain $(x-\lambda_{i})$ in precisely this degree, so as to annihilate the restriction of the operator to this generalized eigenspace. The nilpotent part $N_{i}$ is annihilated by the required degree, and the scalar part is annihilated simply because it is $\lambda_{i}-\lambda_{i}=0$ upon substitution into the minimal polynomial.

- If one assembles the matrix of $\varphi$ on the whole space $V$, it will consist of these Jordan blocks $J_{m_{j}}(\lambda_{i})$ with the corresponding eigenvalues on the diagonal.

- To determine exactly the sizes $m_{j}$ of these Jordan blocks for each $\lambda_{i}$, we apply the chain-counting algorithm to the nilpotent operator $N_{i}$. We compute the numbers $m_{k}(\lambda_{i})=\dim  \ker (N_{ki}^{})$ for $k=1,2,\dots$, until the sequence stabilizes (that is, until $m_{k}(\lambda_{i})$ reaches the dimension of $G_{\varphi}(\lambda_{i})$, which equals the algebraic multiplicity of $\lambda_{i}$).

- Find the differences $\Delta_{k}(\lambda_{i})=m_{k}(\lambda_{i})-m_{k-1}(\lambda_{i})$ (setting $m_{0}(\lambda_{i})=0$). Note that *any* chain, by construction, arrives at zero under the action of $N_{i}$, so the initial vectors of all the chains are linearly independent and form a basis of the kernel $\ker N_{i}$. Consequently, $\Delta_{1}(\lambda_{i})=m_{1}(\lambda_{i})$ is the total number of chains (Jordan blocks) for $\lambda_{i}$.

- We go further: the kernel of $N_{2i}^{}$ contains both the initial vectors of all chains and the second vectors of chains of length $\geq2$. Therefore $\Delta_{2}(\lambda_{i})=m_{2}(\lambda_{i})-m_{1}(\lambda_{i})$ is the number of chains of length 2 or more. By analogy, $\Delta_{k}(\lambda_{i})$ equals the number of chains of length $k$ or more.

- If we want to count the number of chains of length *exactly* $k$ (that is, the number of Jordan blocks of size $k$ for the eigenvalue $\lambda_{i}$), we must subtract the number of chains of length more than $k$ from the number of chains of length $k$ or more. Thus the number of blocks $N(k,\lambda_{i})$ of size exactly $k$ is given by the formula:  

$$
N(k,\lambda_{i})=\Delta_{k}(\lambda_{i})-\Delta_{k+1}(\lambda_{i})=(m_{k}(\lambda_{i})-m_{k-1}(\lambda_{i}))-(m_{k+1}(\lambda_{i})-m_{k}(\lambda_{i}))=2m_{k}(\lambda_{i})-m_{k-1}(\lambda_{i})-m_{k+1}(\lambda_{i})
$$

- It is important to remember here that $m_{n+l}(\lambda_{i})=m_{n}(\lambda_{i})$, by the fact already established about the stabilization of kernels, so the computations are always finite and $N(k,\lambda_{i})=0$ for all sufficiently large $k$. Having computed $N(k,\lambda_{i})$ for every $k$, we completely recover the number and the sizes of the Jordan blocks, which lets us write down, finally and uniquely, the Jordan form of the matrix of the operator $\varphi$.

---

### A practical algorithm for finding the JNF

- Find the eigenvalues $\lambda_{1},\dots,\lambda_{s}$ and their algebraic multiplicities.

- For each $\lambda$ compute the numbers $m_{1}(\lambda),m_{2}(\lambda),\dots$ until the sequence stabilizes (that is, until $m_{k}(\lambda)$ reaches the algebraic multiplicity of $\lambda$).

- Find the differences $\Delta_{k}(\lambda)=m_{k}(\lambda)-m_{k-1}(\lambda)$.

- By the formula $N(k,\lambda)=\Delta_{k}(\lambda)-\Delta_{k+1}(\lambda)$ recover the number of Jordan blocks of each size.

- Write down the Jordan form by listing the corresponding blocks $J_{k}(\lambda)$.

---

### Problems

**Problem 1. (seminar 27)**  

**Condition:** Recover the Jordan normal form of a matrix $A$ of size $10 \times10$, if $\chi_{A}(x)=(x-5)^{4}(x+7)^{6}$, and the following are given:  

$m_{1}(5)=2,m_{2}(5)=4$;  

$m_{1}(-7)=3,m_{2}(-7)=4,m_{3}(-7)=5,m_{4}(-7)=6$.

**Method:** apply the formula $N(k,\lambda)=2m_{k}(\lambda)-m_{k-1}(\lambda)-m_{k+1}(\lambda)$ for each eigenvalue separately. Remember that $m_{0}=0$, and that if $m_{k}$ has reached the algebraic multiplicity, then all subsequent $m_{k+1},m_{k+2}\dots$ equal that same value (stabilization).

**Solution:**

- **For $\lambda=5$** (algebraic multiplicity 4):  

Since $m_{2}(5)=4$, the chain has stabilized, so $m_{3}(5)=4$.

- Blocks $1 \times1$: $N(1,5)=2m_{1}-m_{0}-m_{2}=2(2)-0-4=0$.

- Blocks $2 \times2$: $N(2,5)=2m_{2}-m_{1}-m_{3}=2(4)-2-4=2$.  

*Result for $\lambda=5$:* two blocks $2 \times2$.

- **For $\lambda=-7$** (algebraic multiplicity 6):  

Since $m_{4}(-7)=6$, the chain has stabilized, so $m_{5}(-7)=6$.

- Blocks $1 \times1$: $N(1,-7)=2(3)-0-4=2$.

- Blocks $2 \times2$: $N(2,-7)=2(4)-3-5=0$.

- Blocks $3 \times3$: $N(3,-7)=2(5)-4-6=0$.

- Blocks $4 \times4$: $N(4,-7)=2(6)-5-6=1$.  

*Result for $\lambda=-7$:* two blocks $1 \times1$ and one block $4 \times4$.

**Answer:** The JNF of the matrix $A$ consists of the blocks $J_{2}(5),J_{2}(5),J_{4}(-7),J_{1}(-7),J_{1}(-7)$.

---

## Constructing a Jordan basis

Now, how to find these chain bases explicitly.

**Algorithm for constructing a basis**

- Find the JNF (the sizes of all blocks for each $\lambda$).

- **Start with the longest chains.** For a block of size $k$ we look for a vector $v_{k}\in \ker (A-\lambda E)^{k}$ that does **not** lie in $\ker (A-\lambda E)^{k-1}$.

- Build the chain downwards: $v_{k-1}=(A-\lambda E)v_{k}$, $v_{k-2}=(A-\lambda E)v_{k-1}$, and so on down to $v_{1}$.

- If there are several blocks of the same size, choose the next vectors so that the resulting eigenvectors $v_{1}$ are **linearly independent** of one another and of those already found.

---

### Problems

**Problem 1. (seminar 26)**  

**Condition:** Find the JNF of the matrix $A=\begin{pmatrix}-1 & 4 \\ -1 & 3 \end{pmatrix}$ and a Jordan basis. Write the answer in the form $A=CJC^{-1}$.

**Method:** Find the JNF via the characteristic and minimal polynomials. For a block $2 \times2$, choose an arbitrary vector $v_{2}\notin \ker (A-E)$, compute $v_{1}=(A-E)v_{2}$, and form $C=(v_{1}|v_{2})$.

**Solution:**  

$\chi_{A}(\lambda)=(\lambda-1)^{2}$. Since $A-E \neq0$, the minimal polynomial is $m_{A}(x)=(x-1)^{2}$. The JNF is a single block $J_{2}(1)$.  

Take $v_{2}=\begin{pmatrix}1 \\ 0 \end{pmatrix}\notin \ker (A-E)$.  

$v_{1}=(A-E)v_{2}=\begin{pmatrix}-2 & 4 \\ -1 & 2 \end{pmatrix}\begin{pmatrix}1 \\ 0 \end{pmatrix}=\begin{pmatrix}-2 \\ -1 \end{pmatrix}$.  

The transition matrix is $C=\begin{pmatrix}-2 & 1 \\ -1 & 0 \end{pmatrix}$.

**Problem 2. (seminar 27)**  

**Condition:** Let $A=\begin{pmatrix}2 & 1 & 1 & 2 \\ 1 & 3 & 1 & 4 \\ -1 & 0 & 2 & -2 \\ -1 & 0 & 0 & 0 \end{pmatrix}$, $\chi_{A}(x)=(x-1)(x-2)^{3}$. Find the JNF and a Jordan basis.

**Method:** Find the JNF via the rank of $A-2E$. For $\lambda=2$, find a basis of the kernel $\ker (A-2E)$. Choose a vector $v_{2}$ from the kernel that lies in the image of $A-2E$ (that is, the system $(A-2E)v_{3}=v_{2}$ is consistent). Find $v_{3}$. Take $v_{4}$ from the kernel, not proportional to $v_{2}$. For $\lambda=1$, find $v_{1}\in \ker (A-E)$.

**Solution:**

- $\lambda=1$: $v_{1}=(1,2,-1,-1)^{T}\in \ker (A-E)$.

- $\lambda=2$: $rk(A-2E)=2$, so $\dim  \ker (A-2E)=2$. The JNF for $\lambda=2$ consists of blocks $2 \times2$ and $1 \times1$.  

A basis of the kernel $\ker (A-2E)$: $u_{1}=(2,1,1,-1)^{T}$, $u_{2}=(0,1,-1,0)^{T}$.  

The image of $A-2E$ is spanned by the columns $c_{1}=(0,1,-1,-1)^{T}$ and $c_{2}=(1,1,0,0)^{T}$.  

We look for $v_{2}=ac_{1}+bc_{2}\in \ker (A-2E)$. From the kernel conditions we obtain $b=2a$. Take $a=1,b=2$:  

$v_{2}=c_{1}+2c_{2}=(2,3,-1,-1)^{T}$.  

We find the start of the chain: $v_{3}=(1,2,0,0)^{T}$ (since $(A-2E)v_{3}=v_{2}$).  

As $v_{4}$ we take $u_{2}=(0,1,-1,0)^{T}$.  

The transition matrix is $C=(v_{1}|v_{2}|v_{3}|v_{4})=\begin{pmatrix}1 & 2 & 1 & 0 \\ 2 & 3 & 2 & 1 \\ -1 & -1 & 0 & -1 \\ -1 & -1 & 0 & 0 \end{pmatrix}$.

## Functions of the JNF, powers of operators, and roots

Here is a reworked version. I removed the dry academic formalism, added an illustrative scheme of "jumps", and put the emphasis on *why* and *exactly how* the splitting of the basis occurs.

---

### Raising a Jordan block to a power

Any Jordan block $J_{k}(\lambda)$ of size $k$ is conveniently written as a sum of a diagonal part and a nilpotent part:  

$$
J_{k}(\lambda)=\lambda E+N
$$

where $N$ is the matrix with ones on the superdiagonal (it "shifts" the basis vectors), and $N^{k}=0$.

By the binomial theorem, raising to the power $m$ yields a polynomial in $N$:  

$$
J_{k}(\lambda)^{m}=\lambda^{m} E+m \lambda^{m-1} N+\binom{m}{2}\lambda^{m-2} N^{2}+\cdots+N^{m}
$$

What happens to the block next depends on whether $\lambda$ is zero.

**Case 1: $\lambda \neq0$ (the structure is preserved)**  

Here everything is simple. The leading term $\lambda^{m} E$ dominates, and the next term $m \lambda^{m-1} N$ guarantees that the superdiagonal does not vanish. The matrix does not "break": it remains **a single** Jordan block of the same size $k$; only the eigenvalue changes.  

$$
J_{k}(\lambda)^{m}\sim J_{k}(\lambda^{m})
$$

**Case 2: $\lambda=0$ (the nilpotent case; a "break" occurs)**  

Here $J_{k}(0)=N$. The original operator acted as a single step along the basis: $e_{i}\mapsto e_{i-1}$, forming one chain of length $k$.

The operator $N^{m}$ acts as a **"jump" across $m-1$ vectors**: $e_{i}\mapsto e_{i-m}$. Because of this, the single chain splits into $m$ independent subchains (according to the remainder of the index upon division by $m$).

**Example:**  

Let the block have size $k=5$, and raise to the square ($m=2$). The operator $N^{2}$ jumps over one vector.

*Original chain (length 5):*  

$e_{5}\xrightarrow{N} e_{4}\xrightarrow{N} e_{3}\xrightarrow{N} e_{2}\xrightarrow{N} e_{1}\xrightarrow{N}0$

*After raising to the power $N^{2}$, it splits into **two** independent chains:*

- Odd indices: $e_{5}\xrightarrow{N^{2}} e_{3}\xrightarrow{N^{2}} e_{1}\xrightarrow{N^{2}}0$ *(length 3)*

- Even indices: $e_{4}\xrightarrow{N^{2}} e_{2}\xrightarrow{N^{2}}0$ *(length 2)*

**Result:** One block $J_{5}(0)$ split into two: $J_{3}(0)\oplus J_{2}(0)$.

---

### Problems

**Problem 1. (HW 27)**  

**Condition:** Let $\varphi$ be a nilpotent operator whose JNF has the form $diag(J_{7}(0),J_{5}(0),J_{4}(0),J_{2}(0))$. Find the JNF of the operator $\varphi^{3}$.

**Method:** Apply the rule for splitting a block $J_{k}(0)$ upon raising to the power $m=3$ to each block separately. For $k=3q+r$ we obtain $r$ blocks of size $(q+1)$ and $(3-r)$ blocks of size $q$.

**Solution:**

- **$J_{7}(0)^{3}$:** $7=2 \cdot3+1$, so $r=1,q=2$. We obtain $1$ block of size $3$ and $2$ blocks of size $2$.

- **$J_{5}(0)^{3}$:** $5=1 \cdot3+2$, so $r=2,q=1$. We obtain $2$ blocks of size $2$ and $1$ block of size $1$.

- **$J_{4}(0)^{3}$:** $4=1 \cdot3+1$, so $r=1,q=1$. We obtain $1$ block of size $2$ and $2$ blocks of size $1$.

- **$J_{2}(0)^{3}$:** $2=0 \cdot3+2$, so $r=2,q=0$. We obtain $2$ blocks of size $1$.

Collecting all the blocks:

- Size $3 \times3$: $1$ of them

- Size $2 \times2$: $2+2+1=5$ of them

- Size $1 \times1$: $1+2+2=5$ of them

*Check of the sum:* $1 \cdot3+5 \cdot2+5 \cdot1=18=7+5+4+2$ ✓

**Answer:** The JNF of $\varphi^{3}$ consists of one block $J_{3}(0)$, five blocks $J_{2}(0)$, and five blocks $J_{1}(0)$.

---

**Problem 2. (HW 27)**  

**Condition:** Let $N_{k}(n)$ be the number of possible JNFs of nilpotent operators $\varphi:V \to V$ ($\dim V=n$) such that $\varphi^{k}=0$. Prove that $N_{k}(n)$ equals the coefficient of $x^{n}$ in the series $\frac{1(1-x)(1-x^{2})\dots(1-x^{k})}{}$. 

**Method:** Relate the problem to partitions of integers. The condition $\varphi^{k}=0$ means that the largest Jordan block has size $\leq k$.

**Proof:**

- The JNF of a nilpotent operator is determined by the collection of block sizes (a partition of the number $n$).

- The condition $\varphi^{k}=0$ means that all blocks have size $\leq k$.

- Hence $N_{k}(n)$ is the number of partitions of $n$ into parts not exceeding $k$.

**Generating function:**

- Parts of size $i$ may occur $0,1,2,\dots$ times. Their contribution: $(1+x^{i}+x^{2i}+\dots)=\frac{11-x^{i}}{}$.

- Multiplying the contributions for $i=1,2,\dots,k$, we obtain $\frac{1(1-x)(1-x^{2})\dots(1-x^{k})}{}$.

---

**Problem 3. (HW 27)**  

**Condition:** Let $\psi$ be a nilpotent operator with JNF $J_{3}(0)\oplus J_{3}(0)\oplus J_{1}(0)$. Does there exist a nilpotent operator $\varphi$ such that $\varphi^{2}=\psi$?

**Method:** Solve the inverse problem: find which blocks, when squared, produce the required sizes.

**Solution:**

- To obtain $J_{3}(0)\oplus J_{3}(0)$, one needs a block $J_{6}(0)$ (since $6=3 \cdot2$, we obtain two triples).

- To obtain $J_{1}(0)$, one needs a block $J_{1}(0)$ (since $J_{1}(0)^{2}=J_{1}(0)$).

Check:

- $J_{6}(0)^{2}\sim J_{3}(0)\oplus J_{3}(0)$ ✓

- $J_{1}(0)^{2}\sim J_{1}(0)$ ✓

**Answer:** Yes, it exists! The only possible JNF of $\varphi$ is $J_{6}(0)\oplus J_{1}(0)$.

---

**Problem 4. (HW 27)**  

**Condition:** Let $\varphi$ be a nilpotent operator with JNF $diag(J_{8}(0),J_{4}(0),J_{4}(0),J_{1}(0))$. Find the JNF of the operator $\sim^{\varphi}$ induced on $V/\ker \varphi^{2}$.

**Method:** Use the formula $\dim (V/W)=\dim V-\dim W$ and understand how the operator acts on the quotient space.

**Solution:**

- **Dimension:** $\dim V=17$, $\dim  \ker \varphi^{2}=2+2+2+1=7$. Hence $\dim (V/\ker \varphi^{2})=10$.

- **Action on the chains:**

- $J_{8}(0)$: into $\ker \varphi^{2}$ there fall $e_{1},e_{2}$. A chain of length $8-2=6$ remains.

- $J_{4}(0)$: into $\ker \varphi^{2}$ there fall $e_{1},e_{2}$. A chain of length $4-2=2$ remains.

- $J_{4}(0)$: likewise, a chain of length $2$.

- $J_{1}(0)$: $e_{1}\in \ker \varphi^{2}$, and the chain disappears.

- **Result:** $J_{6}(0)\oplus J_{2}(0)\oplus J_{2}(0)$.

*Check:* $6+2+2=10$ ✓

**Answer:** The JNF of $\sim^{\varphi}$ is $J_{6}(0)\oplus J_{2}(0)\oplus J_{2}(0)$.

---

**Problem 5. (HW 27)**  

**Condition:** Let $\varphi$ and $\psi$ be nilpotent operators such that $\varphi^{2}\sim \psi^{2}$. Does it follow that $\varphi \sim \psi$?

**Method:** Build a counterexample by finding two different operators with the same squares.

**Solution:**  

Consider:

- $\varphi$ with JNF $J_{4}(0)\oplus J_{2}(0)$

- $\psi$ with JNF $J_{3}(0)\oplus J_{3}(0)$

Compute the squares:

- $\varphi^{2}$: $J_{4}(0)^{2}\sim J_{2}(0)\oplus J_{2}(0)$, $J_{2}(0)^{2}\sim J_{1}(0)\oplus J_{1}(0)$. In total: $2 \times J_{2}(0)+2 \times J_{1}(0)$.

- $\psi^{2}$: $J_{3}(0)^{2}\sim J_{2}(0)\oplus J_{1}(0)$. Two such blocks give: $2 \times J_{2}(0)+2 \times J_{1}(0)$.

We obtained $\varphi^{2}\sim \psi^{2}$, but $\varphi≁\psi$.

**Answer:** NO, it does not follow. Counterexample: $\varphi \sim J_{4}(0)\oplus J_{2}(0)$, $\psi \sim J_{3}(0)\oplus J_{3}(0)$.

---

## Additional properties of nilpotents and special operators

Here the problems ask one to prove various statements, so first we present them, and then we make a summary of the facts that have been proved.

### Problems

**Problem 1. (Seminar 26)** Invertibility of $id-\varphi$.  

**Condition:** Prove that if $\varphi$ is a nilpotent operator of index $k+1$, then the operator $id-\varphi$ is invertible. Find a formula for the inverse operator.  

**Method:** A telescoping sum of a geometric progression.  

**Solution:**  

Consider the product $(id-\varphi)(id+\varphi+\varphi^{2}+\cdots+\varphi^{k})$.  

Expanding the parentheses, we obtain:  

$id+\varphi+\varphi^{2}+\cdots+\varphi^{k}-\varphi-\varphi^{2}-\cdots-\varphi^{k}-\varphi^{k+1}$.  

All the intermediate terms cancel, and $id-\varphi^{k+1}$ remains.  

Since $\varphi^{k+1}=0$, we obtain $id$.  

Hence $(id-\varphi)^{-1}=id+\varphi+\varphi^{2}+\cdots+\varphi^{k}$.

---

**Problem 2. (Seminar 26)** The estimate $\dim  \ker \varphi \geq n/k$.  

**Condition:** Let $\varphi$ be a nilpotent operator on a space of dimension $n$, with $\varphi^{k}=0$. Prove that $\dim  \ker \varphi \geq n/k$.  

**Method:** Decomposition into a direct sum of chains.  

**Solution:**  

By the decomposition theorem, $V=C_{m_{1}}\oplus \cdots \oplus C_{m_{s}}$, where each $C_{m_{j}}$ is an invariant subspace with a chain basis.  

The number of chains is $s=\dim  \ker \varphi$ (since the starts of the chains form a basis of the kernel).  

The length of each chain satisfies $m_{j}\leq k$ (since $\varphi^{k}=0$).  

The sum of the lengths of all the chains equals $n$: $m_{1}+\cdots+m_{s}=n$.  

Since each $m_{j}\leq k$, we have $n=\sum m_{j}\leq s \cdot k$.  

Hence $s \geq n/k$, that is, $\dim  \ker \varphi \geq n/k$.

---

**Problem 3. (Seminar 27)** $AB-BA=B \implies B$ is nilpotent.  

**Condition:** Let $A$ and $B$ be linear operators on a finite-dimensional space $V$ satisfying $AB-BA=B$. Prove that $B$ is nilpotent.  

**Method:** Analysis of eigenvalues.  

**Solution:**  

Suppose $B$ has an eigenvalue $\lambda$ with an eigenvector $v \neq0$: $Bv=\lambda v$.  

Apply both sides of the equality $AB-BA=B$ to the vector $v$:  

$ABv-BAv=Bv$  

$A(\lambda v)-BAv=\lambda v$  

$\lambda Av-BAv=\lambda v$  

$(\lambda E-B)Av=\lambda v$  

$B(Av)=\lambda Av-\lambda v=(\lambda-1)Av$.  

If $Av \neq0$, then $Av$ is an eigenvector of $B$ with eigenvalue $\lambda-1$.  

Continuing to apply $A$, we obtain a chain of eigenvalues: $\lambda,\lambda-1,\lambda-2,\dots$  

A finite-dimensional space cannot have infinitely many distinct eigenvalues.  

Hence at some moment $A^{k} v=0$, and the chain breaks off.  

But this is possible only if $\lambda=0$ (otherwise we would have obtained an infinite chain of nonzero eigenvectors).  

Consequently, the only eigenvalue of $B$ is $0$, that is, $B$ is nilpotent.

---

**Problem 4. (HW 26)** $tr(\varphi^{k})=0 \implies \varphi$ is nilpotent.  

**Condition:** Let $\varphi$ be a linear operator on a complex vector space $V$ of dimension $n$. It is known that $tr(\varphi^{k})=0$ for all $k=1,2,\dots,n$. Prove that $\varphi$ is nilpotent.  

**Method:** The Vandermonde matrix.  

**Solution:**  

Let $\mu_{1},\dots,\mu_{m}$ be the distinct nonzero eigenvalues of $\varphi$, with multiplicities $c_{1},\dots,c_{m}$.  

Then $tr(\varphi^{k})=c_{1}\mu_{k1}^{}+\cdots+c_{m}\mu_{km}^{}=0$ for $k=1,\dots,m$.  

This is a homogeneous system of linear equations in the unknowns $c_{i}\mu_{i}$:  

$$
\begin{pmatrix}1 & 1 & \dots & 1 \\ \mu_{1} & \mu_{2} & \dots & \mu_{m} \\ \mu_{21}^{} & \mu_{22}^{} & \dots & \mu_{2m}^{} \\ \vdots & \vdots & \ddots & \vdots \\ \mu_{m-11}^{} & \mu_{m-12}^{} & \dots & \mu_{m-1m}^{}\end{pmatrix}\begin{pmatrix} c_{1}\mu_{1} \\ c_{2}\mu_{2} \\ \vdots \\ c_{m}\mu_{m}\end{pmatrix}=\begin{pmatrix}0 \\ 0 \\ \vdots \\ 0 \end{pmatrix}
$$

The matrix of the system is a Vandermonde matrix. Its determinant equals $\prod_{i<j}(\mu_{j}-\mu_{i})\neq0$ (since the $\mu_{i}$ are distinct).  

Hence the system has only the trivial solution: $c_{1}\mu_{1}=\cdots=c_{m}\mu_{m}=0$.  

But $c_{i}\geq1$ (the multiplicities are nonzero), so $\mu_{1}=\cdots=\mu_{m}=0$.  

This contradicts the assumption that the $\mu_{i}$ are nonzero. Hence there are no nonzero eigenvalues, and $\varphi$ is nilpotent.

---

**Problem 5. (HW 26)** $\varphi(p(x))=p(x+1)$. The JNF.  

**Condition:** On the space of polynomials $V=\mathbb{C}[x]_{\leq n}$ (of degree at most $n$) the shift operator $\varphi(p(x))=p(x+1)$ acts. Find the Jordan normal form of $\varphi$.  

**Method:** Analysis of the nilpotent $N=\varphi-id$.  

**Solution:**  

Let us find the eigenvalues: $\varphi(p)=\lambda p$, that is, $p(x+1)=\lambda p(x)$.  

Comparing leading coefficients, we see that $\lambda=1$ (the leading coefficient is unchanged by the shift).  

Consider $N=\varphi-id$: $N(p(x))=p(x+1)-p(x)$.  

If $p(x)=a_{k} x^{k}+\dots$, then $p(x+1)=a_{k}(x+1)^{k}+\cdots=a_{k} x^{k}+ka_{k} x^{k-1}+\dots$  

Hence $N(p(x))=ka_{k} x^{k-1}+\dots$: the degree drops by 1.  

The kernel $\ker N$ consists of the constants (polynomials of degree 0), so $\dim  \ker N=1$.  

This means that there is only one Jordan chain.  

The dimension of the space $V$ is $n+1$ (the basis $1,x,x^{2},\dots,x^{n}$).  

Hence the single chain has length $n+1$.  

**Answer:** The JNF consists of a single block $J_{n+1}(1)$.

---

**Problem 6. (Seminar 26)** An example of an operator with no JNF over $\mathbb{R}$.  

**Condition:** Give an example of a linear operator on a real vector space that does not have a Jordan normal form over $\mathbb{R}$.  

**Method:** An operator with no real eigenvalues.  

**Solution:**  

Consider the operator of rotation by 90° in $\mathbb{R}^{2}$. Its matrix in the standard basis is:  

$$
A=\begin{pmatrix}0 & -1 \\ 1 & 0 \end{pmatrix}
$$

The characteristic polynomial: $\det(A-\lambda E)=\lambda^{2}+1$.  

The roots: $\lambda=\pm i$, which are not real.  

The Jordan normal form requires that all eigenvalues lie in the ground field.  

Since in $\mathbb{R}$ there are no roots of $\lambda^{2}+1$, a JNF over $\mathbb{R}$ does not exist.  

(Over $\mathbb{C}$ a JNF does exist, and it equals $diag(i,-i)$.)

---

**Problem 7. (Seminar 27)** The operator of multiplication by $x$ modulo $(x-2)^{3}$.  

**Condition:** Consider the space $V=\mathbb{C}[x]/(x-2)^{3}$ (residue classes of polynomials modulo $(x-2)^{3}$). Basis: $1,x,x^{2}$. The operator $\varphi:V \to V$ is given by multiplication by $x$: $\varphi(p(x))=x \cdot p(x)(mod(x-2)^{3})$. Find the JNF and a Jordan basis.  

**Method:** Reduction to the Frobenius matrix and construction of a chain.  

**Solution:**  

The space is cyclic (it is generated by the element $1$).  

The minimal polynomial equals $(x-2)^{3}$ (since $(x-2)^{3}=0$ in the quotient space).  

Hence the JNF consists of a single block $J_{3}(2)$.  

The nilpotent $N=\varphi-2id$ acts as multiplication by $(x-2)$: $N(p(x))=(x-2)p(x)$.  

We build the chain, starting from $v_{3}=1$:  

$v_{2}=N(v_{3})=(x-2)\cdot1=x-2$  

$v_{1}=N(v_{2})=(x-2)(x-2)=(x-2)^{2}$  

Check: $N(v_{1})=(x-2)^{3}=0$ ✓  

**Answer:** The JNF is $J_{3}(2)$, and a Jordan basis is $\{(x-2)^{2},x-2,1 \}$.

---

**Problem 8. (Seminar 26)** Computing $A^{100}$.  

**Condition:** Let $A=\begin{pmatrix}2 & 1 & 1 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}$. Compute $A^{100}$.  

**Method:** The representation $A=\lambda E+N$ and the binomial theorem.  

**Solution:**  

The matrix $A$ is already in Jordan form: $A=2E+N$, where  

$$
N=\begin{pmatrix}0 & 1 & 1 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}
$$

Let us compute the powers of $N$:  

$$
N^{2}=\begin{pmatrix}0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix},N^{3}=0
$$

By the binomial theorem:  

$$
A^{100}=(2E+N)^{100}=2^{100} E+100 \cdot2^{99} N+\binom{100}{2}\cdot2^{98} N^{2}
$$

$\binom{100}{2}=\frac{100 \cdot 99}{2}=4950$.  

Substituting:  

$$
A^{100}=2^{100}\begin{pmatrix}1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}+100 \cdot2^{99}\begin{pmatrix}0 & 1 & 1 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}+4950 \cdot2^{98}\begin{pmatrix}0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
$$

$$
A^{100}=\begin{pmatrix}2^{100} & 100 \cdot2^{99} & 100 \cdot2^{99}+4950 \cdot2^{98} \\ 0 & 2^{100} & 100 \cdot2^{99} \\ 0 & 0 & 2^{100}\end{pmatrix}
$$

---

**Statement 1 (Invertibility of $id-\varphi$).** If $\varphi$ is a nilpotent operator ($\varphi^{k+1}=0$), then the operator $id-\varphi$ is invertible, and moreover:  

$$
(id-\varphi)^{-1}=id+\varphi+\varphi^{2}+\cdots+\varphi^{k}
$$

*Idea:* A telescoping sum. $(id-\varphi)(id+\varphi+\cdots+\varphi^{k})=id-\varphi^{k+1}=id$.

**Statement 2 (Estimate of the kernel dimension).** If $\varphi^{k}=0$ on a space of dimension $n$, then $\dim  \ker \varphi \geq \frac{nk}{}$.  

*Idea:* $\dim  \ker \varphi$ = the number of chains. The length of each is $\leq k$. The sum of the lengths = $n \implies n \leq k \cdot \dim  \ker \varphi$.

**Statement 3 (Nilpotency via the commutator).** If $AB-BA=B$, then $B$ is nilpotent.  

*Idea:* If $Bv=\lambda v$, then $B(Av)=(\lambda-1)Av$. The chain $\lambda,\lambda-1,\dots$ is infinite, which is impossible in a finite-dimensional space. Hence $\lambda=0$.

**Statement 4 (Nilpotency via traces).** If $tr(\varphi^{k})=0$ for $k=1,\dots,n$, then $\varphi$ is nilpotent.  

*Idea:* The system $\sum c_{i}\mu_{ki}^{}=0$ for distinct $\mu_{i}$ has a Vandermonde matrix. Its determinant is $\neq0$, so $\mu_{i}=0$.

---

## Cheat sheet

### Definitions

| Term | Definition |
| --- | --- |
| **Generalized eigenspace** $G_{\varphi}(\lambda)$ | $\{v \in V∣(\varphi-\lambda \mathrm{id})^{n} v=0 \}=\ker (\varphi-\lambda \mathrm{id})^{n}$ |
| **Generalized eigenvector of height $k$** | A vector $v$ for which $(\varphi-\lambda \mathrm{id})^{k} v=0$, but $(\varphi-\lambda \mathrm{id})^{k-1} v \neq0$ |
| **Minimal polynomial** $m_{\varphi}(x)$ | A nonzero polynomial of least degree annihilating the operator: $m_{\varphi}(\varphi)=0$ |
| **Jordan block** $J_{k}(\lambda)$ | A matrix $k \times k$ with $\lambda$ on the main diagonal and $1$ on the first superdiagonal |
| **Jordan chain** | The sequence $v_{k} \xrightarrow{A-\lambda E} v_{k-1} \to \cdots \to v_{1} \to 0$ |
| **The numbers $m_{k}(\lambda)$** | Dimension of the kernel of a power: $m_{k}(\lambda)=\dim  \ker (\varphi-\lambda \mathrm{id})^{k}$ |
| **The differences $\Delta_{k}(\lambda)$** | $\Delta_{k}(\lambda)=m_{k}(\lambda)-m_{k-1}(\lambda)$ = the number of blocks of size $\geq k$ |
| **Nilpotent operator** | An operator $\varphi$ such that $\varphi^{k}=0$ for some positive integer $k$ |

### ️ Key statements and theorems

| Statement | Formulation |
| --- | --- |
| **Decomposition into generalized eigenspaces** | $V=G_{\varphi}(\lambda_{1})\oplus \cdots \oplus G_{\varphi}(\lambda_{s})$ |
| **Reduction to a nilpotent** | $\varphi\vert_{G_{\varphi}(\lambda)}=\lambda\mathrm{id}+N$ |
| **Min. polynomial and JNF** | The degree of $(x-\lambda_{i})$ in $m_{\varphi}$ equals the size of the largest block for $\lambda_{i}$ |
| **Invertibility of $id-\varphi$** | If $\varphi^{k+1}=0$, then $(id-\varphi)^{-1}=id+\varphi+\cdots+\varphi^{k}$ |
| **Kernel estimate for a nilpotent** | If $\varphi^{k}=0$ and $\dim V=n$, then $\dim  \ker \varphi \geq n/k$ |
| **Trace of a commutator** | $tr(XY-YX)=0$ for any operators $X,Y$ |
| **Traces of powers** | If $tr(\varphi^{k})=0$ for $k=1,\dots,n$, then $\varphi$ is nilpotent |

### Algorithms and methods

| Method | When to apply | Essence of the method |
| --- | --- | --- |
| **Algorithm via $m_{k}(\lambda)$** | Find the JNF without searching for a basis | We compute $m_{k}=n-rk(A-\lambda E)^{k}$. The number of blocks of size $k$: $N(k)=2m_{k}-m_{k-1}-m_{k+1}$ |
| **Construction of a Jordan basis** | Find the transition matrix $C$ | We start with the longest chains. Take $v_{k}\in \ker (A-\lambda E)^{k}∖\ker (A-\lambda E)^{k-1}$, and build downwards: $v_{i-1}=(A-\lambda E)v_{i}$ |
| **Raising the JNF to a power ($\lambda \neq0$)** | Find the JNF of $\varphi^{m}$ | $J_{k}(\lambda)^{m}\sim J_{k}(\lambda^{m})$. The size of the block does not change. |
| **Raising the JNF to a power ($\lambda=0$)** | Find the JNF of $\varphi^{m}$ | $J_{k}(0)^{m}$ splits into blocks: $k=qm+r \implies$ $r$ blocks of size $q+1$ and $m-r$ of size $q$ |
| **Quotient space $V/\ker \varphi^{s}$** | The induced operator | From each chain of length $L$ we subtract $min(L,s)$ vectors. A chain of length $L-min(L,s)$ remains |
| **Computing $A^{m}$** | A large power of a matrix | $A=\lambda E+N$. By the binomial theorem: $A^{m}=\sum\binom{m}{j}\lambda^{m-j} N^{j}$. The sum terminates, since $N^{k}=0$ |
| **Frobenius matrix** | The operator of multiplication by $x$ modulo $f(x)$ | If $f(x)=(x-\lambda)^{n}$, then the JNF is a single block $J_{n}(\lambda)$. The basis is built by multiplication by $(x-\lambda)$ |

### Ideas for solving the problems

| Problem | Key idea of the solution |
| --- | --- |
| **Seminar 27.3** (nilpotent 6×6) | $m_{k}$ stabilizes; $\Delta_{k}$ = the number of blocks $\geq k$; $N(k)=\Delta_{k}-\Delta_{k+1}$ |
| **Seminar 26.2** (via the char. and min. polynomials) | The roots of the char. polynomial are the eigenvalues; the degrees in the min. polynomial are the sizes of the largest blocks |
| **Seminar 26.4** ($A^{100}$) | $A=E+N$, $N^{3}=0$; $A^{100}=E+100N+4950N^{2}$ |
| **Seminar 27.4** (JNF 10×10) | Apply the formula $N(k,\lambda)=2m_{k}-m_{k-1}-m_{k+1}$ for each $\lambda$ |
| **Seminar 26.1** (basis 2×2) | $v_{2}\notin \ker (A-E)$, $v_{1}=(A-E)v_{2}$; $C=(v_{1}\|v_{2})$ |
| **Seminar 27.5** (basis 4×4) | For $\lambda=2$: find $v_{2}\in \ker (A-2E)\cap im(A-2E)$, then $v_{3}$ from $(A-2E)v_{3}=v_{2}$ |
| **HW 27.1** ($\varphi^{3}$) | The splitting rule: $k=3q+r \implies$ $r$ blocks of size $q+1$ and $3-r$ blocks of size $q$ |
| **HW 27.2** ($N_{4}(12)$) | $N_{k}(n)$ = the number of partitions of $n$ into parts $\leq k$; the generating function is $\prod_{ki=1}^{}\frac{11-x^{i}}{}$ |
| **HW 27.3** (a root of $\varphi^{2}=\psi$) | The inverse problem: $J_{6}(0)^{2}\sim J_{3}(0)\oplus J_{3}(0)$, $J_{1}(0)^{2}=J_{1}(0)\implies \varphi \sim J_{6}(0)\oplus J_{1}(0)$ |
| **HW 27.4** (quotient space) | From a chain of length $L$ we remove $min(L,2)$ vectors; $J_{8}\to J_{6}$, $J_{4}\to J_{2}$, $J_{1}\to0$ |
| **HW 27.5** ($\varphi^{2}\sim \psi^{2}⇏\varphi \sim \psi$) | Counterexample: $J_{4}\oplus J_{2}$ and $J_{3}\oplus J_{3}$ give the same square ($2 \times J_{2}+2 \times J_{1}$) |
| **Seminar 26.6** ($id-\varphi$ is invertible) | A telescoping sum: $(id-\varphi)(id+\varphi+\cdots+\varphi^{k})=id-\varphi^{k+1}=id$ |
| **Seminar 26.7** ($\dim  \ker \varphi \geq n/k$) | The number of chains $\times$ the max. length $\geq$ the sum of the lengths = $n$ |
| **Seminar 27.7** ($AB-BA=B$) | $Bv=\lambda v \implies B(Av)=(\lambda-1)Av$; an infinite chain is impossible in a finite-dimensional space |
| **HW 26.3** (traces of powers) | The system $\sum c_{i}\mu_{ki}^{}=0$ with a Vandermonde matrix $\implies$ only the trivial solution, $\mu_{i}=0$ |
| **HW 26.4** (the shift $p(x+1)$) | $N=\varphi-id$ lowers the degree by 1; $\dim  \ker N=1$; a single block $J_{n+1}(1)$ |
| **Seminar 26.8** (no JNF over $\mathbb{R}$) | Rotation by 90°: the char. polynomial $\lambda^{2}+1$ has no roots in $\mathbb{R}$ |
| **Seminar 27.1** (multiplication by $x$) | The space is cyclic, and the min. polynomial is $(x-2)^{3}\implies$ a single block $J_{3}(2)$. Basis: $(x-2)^{2},x-2,1$ |
