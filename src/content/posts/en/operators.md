---
title: "Linear operators"
date: 2026-06-03
excerpt: "Change of basis, eigenspaces, diagonalizability, and functions of matrices."
cover: 1787076338.png
---


![Hierarchy of operators](operatores_scheme.png)



### Change of basis

**Change of basis for the matrix of a mapping**  

- For the general case of a linear mapping:  

$$
B=C_{-12}^{} AC_{1}
$$

- For a linear operator:  

$$
B=C^{-1} AC
$$

---

### Eigenspaces and polynomials

**Linear independence of eigenspaces**  

Let $\lambda_{1},\dots,\lambda_{k}\in \mathbb{F}$ be pairwise distinct eigenvalues of the operator $\varphi$. Then the eigenspaces $E_{\varphi}(\lambda_{1}),\dots,E_{\varphi}(\lambda_{k})$ are linearly independent, that is, their sum is direct:  

$$
E_{\varphi}(\lambda_{1})+\cdots+E_{\varphi}(\lambda_{k})=E_{\varphi}(\lambda_{1})\oplus \cdots \oplus E_{\varphi}(\lambda_{k})
$$

*Equivalent formulation:* if $v_{i}\in E_{\varphi}(\lambda_{i})$ and the equality $v_{1}+\cdots+v_{k}=0$ holds, then all the vectors are zero: $v_{1}=\cdots=v_{k}=0$.

**Decomposition of the space for $n$ eigenvalues**  

Let $\dim V=n$, and suppose the operator $\varphi$ has $n$ pairwise distinct eigenvalues $\lambda_{1},\dots,\lambda_{n}$. Then the whole space decomposes as a direct sum of eigenspaces:  

$$
V=E_{\varphi}(\lambda_{1})\oplus \cdots \oplus E_{\varphi}(\lambda_{n})
$$

  

**Annihilating and minimal polynomials**  

- Every annihilating polynomial of the operator $\varphi$ is divisible by its minimal polynomial $m_{\varphi}$.

- $\lambda \in \mathbb{F}$ is an eigenvalue of $\varphi \iff \lambda$ is a root of the characteristic polynomial $\chi_{\varphi}$.

- Each eigenvalue $\lambda_{i}$ must be a root of the minimal polynomial.

**Theorem. Cayley–Hamilton**  

For every linear operator $\varphi$ one has:  

$$
\chi_{\varphi}(\varphi)=0
$$

**Eigenvalues of a projection**  

Since for any projection $Im \pi \oplus \ker (\pi)=V$, its eigenvalues are 0 and 1

---

### Diagonalizability of an operator

**Definition.** Diagonalizable operator  

An operator $\varphi \in{End}_{\mathbb{F}}(V)$ is called **diagonalizable** if:  

$$
V=\bigoplus_{\lambda \in \mathbb{F}} E_{\varphi}(\lambda)
$$

*(Equivalently: there exists a basis consisting of eigenvectors in which the matrix of the operator is diagonal).*  

**A sufficient condition for diagonalizability**  

Let $\dim V=n$ and suppose the characteristic polynomial $\chi_{\varphi}(t)$ factors into linear factors over $\mathbb{F}$ and has $n$ pairwise distinct roots in $\mathbb{F}$. Then the operator $\varphi$ is diagonalizable.  

**A criterion for diagonalizability**  

The operator is diagonalizable $\iff$ At least one of the following holds:

- For each of its eigenvalues $\lambda_{i}$, its **geometric multiplicity** (the dimension of the eigenspace) equals its **algebraic multiplicity** (the multiplicity of the root in the characteristic polynomial).

- The sum of the dimensions of the eigenspaces equals $\dim V$

And one more

**Relation to the minimal polynomial**  

The operator is diagonalizable $\iff$ its minimal polynomial $m_{\varphi}(x)$ factors into a product of distinct linear factors with no repeated powers:  

