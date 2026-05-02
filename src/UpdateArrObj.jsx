import React, {useState} from 'react';
import style from './styles/Style.module.css';

function UpdateArrObj() {

    // Create an array container to where we store array of objects
    const [cars, setCars] = useState([]);
    const [carModel, setModel] = useState("");
    const [carName, setName] = useState("");
    const [carYear, setYear] = useState(new Date().getFullYear());

    function handleAddToList() {
        const newCar = {year: carYear, 
                        name: carName, 
                        model: carModel}
                    
        
        setCars(c => [...c, newCar]);         
        console.log(cars)

        setModel("");
        setName("");
        setYear(new Date().getFullYear())
    }

    function handleRemoveCar(index) {
        setCars(c => c.filter((_, i) => i !== index));
    }


    function handleAddName(e) {
        setName(n => e.target.value);
    }

    function handleAddModel(e) {
        setModel(m => e.target.value);
    }

    function handleAddYear(e) {
        setYear(y => e.target.value);
    }

    return(
        <div className={style.container}>
            <h2>Updating Array of Object</h2> 

            <ul>
                {cars.map((car, index) => <li onClick={() => handleRemoveCar(index)} 
                                              key={index}>{car.year} {car.name} {car.model}
                                          </li>)}
            </ul>

            <input type="text" value={carModel} placeholder='Type the Model' onChange={(e) => handleAddModel(e)} />
            <input type="text" value={carName} placeholder='Type the Name' onChange={(e) => handleAddName(e)} />
            <input type="number" value={carYear} placeholder='Type the year' onChange={(e) => handleAddYear(e)} />
            <button onClick={handleAddToList}>Add</button>
        </div>
    )
}

export default UpdateArrObj;