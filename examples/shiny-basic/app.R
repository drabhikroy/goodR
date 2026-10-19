# The smallest useful Shiny app ----
#
# Press Run app above the script. Type a name and pick a color, and the
# page answers as you go. Save after a change and the app reloads.

library(shiny)

ui <- fluidPage(
  titlePanel("Hello, Shiny"),
  textInput("name", "Your name", value = "friend"),
  selectInput("color", "A color", choices = c("tomato", "steelblue", "seagreen")),
  textOutput("greeting"),
  plotOutput("swatch", height = "200px")
)

server <- function(input, output, session) {
  output$greeting <- renderText({
    paste0("Hello, ", input$name, "! Here is ", input$color, ".")
  })

  output$swatch <- renderPlot({
    par(mar = c(0, 0, 0, 0))
    plot.new()
    rect(0, 0, 1, 1, col = input$color, border = NA)
  })
}

shinyApp(ui, server)
