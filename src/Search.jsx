import React, {useState} from 'react'
import Stars from './Stars.jsx'

const Search = ({search,setRate,newRate}) => {
    const [rating, setRating] = useState(1) 
    const onStarClick = (nextValue, preValue, name) => {
        setRate(nextValue);
    } 
    
    return (
        <div>
            <input 
                type="text" 
                placeholder="search a movie" 
                onChange={(e) => search(e.target.value)}
            />
            <Stars
                count={5}
                value={newRate}
                onChange={onStarClick}   
                size={24}
                activeColor="#ffd700"
                ariaLabel="search rating filter"
            />
        </div>
    )
}

export default Search;
