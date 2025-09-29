import './App.css';
import {useState} from "react"
import {BrowserRouter as Router, Routes, Route} from "react-router-dom"
import MoviesList from './MoviesList';
import MovieDetails from './MovieDetails';
import { v4 as uuidv4 } from 'uuid';
import Search from './Search.jsx';
function App() {
  const [keysearch,setKeysearch]= useState("")
  const [newRate,setNewRate] = useState(1)
  const [movies,setMovies]=useState([
    { id:uuidv4 (),
      main_img:
      "https://m.media-amazon.com/images/M/MV5BMTcyNzk5NDg1Nl5BMl5BanBnXkFtZTgwNTM5MDQxNDM@._V1_.jpg",
      title: "Bright",
      duration:"117 min",
      date:"2017",
      rate:4,
      genre:"Action, Crime, Fantasy",
      description: 
      "Set in a world where fantasy creatures live side by side with humans. A human cop is forced to work with an Orc to find a weapon everyone is prepared to kill for.",
      trailer:"https://youtu.be/6EZCBSsBxko?si=KoMpAZgD7d9XvhdH",
    },
    { id:uuidv4 (),
      main_img:
      "https://upload.wikimedia.org/wikipedia/en/b/bd/Tomb_Raider_%282018_film%29.png",
      title: "Tomb Raider",
      duration:"125 min",
      date:"2018",
      rate:5,
      genre:"Action, Fantasy",
      description:"Lara Croft, the fiercely independent daughter of a missing adventurer, must push herself beyond her limits when she finds herself on the island where her father disappeared.", 
      trailer: "https://youtu.be/8ndhidEmUbI?si=kxcp3JjJiaCzLITQ",
      },
      { id:uuidv4 (),
      main_img:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSul_9dKMT6_D9APG-xfxzWgQuTVX5fTH277g&s",
      title: "Black Panther",
      duration:"134 min",
      date:"2018",
      rate:5,
      genre:"Action, Adventure, Sci-Fi",
      description:"T'Challa, the King of Wakanda, rises to the throne in the isolated, technologically advanced African nation, but his claim is challenged by a vengeful outsider who was a childhood victim of T'Challa's father's mistake.", 
      trailer: "https://youtu.be/dxWvtMOGAhw?si=Qs_-7joBMr0woWjD",
      },
  ])
      const search=(text)=> {
        setKeysearch(text)
      }
      const setRate=(rate)=> {
        setNewRate(rate)
      }
      const addMovie=(movie)=> {  
        const newMovieWithId = {
          ...movie,
          id: uuidv4(),
          date: new Date().getFullYear().toString(),
          trailer: "https://youtu.be/6EZCBSsBxko?si=KoMpAZgD7d9XvhdH",
        };
        setMovies(movies.concat(newMovieWithId));
      }
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Home Route */}
          <Route path="/" element={
            <>
              <Search search={search} setRate={setRate} newRate={newRate}/>
              <MoviesList addMovie={addMovie} movies={movies.filter( el => el.rate>= newRate && el.title.toLowerCase().includes(keysearch) )}/>
            </>
          } />
          {/* Movie details Route */}
          <Route path="/movie/:id" element={
            <MovieDetails movies={movies} />
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
