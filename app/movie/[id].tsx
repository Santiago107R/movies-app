import MovieCast from '@/presentation/components/movie/MovieCast';
import useMovie from '@/presentation/hooks/useMovie';
import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import MovieDescription from '../../presentation/components/movie/MovieDescription';
import MovieHeader from '../../presentation/components/movie/MovieHeader';

const MovieScreen = () => {

    const { id } = useLocalSearchParams();

    const { movieQuery, castQuery } = useMovie(+id)

    if (movieQuery.isLoading || !movieQuery.data || castQuery.isLoading) {
        return (
            <View className='flex flex-1 justify-center items-center'>
                <Text className='mb-4'>Espere por favor</Text>
                <ActivityIndicator size={40} />
            </View>
        )
    }

    return (
        <ScrollView>
            <MovieHeader title={movieQuery.data.title} originalTitle={movieQuery.data.originalTitle} poster={movieQuery.data.poster} />
            <MovieDescription movie={movieQuery.data} />
            <MovieCast title='Actores' className='mb-5' cast={castQuery.data ?? []} />
        </ScrollView>
    )
}

export default MovieScreen