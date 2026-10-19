# A Shiny app with mistakes on purpose ----
#
# This app has four mistakes, the kind Shiny never points at. Each one is
# underlined and listed above the script, most with a one click fix. Fix
# them one at a time and watch the list shrink, then press Run app.
#
#   1. The server fills output$sumary, but the UI asks for "summary".
#   2. The reactive filtered is read as filtered instead of filtered().
#   3. input$rows is read outside a reactive, so the app stops at once.
#   4. The id "species" is used for two inputs.

library(shiny)

ui <- fluidPage(
  titlePanel("Iris explorer"),
  selectInput("species", "Species", choices = levels(iris$Species)),
  checkboxInput("species", "Show all species", value = FALSE),
  numericInput("rows", "Rows to show", value = 5, min = 1, max = 50),
  verbatimTextOutput("summary"),
  tableOutput("rows_table")
)

server <- function(input, output, session) {
  how_many <- input$rows

  filtered <- reactive({
    iris[iris$Species == input$species, ]
  })

  output$sumary <- renderPrint({
    summary(filtered())
  })

  output$rows_table <- renderTable({
    head(filtered, 5)
  })
}

shinyApp(ui, server)
