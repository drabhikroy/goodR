# First steps ----
#
# Put the cursor on a line and press Command Return to run it.
# The result appears in the canvas on the right, with a link
# back to this line. Lines that print nothing, such as an
# assignment, get a small check in the margin instead.

1 + 1

# R works on whole vectors at once.
heights <- c(152, 168, 175, 160, 181, 157)
heights
mean(heights)
round(sd(heights), 1)

# Every object you make appears as a chip along the top of the
# canvas. Point at a chip to see what it is.
in_meters <- heights / 100
in_meters

# A plot lands in the canvas at full width. Press it to see it
# full size.
hist(heights, col = "#1F5F8B", border = "white", main = "Heights", xlab = "Centimeters")

# Type R straight into the box at the foot of the canvas, too.
# Try summary(heights) there, or ?mean to open the help page for
# mean.
