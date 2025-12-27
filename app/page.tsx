import Header from "@/ui/header"
import ReviewCard from "@/ui/reviewCard"
import MyPagination from "@/ui/pagination";
import {fetchMovies, fetchNumberMovies} from '@/lib/data'
export default async function BasicButtons(props: {
  searchParams?: Promise<{query?: string; page?: string}>;}) 
  {
  const searchParams = await props.searchParams
  const query = searchParams?.query 
  const currentPage = Number(searchParams?.page) || 1
  const movies = await fetchMovies(currentPage, query)
  const numberMovies = await fetchNumberMovies(query)
  const totalPages = Math.ceil(numberMovies / 3);
  return (
    <div>    
      <Header />
        <div className="flex flex-wrap m-20 justify-center gap-4">
          {movies.map((movie) => ( 
            <ReviewCard key={movie.id}
                        imgSource={movie.poster_path} 
                        title={movie.title}
                        description={movie.synopsis}
                        id={movie.id}/>))}
        </div>
        <div className="flex justify-center">
          <MyPagination count={totalPages}/>
        </div>
    </div>
  );
}