$$
m_{\varphi}(x)=(x-\lambda_{1})(x-\lambda_{2})\dots(x-\lambda_{s})
$$

*(Since there exists a basis of eigenvectors, on each such vector $v_{i}$ the operator $(\varphi-\lambda_{i} id)$ yields zero).*  

**Theorem on the decomposition of a space  

If the annihilating polynomial of the operator factors as a product of pairwise coprime polynomials: $P(A)=f(A)g(A)=0$, then the space decomposes as a direct sum of their kernels:  

$$
V=\ker (f(A))\oplus \ker (g(A))
$$

*(Then by induction one can decompose the whole space as a direct sum of eigenspaces).*  

---

### Functions of matrices

**Functions of diagonalizable matrices**  

If a matrix $A \in M_{n}(\mathbb{F})$ is diagonalizable (that is, $A=Udiag(\lambda_{1},\dots,\lambda_{n})U^{-1}$), then for any function $f$ that we can expand in a Taylor series (for example, exponentials or powers) one has:  

$$
f(A)=Udiag(f(\lambda_{1}),\dots,f(\lambda_{n}))U^{-1}
$$

Raising a matrix to an arbitrary power:  

$$
A^{k}=Udiag(\lambda_{k1}^{},\dots,\lambda_{kn}^{})U^{-1}
$$

The matrix exponential:  

$$
e^{A}=Udiag(e^{\lambda_{1}},\dots,e^{\lambda_{n}})U^{-1}
$$

  

- this holds by the Taylor series expansion

---

**Existence of a two-dimensional invariant subspace**  

Let $\phi \in End(V)$ be an operator with empty real spectrum. Then $\phi$ has a two-dimensional invariant subspace.

---

### Methods for solving problems

**General advice on finding eigenvalues**  

In such problems one should always begin by analyzing the rank of the matrix, the dimension of the kernel ($\ker$) and of the image ($Im$). If possible, it is useful to write the action of the operator coordinatewise in explicit form; sometimes this is simpler than searching for the characteristic polynomial

---

### Problems and methods for solving them

**Problem 1. Computing the exponential of a matrix**  

**Condition:** Compute $e^{A}$, where:  

$$
A=\begin{pmatrix}-21 & 75 \\ -10 & 34 \end{pmatrix}
$$

**Solution:** Find the eigendecomposition $A=UDU^{-1}$, then compute $e^{A}=Ue^{D} U^{-1}$.

---

**Problem 2. Extracting a root of a matrix**  

**Condition:** Find a matrix $X \in M_{2}(\mathbb{R})$ such that $X^{2}=A$, where:  

$$
A=\begin{pmatrix}-21 & 75 \\ -10 & 34 \end{pmatrix}
$$

**Plan:**  

- Find the eigendecomposition of the matrix $A=UDU^{-1}$.

- Represent the diagonal matrix $D$ as the square of another diagonal matrix: $D=B^{2}$.

- Set $X=UBU^{-1}$. Then:  

$$
X^{2}=(UBU^{-1})(UBU^{-1})=UB^{2} U^{-1}=UDU^{-1}=A
$$

- Since the eigenvalues of the matrix $A$ are positive ($\lambda_{1}=4,\lambda_{2}=9$), we choose:  

$$
B=\begin{pmatrix}2 & 0 \\ 0 & 3 \end{pmatrix}\implies B^{2}=\begin{pmatrix}4 & 0 \\ 0 & 9 \end{pmatrix}=D
$$

---

**Problem 3. Investigating the existence of a root over $\mathbb{R}$**  

**Condition:** Does there exist a matrix $X \in M_{2}(\mathbb{R})$ such that:  

$$
X^{2}=\begin{pmatrix}-1 & 0 \\ 0 & -1 \end{pmatrix}
$$

**Analysis:** A real solution $X$ exists, even though the right-hand side is $-I$. An example is the matrix of rotation by the angle ${90}^{\circ}$:  

