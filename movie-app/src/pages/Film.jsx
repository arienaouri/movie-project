import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import tmdbApi from "../servies/tmdbApi"
import { useMovieStore } from "../store/useMovieStore"
import { StarRating } from "../components/StarRating"
export function Film(){
    const {id}=useParams()
    const [single, setsingle]=useState(null)
    const [isLoading, setisLoading]=useState(true)
    const [issuc, setsuc]=useState(false)
    const toggleFavorite =useMovieStore(State=>State.togle)
    const listofmovies=useMovieStore(state=>state.favoriteMovie)
    useEffect(()=>{
        async function fetchID() {
            
            setsingle(null);
            setisLoading(true)
            try{ 
               const response= await tmdbApi.get(`/movie/${id}`,{params:{ append_to_response: "reviews"}})
               setsingle(response.data)
               setsuc(true)
               console.log(response.data.reviews?.results)

            }
            catch(eror){
                console.log(eror.response?.status)
                setsuc(false)
            }
            finally{setisLoading(false)}
        }
        fetchID()
    },[id])
    if (isLoading) return <p>Loading...</p>;
    if (!issuc) return <p>Movie not found</p>;
    return (<>
    <div className="flex flex-col md:flex-row gap-6 p-6 bg-gray-800 text-white rounded-xl m-4">
     <img src={`https://image.tmdb.org/t/p/w500${single.poster_path}`} alt="poster"
     className="w-full max-w-xs rounded-xl object-cover md:w-1/3" />
    <div className="space-y-4">
    <h1 className="text-3xl font-bold">{single.title}</h1>
    <p>{single.overview}</p>
    
    <p>{ single.release_date?.slice(0, 4)}</p>
    <p>{single.vote_average?.toFixed(1)}</p>
    <div className="flex items-center gap-4">
    <button onClick={()=>toggleFavorite (single)}>{listofmovies.some(movie=>movie.id===single.id)? `remove from favorite`: `add to favorite`}</button>
   
    <StarRating movieId={single.id} />
    </div>
   
 </div>
   
    </div>
     <div className="bg-black rounded-xl w-full  p-4 text-white space-y-6 m-6">
     <h2 className="text-center">review </h2>
     {single.reviews?.results?.map(review=>(<div key={review.id} className="bg-gray-700 rounded-xl p-4 space-y-3">
        <h1>{review.author}</h1>
         <p>{review.content} </p>

         </div>))}
    </div>
    
    </>)
       
}