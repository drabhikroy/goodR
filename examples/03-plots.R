# Plots ----
#
# Each plot lands in the canvas at full width. Full size shows
# it over the window, where the arrow keys move between plots,
# and Export saves it at a size for a slide, a document, or a
# journal column.

plot(mpg ~ wt, data = mtcars, pch = 19, col = "#1F5F8B",
     xlab = "Weight, thousands of pounds", ylab = "Miles per gallon")

# A line that adds to a plot redraws that plot rather than
# making a new one.
abline(lm(mpg ~ wt, data = mtcars), lwd = 2)

boxplot(len ~ supp, data = ToothGrowth, col = c("#E8A33D", "#1F5F8B"),
        main = "Tooth growth by supplement")

barplot(table(mtcars$cyl), main = "Cars by number of cylinders", col = "#1F5F8B")

# Several plots on one page.
pairs(iris[, 1:4], col = c("#1F5F8B", "#E8A33D", "#3A8F5C")[iris$Species])
