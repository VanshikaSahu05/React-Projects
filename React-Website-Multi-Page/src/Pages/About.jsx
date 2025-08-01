import React from 'react'
import data from '../api/countryData.json'
const About = () => {
  return (
  <section className='section-about container'>
    <h2 className='container-title'>
      Here are the Interesting Facts
      <br />
      we're Proud of
    </h2>
    <div className='gradient-cards'>
      {
        data.map((Data) =>{
          return <div className='card' key={Data.id}>
        <div className='container-card bg-blue-box '>
          <p className='card-title'>{Data.countryName}</p>
          <p>
            <span className='card-description'> Capital:</span>
            {Data.capital}
          </p>
          <p>
            <span className='card-description'> Population:</span>
            {Data.population}
          </p>
          <p>
            <span className='card-description'> Interesting Facts:</span>
            {Data.interestingFact}
          </p>
        </div>
      </div>
        })
      }


      
    </div>
  </section>
  
  )
}

export default About