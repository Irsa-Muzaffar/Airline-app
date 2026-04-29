import React from 'react'
import { Container } from 'react-bootstrap';
import Table from 'react-bootstrap/Table';

export default function TableFlight() {
  return (
    <Container className='py-5 mt-5'>
      <div className="table-wrapper py-3">
        <Table  hover>
          <tbody>
            <tr>

              <td>Dubai</td>
              <td>Jeddah</td>
              <td>Kuwait</td>
              <td>Manchester</td>
            </tr>
            <tr>

              <td>Abu Dhabi</td>
              <td>Riyadh</td>
              <td>Manama</td>
              <td>Frankfurt</td>
            </tr>

            <tr>
              <td>Sharjah</td>
              <td>Dammam</td>
              <td>London</td>
              <td>Paris</td>
            </tr>

            <tr>
              <td>Doha</td>
              <td>Muscat</td>
              <td>Birmingham</td>
              <td>Istanbul</td>
            </tr>
          </tbody>
        </Table>
      </div>


      <div className="table-wrapper mt-5  py-3">
        <Table hover>
          <tbody>
            <tr>

              <td>Dubai</td>
              <td>Jeddah</td>
              <td>Kuwait</td>
              <td>Manchester</td>
            </tr>
            <tr>

              <td>Abu Dhabi</td>
              <td>Riyadh</td>
              <td>Manama</td>
              <td>Frankfurt</td>
            </tr>

            <tr>
              <td>Sharjah</td>
              <td>Dammam</td>
              <td>London</td>
              <td>Paris</td>
            </tr>

            <tr>
              <td>Doha</td>
              <td>Muscat</td>
              <td>Birmingham</td>
              <td>Istanbul</td>
            </tr>
          </tbody>
        </Table>
      </div>



      <div className="table-wrapper mt-5  py-3">
        <Table hover>
          <tbody >
            <tr >
              <td>Dubai</td>
              <td>Jeddah</td>
              <td>Kuwait</td>
              <td>Manchester</td>
            </tr>
            <tr>
              <td>Abu Dhabi</td>
              <td>Riyadh</td>
              <td>Manama</td>
              <td>Frankfurt</td>
            </tr>
            <tr>
              <td>Sharjah</td>
              <td>Dammam</td>
              <td>London</td>
              <td>Paris</td>
            </tr>
            <tr>
              <td>Doha</td>
              <td>Muscat</td>
              <td>Birmingham</td>
              <td>Istanbul</td>
            </tr>
          </tbody>
        </Table>
      </div>

    </Container>

  )
}
