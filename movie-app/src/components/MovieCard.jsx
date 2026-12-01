import { Link } from "react-router-dom"
export function MovieCard({film}){
    return(
        <Link to ={`/film/${film.id}`}> <div className="bg-gray-800 rounded-xl overflow-hidden text-white ">
            {film.poster_path && (
            <img className="w-full aspect-[2/3] object-cover "
            src={`https://image.tmdb.org/t/p/w500${film.poster_path}`}
             alt={film.title}
            />)}
            <div className="text-right p-4">
            <p className="">{film.title}</p>
           
                <div className="flex justify-between">
                     <p>{ film.release_date?.slice(0, 4)}</p>
                <p>{film.vote_average?.toFixed(1)}</p>

                </div>
                 </div>
               
            </div> </Link>
       

        
       
    )

}