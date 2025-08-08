import React from 'react'
import './Button.css'

function Button(props) {

  return (
    <div className='buttonContainer'>
        <button style={{background: props.background}}>{props.title}</button>
    </div>
  )
}



export default Button