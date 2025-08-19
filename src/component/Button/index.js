import React from 'react'

const Button = ({
label='',
className='',
logo='',
onClick = () => console.log('Button clicked'),
type = 'button',
disabled = false



}) => {
  return (
   <button className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4  rounded ${className}`} onClick={onClick} disabled={disabled}>
<ion-icon name={logo}></ion-icon>{label}
   </button>
  )
}

export default Button