$$
X=\begin{pmatrix}0 & -1 \\ 1 & 0 \end{pmatrix}\implies X^{2}=\begin{pmatrix}-1 & 0 \\ 0 & -1 \end{pmatrix}
$$

  

---

**Problem 4. Finding the eigenvalues of projection operators**  

**Method:** If one can show that the operator $\pi$ is a projection (that is, $\pi^{2}=\pi$), then its eigenvalues can only be equal to $0$ or $1$. Moreover, for any projection one has: $Im(\pi)\oplus \ker (\pi)=V$.

**Examples of problems:**  

- The operator is given as ($V$ is a Euclidean space, $\dim V=n$, $U$ is a subspace of dimension $n-1$, $e \perp U$, $\|e \|=1$):  

$$
r(x)=x-2(x,e)e
$$

- The symmetrization operator on the space of polynomials $V=\{\sum c_{ij} x^{i} y^{j}∣i+j=5,i,j \geq0 \}\cup \{0 \}$:  

$$
\varphi(f(x,y))=\frac{1}{2}(f(x,y)+f(y,x))
$$

---

**Problem 5. The spectrum of singular and filled matrices**  

**Example 1 (Rank-1 matrix):**  

$$
A=\begin{pmatrix}1 & 2 & \dots & n \\ 1 & 2 & \dots & n \\ \dots & \dots & \dots & \dots \\ 1 & 2 & \dots & n \end{pmatrix}
$$

*Solution:* All rows are the same $\implies rk(A)=1 \implies \dim  \ker (A)=n-1$. This gives the eigenvalue $\lambda=0$ of multiplicity at least $n-1$. The last eigenvalue is found from the trace: $\lambda_{n}=tr(A)=\frac{n(n+1)2}{}$.  

**Example 2 (Filled matrix):**  

$V=\mathbb{R}^{2025}$, $\varphi(x)=Ax$, where $A$ is a $2025 \times2025$ matrix with the number $2026$ on the main diagonal and $2025$ off it.  

*Solution:* The matrix can be written as $A=E+B$, where $B$ is the matrix all of whose entries equal $2025$. The eigenvalues of $A$ are the eigenvalues of $B$ shifted by $+1$. The matrix $B$ has rank $1$, so its spectrum consists of $0$ (of multiplicity $2024$) and $tr(B)={2025}^{2}$ (of multiplicity $1$). Therefore, the spectrum of $A$:  

- $\lambda_{1}=1$ (of multiplicity $2024$)

- $\lambda_{2}={2025}^{2}+1$ (of multiplicity $1$)

---

**Problem 6. Difference equations (recurrences) via matrices**  

**Condition:** Let $x_{0}=1,x_{1}=0$, and $x_{n+1}=3x_{n}-2x_{n-1}$ for $n \geq1$. Find an explicit formula for $x_{n}$.  

**Method of solution:**  

Write the recurrence in matrix form via the state vector $V_{n}=\begin{pmatrix} x_{n} \\ x_{n+1}\end{pmatrix}$:  

$$
V_{n+1}=AV_{n},\text{ where } A=\begin{pmatrix}0 & 1 \\ -2 & 3 \end{pmatrix}
$$

Then $V_{n}=A^{n} V_{0}$. To find $A^{n}$, the matrix $A$ is reduced to diagonal form.  

---

**Problem 7. The spectrum of differentiation and shift operators**  

**Example 1 (Nilpotent operator):**  

$\varphi:\mathbb{R}_{\leq n}[x]\to \mathbb{R}_{\leq n}[x],\varphi(f)=f^{′}$  

*Solution:* The operator is nilpotent of degree $n+1$: $\varphi^{n+1}(f)=0 \implies \lambda^{n+1} f=0 \implies \lambda=0$. The only eigenvalue is $\lambda=0$.  

**Example 2 (Space of trigonometric functions):**  

