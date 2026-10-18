# When things go wrong ----
#
# Each line below fails on purpose. Run them one at a time.
# Instead of R's terse message, the canvas says what happened in
# plain words, marks the exact spot in the script, and offers a
# fix where one is clear. The original message is one press
# away.

# A misspelled name. The canvas offers the closest match.
temperatures <- airquality$Temp
mean(temperatures_f)

# A column that is not there.
lm(Ozone ~ Wind_speed, data = airquality)

# Text where a number was expected.
"10" + 5

# A package that is not installed. The app offers to install it.
library(notapackage)

# A missing closing bracket is found by asking R's own parser.
sum(1, 2
