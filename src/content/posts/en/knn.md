---
title: "kNN from scratch"
date: 2025-07-27
excerpt: "The compactness hypothesis, metrics, weighted kNN, and a comparison with sklearn — without ready-made libraries."
cover: 1787046013.png
---

## Introduction

Hi everyone! I recently got the idea to write a series of articles for my Telegram channel, in each of which I'll talk about my experience writing a particular machine learning algorithm without using specialized libraries in Python.

I have articles planned on the following algorithms:

- Knn
- Gradient descent and its modifications
- Linear regression
- Logistic regression
- Decision tree
- Gradient boosting

This will last a veeery long time, so I won't plan any further ahead for now. 

I'll try to bring each algorithm up to the level implemented in the Sklearn library. And I'll check that in competitions on Kaggle.

Hope I've got you interested, let's get started.

Today's topic - the kNN algorithm. This article will come out in two parts. The first will have everything you need to write a full-fledged kNN from scratch, and in the second we'll dive into more interesting "research" things.

## What is knn?

This is a machine learning algorithm based on a simple assumption - the **compactness hypothesis**. 

> It says - if objects are similar in their features, then the value of the target variable will be similar for them too.

In folk terms: *"Tell me who your friend is, and I'll tell you who you are."*

![Sample](https://i.postimg.cc/CKFPkrx0/image.png)

To make it clearer, let's look at the picture. The axes show the values of an object's two features, and color marks its class. Here you can see that objects located next to each other are very similar to one another. For a sample like this, Knn will work great.

## How does model training happen?

This stage is very simple.

The coordinates of the points and the values of the target variable come in as input.

In code it looks like this:

```python
def fit(self, points, labels):
 self.points = points
 self.labels = labels

```

I.e., we simply save our sample. This process is called **lazy learning**.

## Prediction

Here things are more interesting.

In broad strokes, the algorithm looks like this:

- We get a new object
- We compute the distance from it to all objects in the sample (we'll discuss exactly how later)
- We sort the objects by distance
- We take the k nearest (i.e. those with the smallest distance). K is chosen on your own
- For classification we take the most popular class among them

In short, in the form of a formula: 

$$a(x) = \arg \max_{y \in Y} \sum_{i=1}^{k} [y(i) = y]$$

Let's take it apart in order, since this notation will come in handy in many other places.

**$\arg \max_{y \in Y}$** - this means: choose a value of y from the set Y at which the expression on the right is maximized. That is, we go over all possible classes y and choose the one that gives the largest value of the sum.

**$\sum_{i=1}^{k}$** - this is the sum from i=1 to k. That is, we add up k terms — by the number of elements.

**$[y(i)=y]$** - these are Iverson brackets: the expression in square brackets equals 1 if the condition is true, and 0 if it is false.

The meaning of the formula: we take a specific class from the set of classes. We count how many of the nearest objects have this class. We choose the class for which the number of objects is maximal.

This formula needs to be thought through and understood well, since we'll come back to it later.

## How do we measure distance?

There are two main metrics for this purpose:

- **Euclidean distance** 

$$\rho(x, z) = \sqrt{\sum_{j=1}^{d} (x_j - z_j)^2}$$

In essence, just the Pythagorean theorem

Here is its calculation in code:

```python
def euclidean_distance(self, x, z):
 s = 0
 for i in range(len(x)):
 s += (x[i] - z[i]) ** 2
 return s ** 0.5

```

2. **Manhattan distance**

Everything is the same, only the square was replaced by the absolute value. Less sensitive to outliers. Movement happens parallel to the coordinate axes

$$\rho(x, z) = \sum_{j=1}^{d} |x_j - z_j|$$

Calculation in code:

```python
def manhattan_distance(self, x, z):
 s = 0
 for i in range(len(x)):
 s += abs(x[i] - z[i])
 return s

```

I'll talk in more detail about the metrics themselves and when to choose which one in the second part of the article. For practical purposes at this level, this will be enough for us.

## Making a prediction

Now that we have a function for calculating the distance, we can start writing the algorithm itself.

**Computing the distance to all objects**

```python
def calculate_distances_to_all_objects(self, new_object):
 distances = []
 for i in range(len(self.points)):
 distance = self.calculate_distance(new_object, self.points[i])
 distances.append((distance, self.labels[i]))
 return distances

```

What's going on here? 

- We create an array in which we'll store pairs like the distance to the object and its class
- In a loop we fill it in

**The predict function**

```python
def predict(self, new_objects):
 predictions = []
 for object in new_objects:
 sorted_points = sorted(self.calculate_distances_to_all_objects(object))
 top_k_labels = sorted_points[:self.k]
 predictions.append(self.mode(top_k_labels))
 return predictions

```

 What's going on here? 

- For each new object:
- We get the objects and sort them by distance
- Using a slice, we keep the first k objects
- We pass them to the **mode function**
- We return its answer

**The mode function**

```python
def mode(self, arr:list):
 max_c = -1e9
 arg_max = 0

 for label in set(self.labels):
 c = 0
 for distance, label1 in arr:
 if label == label1:
 c += 1
 if c > max_c:
 max_c = c
 arg_max = label
 return arg_max

```

For each class, in a loop we count how many times it occurs in our objects. 

If we see that the number of repetitions of the current class is higher than the previous maximum, we update it.

In this way we find the class that occurs most often.

## Weighted Knn

At the moment we have a working version of the algorithm. One of the problems it has is that distances to objects are taken into account only when ranking the points. And when computing the most popular class, they no longer are. And so it turns out that points located nearby and points located far away have the same influence on the answer. That, of course, should not happen.

As an example, let's take the following illustration:

![The need for weights in kNN](JSKBHGBMTLYVLPM.jpg)

We can notice that with 5 neighbors, by logic the white point should belong to the orange class, however there are more points of the blue class, and ordinary knn will choose in favor of it, paying no attention to the fact that the blue points are farther away than the orange ones.

This is helped by **adding weights** inversely proportional to the distance, when counting classes. That is, the smaller the distance, the greater this object's weight.

[def] **Kernel**

The function for calculating the weight is called a **kernel**. It is denoted as **K**. Such a function must have only two properties — be positive on its entire domain and monotonically non-increasing. Then we get the behavior we need.

![](https://i.postimg.cc/xT3SxsRd/BDJSEVLVLUGYIRV.jpg)

Since one can come up with a great many functions that fit the description, a large number of kernels are used as well. A review of different kernels and a comparison of them will be in part 2. So wait)

In our example we'll use the **Gaussian kernel:**

$$K(z) = (2\pi)^{-0.5} \exp \left( -\frac{1}{2} z^2 \right)$$

```python
def gauss_kernel(self, x):
 return (2 * np.pi) ** -0.5 * np.exp(-0.5 * x ** 2)

```

> **Important remark**:
the coefficient does not affect the result and can be left out. When calculating, you can simply use **np.exp(-x ** 2)**

What is fed in as the argument of this function is the distance itself, divided by a special parameter **h**, called the **window width**. This parameter affects the smoothness of the boundary and helps fight overfitting (plot). More about this parameter and how to choose it is in part 2 of the article. For now we'll just say that this is mostly done using cross-validation.

Thus, we get a new formula for counting classes (remember, at the beginning there was a formula I advised you to memorize)

$$a(x) = \arg \max_{y \in Y} \sum_{i=1}^{k} w_i[y(i) = y]$$

where 

$$w_i = K \left( \frac{\rho(x, x_i)}{h} \right)$$

And finally we get the final version of the mode function:

```python
def mode(self, arr:list):
 max_c = -1e9
 arg_max = 0

 for label in set(self.labels):
 c = 0
 for distance, label1 in arr:
 if label == label1:
 if self.weights == "uniform":
 c += 1
 elif self.weights == "distance":
 weight = self.kernel(distance / self.h) 
 c += weight
 else:
 raise ValueError

 if c > max_c:
 max_c = c
 arg_max = label
 return arg_max

```

## Full KnnClassifier code

It's on [GitHub ](https://github.com/matveyadamey/KNN-from-scratch/blob/main/KNN_from_scratch.ipynb)

## Regression

To turn the classifier into a regressor, very little is needed. We will compute not the most popular class, but a weighted average of the neighbors' target values. 

$$a(x) = \frac{\sum_{i=1}^{k} w_i y(i)}{\sum_{i=1}^{k} w_i}$$

It is enough to redo just one function:

```python
def weighted_prediction(self, arr:list):
 weights_sum = 0
 targets_sum = 0
 for distance, target in arr:
 weight = self.kernel(distance / self.h)
 weights_sum += weight
 targets_sum += weight * target
 return targets_sum / weights_sum

```

## Metrics and comparisons

### Classification

For the initial testing of the classifier I generated data like this (generation code on GitHub)

![Classification dataset](https://i.postimg.cc/RFVMWXWh/TBVOFXBDXXXPJIR.jpg)

My version of knn produced metrics like these:

| | 0 | 1 | 2 | accuracy | macro avg | weighted avg |
|---|---|---|---|---|---|---|
| **precision** | 0.921569 | 0.986301 | 0.894737 | 0.935 | 0.934202 | 0.936318 |
| **recall** | 0.870370 | 0.960000 | 0.957746 | 0.935 | 0.929372 | 0.935000 |
| **f1-score** | 0.895238 | 0.972973 | 0.925170 | 0.935 | 0.931127 | 0.935015 |
| **support** | 54.000000 | 75.000000 | 71.000000 | 0.935 | 200.000000 | 200.000000 |


And here is how it looks graphically:

![Predictions of my algorithm](https://i.postimg.cc/655tzHch/YKGFETECQARIYLR.jpg)

Highlighted in yellow are the points where the algorithm gave an incorrect prediction.

And here is the result the algorithm from sklearn produced with the same settings:

![Predictions of kNN from sklearn](https://i.postimg.cc/BZmdZJ5x/VUGNAWNUIPOPAFT.jpg)

It seems to me that it's veeery similar.

### Regression

Results of my algorithm:

![](https://i.postimg.cc/k4vqmySJ/KKWTUPEJFQQQJFH.jpg)

And here is sklearn:

![](https://i.postimg.cc/02yvmmT3/MXDYBYYMDFURLGL.jpg)

In the next part we'll get into testing more deeply, and try to upload a solution to some kaggle competition.

## Conclusions

I think it turned out pretty decent. Nevertheless, the algorithm from sklearn still has a whole bunch of stuff, and in the second part it will be necessary to look at that.

I hope my first article turned out clear, interesting, and that at least someone reads it to the end. Send feedback on Telegram: @Matveus26, I'll be eagerly waiting)

Until next time 👋