Given the space $V=\langle1,cosx,sinx,\dots,cosnx,sinnx \rangle \subset C^{1}(\mathbb{R})$. Find $\dim V$.  

**Idea:** Obtain a lower bound on the dimension by finding the eigenvalues of the derivative operator (or of the second derivative). The bound gives $2n+1$, which coincides exactly with the number of generating vectors.  

**Hint:** If sines and cosines appear in the problem, it is useful to introduce the first-derivative operator (to pass from sines to cosines) or the second-derivative operator (to preserve the sign of the functions by using their periodicity).

---

**Problem 8. Differential equations via the matrix exponential**  

**Condition:** Find a function $x(t)$ satisfying the equation $x^{″}-4x^{′}+3x=0$ with $x(0)=0,x^{′}(0)=1$.  

**Idea of passing to a linear system:**  

Introduce $y=x^{′}$. The equation reduces to a first-order system:  

$$
\{\begin{matrix} x^{′}=y \\ y^{′}=-3x+4y \end{matrix}\implies{\begin{pmatrix} x \\ y \end{pmatrix}}^{′}=\begin{pmatrix}0 & 1 \\ -3 & 4 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix}
$$

The solution is expressed via the exponential of the matrix $A=\begin{pmatrix}0 & 1 \\ -3 & 4 \end{pmatrix}$:  

$$
\begin{pmatrix} x(t) \\ y(t)\end{pmatrix}=e^{At}\begin{pmatrix} x(0) \\ y(0)\end{pmatrix}
$$

  

---

**Problem 9. Finding the spectrum of a complicated operator**  

**Condition:** Let the operator $\varphi:\mathbb{R}[x]_{\leq n}\to \mathbb{R}[x]_{\leq n}$ be given by the formula:  

$$
\varphi(p(x))=x^{2}\cdot(p(x-1)-p(x+1))^{′}
$$

Find $\mathrm{Spec}(\varphi)$, and also the algebraic and geometric multiplicities for all $\lambda \in \mathrm{Spec}(\varphi)$.

# Sesquilinear forms

**Definition:** A mapping $\beta:V \times V \to \mathbb{C}$ is called sesquilinear if the following properties hold:  

1. $\beta(v_{1}+v_{2},u)=\beta(v_{1},u)+\beta(v_{2},u)$, for any $v_{1},v_{2},u \in V$.  

2. $\beta(\lambda v,u)=\bar{\lambda}\beta(v,u)$, for any $v,u \in V$ and $\lambda \in \mathbb{C}$.  

3. $\beta(v,u_{1}+u_{2})=\beta(v,u_{1})+\beta(v,u_{2})$, for any $v,u_{1},u_{2}\in V$.  

4. $\beta(v,\lambda u)=\lambda \beta(v,u)$, for any $v,u \in V$ and $\lambda \in \mathbb{C}$.

$$
\beta(v,w)={\bar{[x]}}^{T} B[w],\text{ where } B_{ij}=\beta(e_{i},e_{j})
$$

 

- that is, linearity in the second argument and complex conjugation in the first

- it is determined by its values on the basis vectors

- we construct it on a pair of identical spaces, so as to define the Hermitian form and the quadratic form properly

[def] **Hermitian adjoint matrix**  

Define $A^{*}={\bar{A}}^{t}$ and call the matrix $A^{*}$ the Hermitian adjoint of the matrix $A$.

[def] **Change of basis**  

Let $\beta:V \times V \to \mathbb{C}$ be a sesquilinear form, e and e' bases of V, C the change-of-basis matrix: $e^{′}=eC$, B the matrix of $\beta$ in the basis e, B' the matrix of $\beta$ in the basis e'. Then 

$$
B^{′}=C^{*} BC
$$

**Idea of the proof:** the main thing to remember is that $[x]_{e}=C[x]_{e^{′}}$ and $\beta(x,y)={\bar{[x]_{e}}}^{T} B[y]_{e^{′}}$; the rest is just substitution

