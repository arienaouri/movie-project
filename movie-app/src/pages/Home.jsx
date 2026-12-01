import { useState } from "react"
import tmdbApi from "../servies/tmdbApi"
import { MovieCard } from "../components/MovieCard"
export function Home(){
    const [text,settext]=useState('')
    const [isLoading,setLoading ]=useState(false)
    const [movie,setMovie]=useState([])
    async function  handlesumbit(){
        if (!text.trim()) return;
        setLoading(true)
        try{
           const respones= await tmdbApi.get("/search/movie", {
            params: {
             query: text.trim().toLowerCase()
            }})
            console.log(respones.data)
            setMovie(respones.data?.results ?? [])
            settext('')
        }
        catch(eror)
        {
            console.log(eror.response?.status)
            settext('')
        }
        finally{setLoading(false)}
        

    }
    return (
        <>
        {isLoading && <p>Loading...</p>}
        <div className="flex flex-col items-center justify-center gap-4">
        <h1 className='text-3xl font-bold text-black'>welcome to the city movie!</h1>
        <input type="text" className=" max-w-2xl mx-auto p-6 w-full bg-gray-700 text-white rounded-lg p-3" value={text} placeholder="search for movie" onChange={(e)=>settext(e.target.value)} />
        <button className="p-4 bg-gray-500 hover:bg-gray-700 text-white rounded-lg px-6 py-3 m-6" onClick={handlesumbit}>search  </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {movie.map(film=>{return <MovieCard key={film.id} film = {film}/>})}

        </div>
        </>
    )
}