'use client'

import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import { usePathname, useRouter} from 'next/navigation';

export default function ReviewCard({imgSource, title, description, id}: 
  {imgSource: string, title: string, description: string, id: number}) 
{
  const pathname = usePathname()
  const { push } = useRouter();
  const handleClick = () => {
    push(`${pathname}${id.toString()}`)  
  };
  return (
    <Card sx={{ minWidth: 50, maxWidth: 250 }}>
      <CardActionArea onClick={handleClick}>
          <CardMedia
            component="img"
            height={100}
            width={60}
            image={imgSource}
            alt="green iguana"
          />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {title}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {description}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