### Hermitian forms

[def] **Hermitian form**  

Let $\beta:V \times V \to \mathbb{C}$ be a sesquilinear form.  

$\beta$ is called Hermitian if 

$$
\beta(v,u)=\bar{\beta(u,v)} \text{ for all } v,u \in V
$$

- the complex analogue of a symmetric bilinear form

[def] **Hermitian matrix**  

A matrix A is called **Hermitian** if 

$$
A^{*}=A
$$

**Criterion for a sesquilinear form to be Hermitian**  

A sesquilinear form $\beta$ is Hermitian $\iff$ in any basis its matrix is **Hermitian**

**Idea of the proof:** use the relation between the form and its matrix, and also ${\bar{[x]}}^{T} B[y]=\bar{{\bar{[y]}}^{T} B[x]}$

- From a Hermitian form one can, in the same way as from a bilinear form, construct a quadratic form, and moreover it takes only real values

[def] **Trace of a Hermitian adjoint matrix**  

$$
\bar{tr(X)}=tr(X^{*})
$$

[def] **Polarization identity for a Hermitian form**  

$\beta$ is a Hermitian form, $Q_{\beta}(v)=\beta(v,v)$ is the associated quadratic form. Then  

$$
\beta(u,v)=\frac{1}{4}(Q_{\beta}(u+v))-Q_{\beta}(u-v)-iQ_{\beta}(u+iv)+iQ_{\beta}(u-iv))
$$

**Idea of the proof:** expand the right-hand side by linearity

[def] **Positive definite Hermitian form**  

A Hermitian form $\beta$ is called positive definite if $Q_{\beta}(v)>0$ for every nonzero $v \in V$.

[def] **Hermitian inner product**  

Let $\beta:V \times V \to \mathbb{C}$ be a sesquilinear form.  

$\beta$ is called a **Hermitian inner product** if:  

1. $\beta$ is Hermitian  

2. $\beta$ is positive definite

[def] **Hermitian space**  

A space $V$ over the field $\mathbb{C}$ together with a Hermitian inner product is called a Hermitian space.

### Adjoint and normal operators

[def] **Adjoint operator**  

There exists a unique linear mapping $\varphi^{*}:U \to V$ such that 

$$
(\varphi v,u)=(v,\varphi^{*} u)
$$

 for any $v \in V$ and $u \in U$. The mapping $\varphi^{*}$ is called the adjoint of $\varphi$.

In an orthonormal basis the matrix of the adjoint operator is obtained from the matrix of the original operator by transposition (in the Euclidean case) or by Hermitian conjugation (in the Hermitian case)

**Idea of the proof:** define the adjoint operator by its matrix $A^{*}$ in an ONB, recall that the inner product has become the standard one, and check the adjoint relation by substitution

[def] **Self-adjoint / Hermitian operator**  

An operator $\varphi$ is called self-adjoint (in the Euclidean case) or Hermitian (in the Hermitian case) if 

$$
\varphi=\varphi^{*}
$$

[def] **Normal operator**  

An operator $\varphi$ is called normal if it commutes with its adjoint operator: 

$$
\varphi \varphi^{*}=\varphi^{*}\varphi
$$

**Criterion for normality of an operator via the norm**  

$$
\phi \text{ is normal}\iff||\phi v||=||\phi^{*} v||\forall v \in V
$$

**Criterion for normality of an operator via the kernel or the image**  

The operator $\phi$ is normal if and only if at least one of the following two holds:

- $\ker \phi=\ker \phi^{*}$

- $Im \phi=Im \phi^{*}$

**Decomposition of the space as a direct sum of the kernel and the image of a normal operator**  

$\phi \in End(V)$ is a normal operator  

$$
V=\ker \phi \oplus Im \phi \text{ and } \ker \phi \perp Im \phi
$$

[def] **Normality of the operator $\phi-\lambda \mathrm{id}$**  

