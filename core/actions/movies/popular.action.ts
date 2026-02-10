import { movieApi } from "@/core/api/movie-api";
import type { MovieDBMoviesResponse } from "@/infrastructure/interfaces/moviedb-response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";


export const popularAction = async () => {

    try {
        const { data } = await movieApi.get<MovieDBMoviesResponse>('/popular')

        const movies = data.results.map(MovieMapper.fromTheMovieDBToMovie)

        // console.log(JSON.stringify(movies, null, 2))

        return movies;
    } catch (error) {
        console.log(error)
        throw 'Cannot load popular movies'
    }
}