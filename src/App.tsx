import React from 'react'
import ShoppingCart from './components/PTIT_CNTT3_IT104_Session19_Exercise01/ShoppingCart'
import RenderCounter from './components/PTIT_CNTT3_IT104_Session19_Exercise03/RenderCounter'
import Exercise04 from './components/PTIT_CNTT3_IT104_Session19_Exercise04/Exercise04'
import RandomQuote from './components/PTIT_CNTT3_IT104_Session19_Exercise05/RandomQuote'
import KeyTracker from './components/PTIT_CNTT3_IT104_Session19_Exercise06/KeyTracker'
import ScrollToSection from './components/PTIT_CNTT3_IT104_Session19_Exercise07/ScrollToSection'
import Exercise08 from './components/PTIT_CNTT3_IT104_Session19_Exercise08/Exercise08'

export default function App() {
  return (
    <div>
      <h3>Bài 1</h3>
      <ShoppingCart></ShoppingCart>
      <hr />

      <h3>Bài 3</h3>
      <RenderCounter></RenderCounter>
      <hr />

      <h3>Bài 4</h3>
      <Exercise04></Exercise04>
      <hr />

      <h3>Bài 5</h3>
      <RandomQuote></RandomQuote>
      <hr />

      <h3>Bài 6</h3>
      <KeyTracker></KeyTracker>
      <hr />

      <h3>Bài 7</h3>
      <ScrollToSection></ScrollToSection>
      <hr />

      <h3>Bài 8</h3>
      <Exercise08></Exercise08>
      <hr />
    </div>
  )
}
