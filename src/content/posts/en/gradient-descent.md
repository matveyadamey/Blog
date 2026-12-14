---
title: "Gradient Descent from Scratch"
date: 2025-08-23
excerpt: "From the analytical solution of linear regression to gradient descent, the learning rate, and SGD."
cover: 1787075571.png
---

## Introduction

Hey everyone! Today we'll talk about gradient descent — one of the key algorithms in machine learning and optimization. It is used to find a local minimum of the loss function by iteratively moving in the direction opposite the gradient of the function.
In machine learning it is used to reduce the model's error - to train it.
To make it clear what we are actually optimizing, let's look at how this algorithm is applied to linear regression.

## A Quick Look at Linear Regression

**Linear regression** — this is a simple and popular machine learning method for regression tasks (predicting a numeric value).

The algorithm finds a straight line (in the case of one variable) or a hyperplane (in the multidimensional case) that best describes the relationship between the features (inputs) and the target variable (output).

![illustration](https://i5.imageban.ru/out/2025/08/23/f15ef4e35e45a40c93d6d1e47974189e.png)

**Linear regression equation**:

$$y=w_0​+w_1​x_1​+w_2​x_2​+⋯+w_n​x_n​$$

where:
- y — the predicted value,
- xi​ — the input features,
- wi​ — the weights (coefficients),
- w0​ — the bias (intercept),


The algorithm selects the weights w , to minimize the **mean squared error (MSE) **between the predictions and the actual values:

 Error formula (loss function):

$$L(\mathbf{w}) = \frac{1}{n} \sum_{i=1}^{n} (y_i - \hat{y}_i)^2 = \frac{1}{n} \sum_{i=1}^{n} (y_i - \mathbf{w}^T \mathbf{x}_i)^2$$

where:

- n - the number of observations
- $y_i$ - the correct answer for the current observation
- $\hat{y}_i$ - the model's answer

In matrix form:

$$L(\mathbf{w}) = (\mathbf{y} - \mathbf{Xw})^T (\mathbf{y} - \mathbf{Xw})$$

(here we temporarily ignore the factor 1/n, since it does not affect the location of the minimum)

2. Let's expand the square:

$$L(\mathbf{w}) = \mathbf{y}^T \mathbf{y} - 2\mathbf{w}^T \mathbf{X}^T \mathbf{y} + \mathbf{w}^T \mathbf{X}^T \mathbf{Xw}$$

3. Let's take the derivative with respect to w:

$$\frac{\partial L}{\partial \mathbf{w}} = -2\mathbf{X}^T \mathbf{y} + 2\mathbf{X}^T \mathbf{Xw}$$

4. Let's set the derivative equal to zero (the minimum condition) and divide by 2:

$$\mathbf{X}^T \mathbf{Xw} = \mathbf{X}^T \mathbf{y}$$

5. Let's solve for w:

$$\mathbf{w} = (\mathbf{X}^T \mathbf{X})^{-1} \mathbf{X}^T \mathbf{y}$$

We obtained the **analytical solution **of linear regression.

## The Problem with the Analytical Solution

### Singularity

The inverse matrix $ (\mathbf{X}^T\mathbf{X})^{-1}$ exists only if $\mathbf{X}^T\mathbf{X}$ is nonsingular, otherwise the algorithm simply will not work.

The matrix can be singular if:
- The features are linearly dependent (for example, one feature — the sum of two others)

The number of features d is greater than the number of samples n (for nn the matrix\mathbf{X}^T\mathbf{X}will have rank ≤n<d , and therefore it is singular)
The data contains duplicate columns
Even if the matrix is nearly singular, this can lead to a problem with numerical stability - a high sensitivity of the solution to small changes in the data.

In practice this can either be caught at the preliminary analysis stage, or fixed by using regularization (more on that some day)

![Comparison of the weights before and after applying regularization](b98639ccbbd6e4ceb65989aad1126ca1.png)

When the correlation between two features is about 0.99, the spread of the weights across several runs without regularization is very high.

### Poor Asymptotics
With a large number of features, computing the inverse matrix is expensive
Inverting the matrix takes O(d^3) operations, where d is the number of features
Matrix multiplication — O(nd^2), n is the number of observations
The topic is covered in more detail ![here](https://en.wikipedia.org/wiki/Computational_complexity_of_mathematical_operations)

With a large number of features d (for example, d>10^5) computing the inverse matrix becomes very expensive.

If d=10^5 , then d^3=10^15 operations — this is impractical even on powerful computers. 

![Growth of training time as the number of features increases](https://i7.imageban.ru/out/2025/08/23/6006de5e9ff7857e829512182dcca67b.png)

The plot was built with 15000 rows, to exclude the effect of singularity.

There are [ways to optimize the matrix inversion algorithm](https://en.wikipedia.org/wiki/Invertible_matrix#Methods_of_matrix_inversion), but they do not make a radical difference

![](https://i4.imageban.ru/out/2025/08/23/63826f1a10c571fe2bb3f56b054ae62b.png)

## Moving to Gradient Descent. The Essence of the Algorithm

Numerical methods come to the rescue. 
The main idea - it is better to converge to a local minimum than to converge nowhere.
And that is the essence of gradient descent - we are not looking for the global minimum of the function, but for a local one, which is much easier to do (in most cases this is the only thing possible).
Let's imagine the situation. 

You are standing on top of a mountain and you need to get down. There is fog all around, you cannot see anything. How do you choose a route? 

Intuition suggests: to get down as fast as possible, you should go where the slope is steepest. 

How do you determine the steepness of a slope mathematically? In the plane it is simply the angle of the tangent - the derivative. If the steepness in each direction is given by the derivative, then what is the steepness over all directions? An illustration will help:

![Gradient of a function](https://i7.imageban.ru/out/2025/08/23/366968afabc1b2bcf77e3e5d32c6a07b.jpg)

The answer - it's the gradient - a vector whose coordinates are the partial derivatives. Since the function we are optimizing is the loss function, the derivatives are naturally taken with respect to the model's weights.

Since the derivative shows the rate of GROWTH of the function, and we need it to decrease, we will move in the direction opposite the gradient.

Then the first step of our algorithm is to figure out which point we are at and "feel out the steepest slope" - find the gradient at that point. 
For an example, let's take the function f(x) = x ^ 2. Its derivative is 2x.

```python
def f(x):
    return x ** 2
def grad_f(x):
    return 2 * x

```

Now we need to choose a starting point (how?). For now let's take one at random, x = 3. 
The derivative at this point is 2 * 3 = 6 -> the function increases in a neighborhood of this point.
That is, if we increase the argument a little more, the value of the function will increase too. We need the opposite. So we will go in the opposite direction.

What do you do once you know where to go? Start going, of course!

The second step - take a step (lol) in the direction opposite the direction of the gradient. The remaining question - how long is this step? we'll discuss it a bit later

```python
x -= grad_f(x)
print(x, f(x))

```

And so, in theory, we moved one step closer to the minimum.
But there is a catch - if you look at the value of the function, you can see that we "jumped over" the extremum!

![Too large a step](b98639ccbbd6e4ceb65989aad1126ca1.png)

That is, our step was too large. Let's reduce it, for example, to 0.8. 

![And now the step is good](https://i7.imageban.ru/out/2025/08/23/4c3eff3d0d782531cf4cbca64f6111fb.png)

Yay! We got out of the cycle.
We repeat the process until we reach the "lowland".

The question again - how do we tell that we have reached our destination? 
The answer seems obvious - the gradient (by analogy with the derivative) is equal to zero at an extremum. 
But recall the situation with the step: if it is not small enough, the algorithm will jump around the extremum forever and never finish. So let's say that we do not need the extremum itself, just to be close enough. And when the algorithm lands in a given neighborhood of the extremum, it will stop.

```python
step = 0.8
eps = 0.1 #neighborhood
while True:
    x -= step * grad_f(x)
    print(x, f(x))
    if -eps <= f(x) <= eps:
        break

```

![Stopping condition](https://i2.imageban.ru/out/2025/08/23/0519ce2a61a3ffae13fcc73e0013c62b.png)

For the demonstration I set the neighborhood to +-1 and the starting point to 8.
As you can see, as soon as the value of the function started approaching zero, the algorithm stopped.

So, the algorithm in short:
1. choose a starting point
2. compute the gradient there
3. take a step in the direction of the antigradient
4. repeat steps 2-3 until the stopping condition is met

## Training Linear Regression with Gradient Descent

Now let's take the linear regression loss function as our function and try to train it.
Fortunately, we can find the gradient of mse explicitly.

```python
# Data
X = np.array([[1, 1], [1, 2], [1, 3]])
y = np.array([1, 2, 3])
# Parameters
w = np.array([0.0, 0.0])
step = 0.01
eps = 0.001
# Loss function and gradient
def loss():
 return np.mean((X @ w - y)**2)
def grad():
 return 2 * X.T @ (X @ w - y) / len(y)
# Gradient descent
while True:
 w -= step * grad()
 print(w, loss())
 if abs(loss()) < eps:
 break

```

![Model predictions](https://i4.imageban.ru/out/2025/08/23/423d7ef3ca88192fcc94d4f9998097c6.png)

## Learning rate

Let's talk in more detail about the gradient descent step, in English - the learning rate.

Why is it important to choose the step correctly?
As we already found out, if the step is too large, the algorithm will jump over the extremum or even diverge.
And if it is too small, the accuracy will of course be good, but the speed will drop a lot. There is also a chance of getting stuck in a small local minimum.

![Effect of the lr on convergence](https://i7.imageban.ru/out/2025/08/23/220ceeed243f1d2e3945e4cccd498ad0.png)

In principle, you can simply pick a decent learning rate by hand through trial and error. 
Or you can make it change while the algorithm is running.
Such algorithms are called a learning rate sheduler.
Here are the main ones:
1.**Step Decay**

The step decreases at fixed moments (in the example - every iteration).

```python
def step_lr_scheduler(epoch, lr_init, gamma=0.5, step_size=1):
 return lr_init * (gamma ** (epoch // step_size))

```

**lr_init**- the initial learning rate

**step_size**- the number of iterations between lr changes

**gamma**- some multiplier

![Step decay](https://i2.imageban.ru/out/2025/08/23/39a8cc8b3afca2417b3b6090434b5105.png)

2.**Exponential Decay**

Continuous exponential decrease.

```python
def exp_lr_scheduler(epoch, lr_init, gamma=0.95):
 return lr_init * (gamma ** epoch)

```

![Exponential decay](https://i6.imageban.ru/out/2025/08/23/2b127ab4bc1c2154a0fd882ba772bb1d.png)

**3. ReduceLROnPlateau**

Decreases the step when the function stops decreasing

```python
def reduce_lr_on_plateau(current_lr, losses, factor=0.5, patience=5, min_lr=1e-6, threshold=1e-4):
    if len(losses) > patience:
        # Minimum loss among the last (patience + 1) values, excluding the last one
        recent_min = min(losses[-patience-1:-1])
        current_loss = losses[-1]
        # If there is no improvement — lower the LR
        if current_loss >= recent_min - threshold:
            current_lr = max(current_lr * factor, min_lr)
    return current_lr

```

**current_lr**: the current learning rate

**losses:**history of the function's values

**factor**: the reduction multiplier (for example, 0.5)

**patience**: the number of epochs without improvement

**min_lr**: the minimum allowed lr

**threshold**: the minimum meaningful improvement (absolute)

![ReduceLROnPlateau](https://i4.imageban.ru/out/2025/08/23/b81f02c1252b7805c49592dc3edcafcd.png)

There are a great many such methods, you can read about them [here](https://docs.pytorch.org/docs/stable/generated/torch.optim.lr_scheduler.LRScheduler.html)

In more complex modifications of gradient descent there are more interesting approaches, for example Adam **adaptively adjusts the learning rate for each parameter**. Instead of using a single fixed learning rate for all the weights in the network, Adam computes an individual rate that is adjusted as training proceeds.

## Choosing the Starting Point

As I already mentioned, gradient descent finds local minima. But how do we still find, if not the global one, then at least one closer to it? Let's figure out why we end up in a local minimum. One of the reasons - a small step, and we have already discussed it.

And here is an illustration of the second one:

![The problem of choosing the starting point](6e526e30fa6e94455a90f4d38f7bdd22.png)

As you can see, where the algorithm ends up converging depends heavily on the starting point. So, to raise the chance of landing in a "good" extremum, you can try several starting points. This algorithm is called **multi-start**.

## Problems with the Algorithm

Classical gradient descent has many problems, some of which we have already discussed:

- **Slow convergence**— especially on ravine-like or ill-conditioned functions.
- **Sensitivity to the learning rate**— too large a step causes divergence, too small a step — slows down training.
- **Difficulties with local minima and saddle points**— it can get stuck, despite a zero gradient.
- **High computational cost**— every iteration requires processing **all the training data**, which is impractical for large volumes of data.

Hence the need for stochastic gradient descent (SGD), or the mini-batch version.

## Stochastic Gradient Descent

Since computing the gradient over the whole dataset takes a long time, let's try computing it either on a small part (a batch) or on a single example.
When we compute the gradient on a single example, this modification is called **stochastic gradient descent**

```python
for epoch in range(epochs):
    epoch_loss = 0.0
    # Shuffle the data every epoch
    indices = np.random.permutation(n_samples)
    for i in indices:
        # Take one example
        x_i = X[i]
        y_i = y[i]
        # Prediction
        pred = w * x_i + b
        # Compute the gradients (partial derivatives of the MSE)
        dw = 2 * (pred - y_i) * x_i  # gradient with respect to w
        db = 2 * (pred - y_i)        # gradient with respect to b
        # Update the parameters
        w -= learning_rate * dw
        b -= learning_rate * db

```

![SGD loss plot](https://i4.imageban.ru/out/2025/08/23/898cc9046768fb2642e375144e86f745.png)

Learning rate = 0.17
As we can see, sgd is quite unstable. However, decreasing the lr improves the situation.

![SGD with a small lr](https://i6.imageban.ru/out/2025/08/23/7bc95466064e45845d9406bd21b142dc.png)

Learning rate = 0.1

Computing the gradient not on a single example, but on a mini-batch, also helps with stability:

```python
batch_size = 16
# Mini-batch SGD
for epoch in range(epochs):
 epoch_loss = 0.0
 # Shuffle the data
 indices = np.random.permutation(n_samples)
 # Split into batches
 for start in range(0, n_samples, batch_size):
 end = min(start + batch_size, n_samples)
 batch_indices = indices[start:end]
 X_batch = X[batch_indices]
 y_batch = y[batch_indices]
 # Predictions for the batch
 preds = w * X_batch + b
 errors = preds - y_batch
 # Compute the mean gradients over the batch
 dw = 2 * np.mean(errors * X_batch) # gradient with respect to w
 db = 2 * np.mean(errors) # gradient with respect to b
 # Update the parameters
 w -= learning_rate * dw
 b -= learning_rate * db

```

![Mini-batch SGD](https://i5.imageban.ru/out/2025/08/23/cb0bdd12e804bef94ced32fb16ad4bef.png)

If the instability persists and the batch size cannot be increased, you can try the following idea:
start with a small batch size (or even with a single example) and increase it during training according to some monotonically increasing function.

```python
def get_batch_size(epoch, total_epochs, initial=1, max_size=32):
 return max(1, int(initial + (max_size - initial) * (epoch / total_epochs)))
# Initialization
w, b = 0.0, 0.0
learning_rate = 0.05
epochs = 100
for epoch in range(epochs):
 current_batch_size = get_batch_size(epoch, epochs, initial=1, max_size=32)
 indices = np.random.permutation(n_samples)
 for start in range(0, n_samples, current_batch_size):
 end = min(start + current_batch_size, n_samples)
 batch_idx = indices[start:end]
 X_b, y_b = X[batch_idx], y[batch_idx]
 pred = w * X_b + b
 error = pred - y_b
 dw = 2 * np.mean(error * X_b)
 db = 2 * np.mean(error)
 w -= learning_rate * dw
 b -= learning_rate * db

```

## Conclusion

Well, that's all, write feedback on tg: @Matveus26, I'll be really waiting)

See you next time 👋