Let $\phi$ be a normal operator, then 

$$
\forall \lambda \in \mathbb{C}\ \phi-\lambda \mathrm{id} \text{ is normal}
$$

**Eigenvalues of the adjoint operator**  

If $\phi$ is normal, then 

$$
\phi v=\lambda v \iff \phi^{*} v=\bar{\lambda} v \forall v \in V,\lambda \in \mathbb{C}
$$

 

[def] **Decomposition of a normal operator into real and imaginary parts**  

The operator $\phi$ is normal if and only if there exist two commuting self-adjoint operators $A,B$ such that 

$$
\phi=A+iB
$$

**Idea of the proof:** $A:=\frac{\phi+\phi^{*}2}{} B:=\frac{\phi-\phi^{*}2i}{}$

[def] **Orthogonality of the eigenspaces of a normal operator**  

Let $\phi \in End(V)$ be a normal operator, and let $\lambda \neq \mu$ be its eigenvalues.  

Then 

$$
v \in E_{\phi}(\lambda),w \in E_{\phi}(\mu)(v,w)=0
$$

**Idea of the proof:** express $(\phi v,w)$ in two ways and subtract them

[def] **Diagonalizability of a normal operator**  

Every normal operator is diagonalizable over $\mathbb{C}$

### Problems

**Problem 1. An orthonormal basis of eigenvectors of a self-adjoint operator**  

**Condition:** Find an orthonormal basis of eigenvectors for the self-adjoint operator $\varphi:\mathbb{C}^{2}\to \mathbb{C}^{2}$ (with respect to the standard Hermitian inner product) given in the standard basis by the matrix:  

$$
A=\begin{pmatrix}2 & 1+i \\ 1-i & 2 \end{pmatrix}
$$

**Idea:** the eigenspaces of a self-adjoint operator are orthogonal

---

**Problem 2. Criterion for a normal operator to be skew-Hermitian**  

**Condition:** Let $V$ be a complex Hermitian space and let $\varphi \in End(V)$ be a normal operator. Prove that $\varphi^{*}=-\varphi$ if and only if all eigenvalues of $\varphi$ are purely imaginary.

**Method of solution:**  

- **Using the spectral theorem:** Since $\varphi$ is normal, it is unitarily diagonalizable: there exists a unitary matrix $U$ such that $U^{*} AU=\Lambda$, where $\Lambda=diag(\lambda_{1},\dots,\lambda_{n})$

- **Relation between the adjoint and the spectrum:** In a unitary basis the matrix of the adjoint operator is $\Lambda^{*}=diag({¯^{\lambda}}_{1},\dots,{¯^{\lambda}}_{n})$. The condition $\varphi^{*}=-\varphi$ is equivalent to the matrix equality $\Lambda^{*}=-\Lambda$, that is, ${¯^{\lambda}}_{k}=-\lambda_{k}$ for all $k$.

---

**Problem 3. A unique eigenvalue of a normal operator**  

**Condition:** Let $\varphi$ be a normal operator and suppose $\varphi$ has exactly one eigenvalue $\lambda \in \mathbb{C}$. Prove that $\varphi=\lambda \cdot \mathrm{id}$.

**Method of solution:**  

- **Diagonalization:** Since $\varphi$ is normal, it is similar to a diagonal matrix of its eigenvalues. If there is only one eigenvalue ($\lambda$), then the diagonal form has the form $\Lambda=\lambda I$.

- **Uniqueness of the representation:** The matrix of the operator in any basis is computed as $A=U \Lambda U^{*}=U(\lambda I)U^{*}=\lambda(UU^{*})=\lambda I$. Thus the operator coincides with multiplication by the scalar $\lambda$ independently of the choice of basis.

---

**Problem 4. Self-adjointness and idempotence of powers of a normal operator**  

**Condition:** Let $V$ be a complex Hermitian space and let $\varphi \in End(V)$ be a normal operator such that $\varphi^{9}=\varphi^{8}$. Prove that $\varphi$ is self-adjoint and $\varphi^{2}=\varphi$.

