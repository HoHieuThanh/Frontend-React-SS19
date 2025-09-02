
import './App.css'
import ShoppingCart from './components/Ex1'
import Content from './components/Ex2.tsx/Content'
import Header from './components/Ex2.tsx/Header'
import ThemeProvider from './components/Ex2.tsx/ThemeProvider'
import RenderCounter from './components/Ex3'
import Form from './components/Ex4'
import RandomQuote from './components/Ex5'
import KeyTracker from './components/Ex6'
import ScrollToSection from './components/Ex7'
import LoginForm from './components/Ex8'

function App() {
  return (
    <>
      <ShoppingCart/>
      <ThemeProvider>
        <Header/>
        <Content/>
      </ThemeProvider>
      <RenderCounter/>
      <Form/>
      <RandomQuote/>
      <KeyTracker/>
      <ScrollToSection/>
      <LoginForm/>
    </>
  )
}

export default App
