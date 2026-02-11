import { movieApi } from "@/core/api/movie-api";
import type { CompleteMovie } from "@/infrastructure/interfaces/movie.interface";
import type { MovieDBMovieResponse } from "@/infrastructure/interfaces/moviedb-movie.response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";


export const getMovieByIdAction = async (id: number | string): Promise<CompleteMovie> => {

    try {
        const { data } = await movieApi.get<MovieDBMovieResponse>(`/${id}`)

        const movie = MovieMapper.fromTheMovieDBToCompleteMovie(data);

        // console.log(JSON.stringify(movies, null, 2))

        return movie
    } catch (error) {
        console.log(error)
        throw 'Cannot load movie by id'
    }
}