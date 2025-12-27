import Header from "@/ui/header"
import { Card, CardContent, Typography } from "@mui/material";

export default async function VideoCard({
    params,
}: {
    params: Promise<{ id: string }>
}) {
  const {id} = await params
  return (
    <div>
    <Header />
    <Card sx={{ maxWidth: 600, margin: "auto" }}>
      <CardContent>
        <Typography variant="h6">You are fucking rickrolled {id}</Typography>
        <video
          width="100%"
          height="auto"
          controls
          style={{ borderRadius: "8px", marginTop: "8px" }}
        >
          <source src="/videos/rick_roll.mp4" type="video/mp4" />
        </video>
      </CardContent>
    </Card>
    </div>
  );
}
