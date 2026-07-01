import React from 'react'
import { useRef ,useState} from 'react'
import axios from 'axios'

const Weather = () => {

    let res = useRef()

     let [state,setState] =useState([])
     console.log(state);
     
    let handleChange = async (search) =>{
        console.log(search);
      let apikey= `373547b93043111cc1464fc3b950a6a0`
      let result= await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${search}&units=metric &appid=${apikey}`)
      console.log(result);
      let {data} = result
      setState(data)
    }
  return (
    <div>
       <input type="text" placeholder='enter city name' ref ={res} /> &nbsp;
       <button onClick={() =>{handleChange(res.current.value)}}>search</button>
       <div>
        {
            state.main &&(
                <div>
                    <h2> place:{state.name}</h2>
                    <h2>Temp:{state.main.temp} &deg;c</h2>
                    <h2>humidity:{state.main.humidity}</h2>
                    <h2>wind :{state.wind.speed} Km/h</h2>
                </div>

            )
        }
       </div>
    </div>
  )
}

export default Weather