import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useMovieStore = create(
  persist(
    (set) => ({
      favoriteMovie: [],

      togle: (newMovie) => {
        set(prev => {
           const isin= prev.favoriteMovie.some(movie=>movie.id===newMovie.id)
           if(isin)
           {
              
                const newarry=prev.favoriteMovie.filter(movie=>movie.id!==newMovie.id)
           return {
            favoriteMovie:newarry

           }

           }
          
           else{
            return {favoriteMovie:[...prev.favoriteMovie, newMovie]}
           }

        });
      },
      ratings: {},

setRating: (movieID, rating) => {
  set(prev => ({
    ratings: {
      ...prev.ratings,
      [movieID]: rating
    }
  }));
}

    }),
    {
      name: "movie-storage"
    }
  )
);