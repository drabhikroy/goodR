# Data frames ----
#
# airquality comes with R: daily air readings in New York, May
# to September 1973. Run each line and watch the canvas.

head(airquality)
dim(airquality)

# Press the airquality chip at the top of the canvas to open it
# in the data viewer, where every column shows its type, its
# range, and how many values are missing.
summary(airquality)

# Averages by month, leaving out the missing readings.
by_month <- aggregate(Temp ~ Month, data = airquality, FUN = mean)
by_month

# Rows that match a condition.
hot_days <- subset(airquality, Temp > 90)
nrow(hot_days)

# Counting values.
table(airquality$Month)

# To bring in a file of your own, use Import data on the canvas,
# or the data file listed in the sidebar of this project.
