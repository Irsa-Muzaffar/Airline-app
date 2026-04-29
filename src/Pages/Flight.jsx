import React from 'react'
import Heading, { Landingpage } from '../component/Heading'
import Herosection from '../component/Herosection'
import MainParts from '../component/mainParts'
import FormComponent from '../component/FormComponent'
import Last from '../component/Last'
import Scroll from '../component/Scroll'
// import './app.css';

export default function Flight() {
  return (
    <div>
        <Heading/>
         <Landingpage />
      <Herosection/>
      <MainParts/>
      <Scroll/>
      <FormComponent/>
      <Last/>
    </div>
  )
}
