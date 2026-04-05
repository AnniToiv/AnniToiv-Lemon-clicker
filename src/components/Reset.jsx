import { useState } from 'react'

function Reset(props) {
  const [value, setValue] = useState("")
    const [showForm, setShowForm] = useState(false)
  if (showForm) {
    return (
      <div>    
      <div className="reset reset_box">
        <h2>Suoritustietojen poistaminen</h2>
        <p>Varoitus! Olet poistamassa kaikki,
           mitä olet tähän mennessä kerännyt.
           Jatkamalla tiedot nollautuvat ja peli alkaa
           alusta.</p>
        <p>Kirjoita teksti <span>{props.resetvalue}</span> alla olevaan kenttään.</p>
         <div>
          <input type="text"
                 value={value}
                 onChange={(e) => {setValue(e.target.value)}} />
        </div>
        <div>
          <input type="text"
                 value={value}
                 onChange={(e) => {setValue(e.target.value)}} />
                <div>
          <input type="text"
                 value={value}
                 onChange={(e) => {setValue(e.target.value)}} />
        </div>
                <button disabled={props.resetvalue==value?false:true}>Poista suoritustiedot</button>
      </div>
    </div>
    )
  } else { 
    return (
      <div className="reset">
        <button onClick={()=>{setShowForm(true)}}>Poista suoritustiedot</button>
      </div>
    )
  }
}
export default Reset