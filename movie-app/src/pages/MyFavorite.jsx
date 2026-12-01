import { useMovieStore } from "../store/useMovieStore"
import { MovieCard } from "../components/MovieCard"
export function MyFavorite(){
const favorite=useMovieStore(state=>state.favoriteMovie)
       if(favorite.length === 0)
         return (<p>No favorites yet</p>)

    return (<>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6">
    {favorite.map(film=><MovieCard key={film.id} film={film}></MovieCard>)}
    </div>
    </>
        )
}