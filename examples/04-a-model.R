# A model ----
#
# A linear model of fuel economy against weight, using the
# mtcars data that comes with R.

fit <- lm(mpg ~ wt, data = mtcars)

# The fit appears as a chip on the canvas, described in words.
summary(fit)
confint(fit)

# Predictions for three new weights.
new_cars <- data.frame(wt = c(2.5, 3, 3.5))
predict(fit, new_cars, interval = "prediction")

# Checking the fit: residuals against fitted values.
plot(fitted(fit), resid(fit), pch = 19, col = "#1F5F8B",
     xlab = "Fitted miles per gallon", ylab = "Residual")
abline(h = 0, lty = 2)

# Adding a second predictor and comparing the two models.
fit2 <- lm(mpg ~ wt + hp, data = mtcars)
anova(fit, fit2)
