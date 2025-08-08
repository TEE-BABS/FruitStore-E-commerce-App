import React from 'react'
import Button from './Button'
import './UserCard.css'

function UserCard(props) {
    
    function handleDelete(id) {
        console.log(id)
        props.setFruits(prev => prev.filter((e, idx) => idx != id))
        localStorage.setItem('fruits', JSON.stringify(props.fruits.filter((e, idx) => idx != id)))
    }

    return (
    <div className="card-container">
        <img src={props.img} />
        <h2>{props.title}</h2>
        <p>{props.para}</p>
        <div className="card-button-container">
            <Button title="Read More" background="black"/>
            <div onClick={() => handleDelete(props.id)}>
                <Button title="🗑️" background="red"/>
            </div>
        </div>
        
    </div>
    )
}

export default UserCard