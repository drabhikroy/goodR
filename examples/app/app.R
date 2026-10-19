# A Shiny app ----
#
# Press Run app above the script. The app runs beside the code,
# and Stop app ends it. The first run offers to install shiny if
# it is missing.

library(shiny)

ui <- fluidPage(
  titlePanel("Old Faithful"),
  sliderInput("bins", "Number of bins", min = 5, max = 50, value = 20),
  plotOutput("waiting_plot")
)

server <- function(input, output, session) {
  output$waiting_plot <- renderPlot({
    hist(faithful$waiting, breaks = input$bins, col = "#1F5F8B", border = "white",
         main = "Waiting time between eruptions", xlab = "Minutes")
  })
}

shinyApp(ui, server)