**Solution:**  

- **Passing to eigenvalues:** From the condition $\varphi^{9}=\varphi^{8}$ it follows that for any eigenvalue $\lambda$ one has $\lambda^{9}=\lambda^{8}$, that is, $\lambda^{8}(\lambda-1)=0$. Hence $\lambda \in \{0,1 \}$.

- **Proof of self-adjointness:** All eigenvalues ($0$ and $1$) are real. A normal operator with real spectrum is always self-adjoint (since $A=U \Lambda U^{*}$ and $\Lambda=\Lambda^{*}\Rightarrow A=A^{*}$)

- **Proof of idempotence:** Since $\lambda \in \{0,1 \}$, one has $\lambda^{2}=\lambda$ for all eigenvalues. Therefore $\Lambda^{2}=\Lambda$, and hence $A^{2}=U \Lambda^{2} U^{*}=U \Lambda U^{*}=A$, that is, $\varphi^{2}=\varphi$.

---

### Self-adjoint operator

**Criterion for an operator to be self-adjoint**  

An operator is self-adjoint if and only if its matrix in an ONB is Hermitian

[def] **Reality of the spectrum of a Hermitian operator**  

All eigenvalues of a Hermitian operator are real

[def] **Invariance of the orthogonal complement for a self-adjoint operator**  

Let $\phi$ be a self-adjoint operator. $U \subseteq V$ is a $\phi$-invariant subspace.  

Then $U^{\perp}$ is a $\phi$-invariant subspace.

[def] **Self-adjointness of an orthogonal projection**  

Every orthogonal projection is self-adjoint

[def] **Decomposition of a self-adjoint operator via orthogonal projections**  

A self-adjoint operator is represented as a sum of orthogonal projections onto its eigenspaces, which are orthogonal by the spectral theorem.

### Orthogonal / unitary operator

[def] **Orthogonal / unitary operator**  

An operator $\varphi$ is called orthogonal (in the Euclidean case) or unitary (in the Hermitian case) if it preserves the inner product: 

$$
(\varphi u,\varphi v)=(u,v) \text{ for all } u,v \in V
$$

[def] **Unitary matrix**  

A matrix A is called **unitary** if 

$$
A^{*} A=E
$$

[def] **Isometry of a Euclidean space**  

A linear operator $\varphi:V \to V$ is called an isometry if it preserves lengths: 

$$
\|\varphi(v)\|=\|v \|\forall v \in V
$$

**Equivalent definitions of an orthogonal operator:**  

Let $\phi \in End(V)$ be an operator, A its matrix in an ONB; then the following conditions are equivalent:

- $\phi$ is an isometry: $||\phi(v)||=||v||\forall v \in V$

- $\phi$ is orthogonal: $\phi^{*}\phi=id$

- $(\phi(x),\phi(y))=(x,y)\forall x,y \in V$

- $A^{*} A=E$

[def] **On the eigenvalues of a unitary operator**  

If a unitary or orthogonal operator has an eigenvalue $\lambda$, then 

$$
|\lambda|=1
$$

That is, they all lie on the circle of radius 1.  

And in the Euclidean case there are only two possibilities: 1 and -1

**Classification of orthogonal operators in the plane:**  

In the plane an orthogonal operator can be of exactly two kinds:  

$\begin{pmatrix} cos \alpha & -sin \alpha \\ sin \alpha & cos \alpha \end{pmatrix}$ and $\begin{pmatrix} cos \alpha & sin \alpha \\ sin \alpha & -cos \alpha \end{pmatrix}$ - a rotation and a reflection, respectively

**Classification of orthogonal operators in a Euclidean space:**  

Let V be a Euclidean space, $\phi \in End(V)$ an orthogonal operator.  

Then there exists an orthonormal basis in which the matrix of $\phi$ has block-diagonal form, where each of the blocks has one of the following forms:  

