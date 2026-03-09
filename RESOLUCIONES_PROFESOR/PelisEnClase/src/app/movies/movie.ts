export interface Movie {
    id?: string | number,
    title: string,
    duration: number,
    genre: string,
    ageRating: string,
    synopsis?: string,
    onBillboard: boolean
}
