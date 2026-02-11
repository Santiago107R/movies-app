import { OriginalLanguage } from './moviedb-response';


export interface Movie {
    id: number;
    title: string;
    description: string;
    releaseDate: Date;
    rating: number;
    poster: string;
    backdrop: string;
}

export interface CompleteMovie extends Movie {
    genres: string[];
    duration: number;
    badget: number;
    originalTitle: string;
    productionCompanies: string[];
}