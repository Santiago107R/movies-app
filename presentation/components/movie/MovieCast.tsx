import { View, Text, FlatList } from 'react-native';
import React from 'react'
import type { Cast } from '@/infrastructure/interfaces/cast.interface'
import { ActorCard } from './ActorCard';

interface Props {
    cast: Cast[];
    className?: string;
    title?: string;
}

const MovieCast = ({cast, className, title}: Props) => {
    return (
        <View className={className}>
            {<Text className='text-3xl font-bold px-4 mb-2'>{title}</Text>}

            <FlatList horizontal showsHorizontalScrollIndicator={false} data={cast} keyExtractor={(item) => `${item.id}`} renderItem={({item}) => <ActorCard actor={item} />} />
        </View>
    )
}

export default MovieCast