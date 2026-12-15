import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import App from "./App.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import ContextProvider from "./context/contextProvider.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <ContextProvider>
      <App />
      </ContextProvider>
    </ThemeProvider>
  </StrictMode>
)
