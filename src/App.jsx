import React from 'react'
import Header_top from './components/Header_top'
import Header_center from './components/Header_center'
import Header_bottom from './components/Header_bottom'
import Showcase_top from './components/Showcase_top'
import Showcase_bottom from './components/Showcase_bottom'
import Kategoriya from './components/Kategoriya'
import Bestsellers from './components/Bestsellers'
import Promotional from './components/Promotional'
import Reviews from './components/Reviews'
import About from './components/About'
import Articles from './components/Articles'
import Email from './components/Email'
import Footer_top from './components/Footer_top'
import Footer_center from './components/Footer_center'
import Footer_bottom from './components/Footer_bottom'

const App = () => {
  return (
    <div>
      <Header_top/>
      <Header_center/>
      <Header_bottom/>
      <Showcase_top/>
      <Showcase_bottom/>
      <Kategoriya/>
      <Bestsellers/>
      <Promotional/>
      <Reviews/>
      <About/>
      <Articles/>
      <Email/>
      <Footer_top/>
      <Footer_center/>
      <Footer_bottom/>
    </div>
  )
}

export default App
