import prisma from '@/lib/prisma'
export async function fetchMovies(currentPage: number, query?: string) {
    const offset = (currentPage - 1) * 3
    try {
        if (!query){
            return await prisma.movies.findMany({
                skip: offset,
                take: 3,
                orderBy: {score: 'desc'}
            })
        } else {
            return await prisma.movies.findMany({
            where: {
                title: 
                    {
                        contains: query,
                        mode: 'insensitive',
                    },
                },
            skip: offset,
            take: 3,
            orderBy: {
                score: 'desc',
            },
            })
        }
    } catch (error) {
        console.error('Database Error:', error);
        throw new Error('Failed to fetch movies.');
    }
}
export async function fetchNumberMovies(query? :string) {
    try {
        if (!query){
            return await prisma.movies.count()
        } else {
            return await prisma.movies.count({
                where: {
                    title: {
                        contains: query,
                        mode: 'insensitive',
                    },
                },
            })
        }
    } catch (error) {
        console.error('Database Error:', error);
        throw new Error('Failed to fetch movies.');
    }
}