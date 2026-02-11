import { Formatter } from '@/config/helpers/formatter';
import type { CompleteMovie } from '@/infrastructure/interfaces/movie.interface';
import React from 'react';
import { Text, View } from 'react-native';

interface Props {
    movie: CompleteMovie;
}

const MovieDescription = ({ movie }: Props) => {
    return (
        <View className='mx-5'>
            <View className='flex flex-row'>
                <Text>{movie.rating}</Text>
                <Text> - {movie.genres.join(', ')}</Text>
            </View>

            <Text className='font-bold mt-5'>Historia</Text>
            <Text className='font-normal mt-2'>{movie.description}</Text>


            <Text className='font-bold mt-5 text-xl'>Presupuesto</Text>
            <Text className='font-bold mt-2 mb-2 text-2xl'>{Formatter.currency(movie.badget)}</Text>

        </View>
    )
}

export default MovieDescription