$(1),(-1),\begin{pmatrix} cos \alpha_{i} & -sin \alpha_{i} \\ sin \alpha_{i} & cos \alpha_{i}\end{pmatrix}$

**Idea of the proof:** while there is a real spectrum, we inductively split into a direct sum of the span of an eigenvector and its orthogonal complement; these spaces are invariant, and then there remain two-dimensional $\phi$-invariant spaces with empty real spectrum, on which the operator is a rotation

[def] **Description of transitions between orthonormal bases**  

**Statement:** Let V be a Euclidean space, and let E and E' be orthonormal bases  

Then the change-of-basis matrix between them is orthogonal, and the converse is also true.

### Problems

**Problem 1. Preservation of orthonormality by a unitary operator**  

**Condition:** Let $(e_{1},\dots,e_{n})$ be an orthonormal basis of the space $V$, and let $\varphi$ be an orthogonal (or unitary) operator. Prove that the collection $(\varphi e_{1},\dots,\varphi e_{n})$ is also an orthonormal basis of the space $V$.

**Solution:**  

- **Definition of unitarity:** An operator $\varphi$ is called unitary (orthogonal) if it preserves the inner product: $\langle \varphi x,\varphi y \rangle=\langle x,y \rangle$ for any $x,y \in V$.

- **Checking orthonormality:** Substitute the basis vectors into the definition of preservation of the inner product. Since $\langle e_{i},e_{j}\rangle=\delta_{ij}$, one has $\langle \varphi e_{i},\varphi e_{j}\rangle=\delta_{ij}$. This means that the new vectors are pairwise orthogonal and have unit length.

### QR decomposition

This is a decomposition of a matrix into a product of a unitary (orthogonal) matrix Q and an upper-triangular matrix R

As the columns of the matrix Q we put the columns of the original matrix orthonormalized by Gram–Schmidt, and we obtain a unitary matrix, i.e. $QQ^{T}=E$  

Then $A=QR \implies Q^{T} A=Q^{T} QR \implies Q^{T} A=R$ - that is, the $ij$ entry of the matrix R is the inner product of row i of Q with column j of A, which we found in the course of Gram–Schmidt

**Problem**  

Find the QR decomposition of the matrix $A=\begin{pmatrix}1 & 2 & 1 \\ 0 & 1 & -4 \\ 0 & 3 & 2 \end{pmatrix}$, where $Q$ is an orthogonal (unitary) matrix and $R$ is upper triangular.

### Positive operators

[def] **Positive operator**  

An operator $\varphi \in End(V)$ is called positive if it:  

1. is self-adjoint  

2. $(\varphi v,v)\geq0$ for all $v \in V$.

[def] **Nonnegativity of the eigenvalues**  

All eigenvalues of a positive operator are nonnegative  

**Idea of the proof:** v is an eigenvector, $(\phi v,v)\geq0$ $\lambda(v,v)=\phi(v,v)$

**Positivity of the operator $\phi^{*}\phi$:**  

$\phi \in End(V)$ is an arbitrary operator. Then the operator $\phi^{*}\phi$ is positive

**Idea of the proof:** $(\phi^{*}\phi v,v)=(\phi v,\phi v)=||\phi v||^{2}$ 

[def] **Representation of a positive operator in the form $\psi^{*}\psi$**  

Let $\phi$ be a positive operator. Then there exists a unique positive operator $\psi$ such that 

$$
\phi=\psi^{*}\psi
$$

**Idea of the proof:** define $\psi=\sqrt{√\phi}$ as  $\sqrt{√\phi} e_{i}=\sqrt{√\lambda_{i}} e_{i}$  on an ONB of eigenvectors

[def] **How to specify a positive operator**  

The matrix $B=A^{*} A$ defines a positive operator, that is, all its eigenvalues are nonnegative  

This is related to how we define the standard Hermitian inner product
