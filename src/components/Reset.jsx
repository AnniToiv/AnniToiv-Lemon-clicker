import { useState } from 'react'

function Reset(props) {
    const [showForm, setShowForm] = useState(false)
  if (showForm) {
    return (
      <div>    return (
      <div className="reset reset_box">
        <h2>Suoritustietojen poistaminen</h2>
        <p>Varoitus! Olet poistamassa kaikki,
           mitä olet tähän mennessä kerännyt.
           Jatkamalla tiedot nollautuvat ja peli alkaa
           alusta.</p>
        <p>Kirjoita teksti <span>{props.resetvalue}</span> alla olevaan kenttään.</p>
        <div><input type="text" /></div>
        <button>Poista suoritustiedot</button>
      </div>
    )</div>
    )
  } else { 
    return (
      <div className="reset">
        <button onClick={()=>{setShowForm(true)}}>Poista suoritustiedot</button>
      </div>
    )
  }
export default Reset