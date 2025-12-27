'use client'
import { styled } from "@mui/material/styles"
import Pagination from "@mui/material/Pagination"
import { usePathname, useSearchParams, useRouter} from 'next/navigation';

const CustomPagination = styled(Pagination)({
  "& .MuiPaginationItem-root": {
    color: "white",
  },
  "& .Mui-selected": {
    color: "white",
    backgroundColor: "red",
  },
})

export default function MyPagination({count}: {count: number}) {
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const { replace } = useRouter();
    const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
        const params = new URLSearchParams(searchParams);
        params.set('page', value.toString());
        replace(`${pathname}?${params.toString()}`)  
    };
    return <CustomPagination count={count} onChange={handleChange}/>
}
