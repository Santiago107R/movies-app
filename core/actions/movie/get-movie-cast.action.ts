import type { CreditsResponse } from "@/infrastructure/interfaces/creditsResponse";
import { movieApi } from "@/core/api/movie-api";
import type { Cast } from "@/infrastructure/interfaces/cast.interface";
import { CastMapper } from "@/infrastructure/mappers/cast.mapper";


export const getMovieCastAction = async (id: number | string): Promise<Cast[]> => {

    try {
        
        const { data } = await movieApi.get<CreditsResponse>(`/${id}/credits`);

        const cast = data.cast.map(CastMapper.fromMovieDBCastToEntity);

        // console.log(JSON.stringify(movies, null, 2))

        return cast
    } catch (error) {
        console.log(error)
        throw 'Cannot load movie by id'
    }
}