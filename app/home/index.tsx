import { useMovies } from '@/presentation/hooks/useMovies';
import React from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MainSlideshow from '../../presentation/components/movies/MainSlideshow';
import MovieHorizontalList from '../../presentation/components/movies/MovieHorizontalList';

const HomeScreen = () => {
    const safeArea = useSafeAreaInsets()
    const { nowPlayingQuery, popularQuery, topRatedQuery, upcomingQuery } = useMovies()

    if (nowPlayingQuery.isLoading || popularQuery.isLoading || topRatedQuery.isLoading || upcomingQuery.isLoading) {

        return (
            <View className='justify-center items-center flex-1'>
                <ActivityIndicator size={40} />
            </View>
        )
    }

    return (
        <ScrollView>
            <View className='mt-2 pb-10' style={{ paddingTop: safeArea.top }}>
                <Text className='text-3xl font-bold px-4 mb-2'>MoviesApp</Text>

                {/* Carrousel de imagenes */}
                <MainSlideshow movies={nowPlayingQuery.data ?? []} />

                {/* Popular */}
                <MovieHorizontalList title='Populares' movies={popularQuery.data?.pages.flat() ?? []}  loadNextPage={popularQuery.fetchNextPage} className='mb-5' />

                {/* Top Rated */}
                <MovieHorizontalList title='Mejor Calificadas' movies={topRatedQuery.data?.pages.flat() ?? []} className='mb-5' loadNextPage={ topRatedQuery.fetchNextPage }/>

                {/* upcoming */}
                <MovieHorizontalList title='Próximamente' movies={upcomingQuery.data?.pages.flat() ?? []} className='mb-5' loadNextPage={upcomingQuery.fetchNextPage} />

            </View>
        </ScrollView>
    )
}

export default HomeScreen