import {useState} from 'react'
import Button from './Button'
import './AddFruit.css'


function AddFruit(props) {

    const [imgUrl, setImgUrl] = useState('')
    const [fruitName, setFruitName] = useState('')
    const [fruitPara, setFruitPara] = useState('')

    function handleAdd() {
        console.log("Check adding..")
        console.log(imgUrl, fruitName, fruitPara)
        props.setFruits(prev => [...prev, {img: imgUrl, title: fruitName, para: fruitPara}])
        localStorage.setItem('fruits',JSON.stringify([...props.fruits, {img: imgUrl, title: fruitName, para: fruitPara}]))
        setImgUrl('')
        setFruitName('')
        setFruitPara('')
    }

    return (
    <div className="add-fruit-container">
        <input type="text" placeholder='Enter image link...' value={imgUrl} onChange={(e) => setImgUrl(e.target.value)}/>
        <input type="text" placeholder='Enter Fruit Name...' value={fruitName} onChange={(e) => setFruitName(e.target.value)}/>
        <input type="text" placeholder='Enter Fruit Detail...'value={fruitPara} onChange={(e) => setFruitPara(e.target.value)}/>
        <div onClick={handleAdd}>
            <Button title="+" background="black"/>
        </div>
    </div>
    )
}

export default AddFruit