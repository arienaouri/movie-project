import { useMovieStore } from "../store/useMovieStore"

export function StarRating({movieId}) {
    const stars = [1, 2, 3, 4, 5]
    const setRating = useMovieStore(state => state.setRating)
    const ratings = useMovieStore(state => state.ratings)

    const myrate = ratings[movieId] ?? 0

    return (
        <>
            <select className="bg-gray-700 text-white"  value={myrate} onChange={(e)=>setRating(movieId, +(e.target.value))}>
                <option value="0">הוסף דירוג</option>
                {stars.map(num => (
                    <option key={num} value={num}>
                        {num}/5
                    </option>
                ))}
            </select>
            {myrate>0 && <p>{myrate}/5</p>}
        </>
    )
}