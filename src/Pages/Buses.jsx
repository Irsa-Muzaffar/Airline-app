import React from 'react'
import Heading, { Landingpage } from '../component/Heading'
import Herosection from '../component/Herosection'
import MainParts from '../component/mainParts'
import FormComponent from '../component/FormComponent'
import Last from '../component/Last'
export default function Buses() {
    return (
        <div>
            <Heading  />
            <Landingpage buses1Text="Leaving From :" buses2Text="Going To :" />
            <Herosection />
            <MainParts />
            <FormComponent />
            <Last />
        </div>
    )
}
