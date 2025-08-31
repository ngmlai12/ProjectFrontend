import NavBar from "../navbar/Navbar.tsx";
import Box from "@mui/material/Box";

export default function ErrorPage(){
    return(
        <>
           <NavBar/>
            <Box sx={{
                width: '100vw',
                height: '100vh',

                // pt:"200px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                // width:100%
            }}>
                <Box
                    sx={{
                        width: '80vmin', // Use the smaller of vw or vh
                        height: '80vmin',
                        position: 'relative',
                        overflow: 'hidden',
                    }}
                    component="img"
                    src="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExeHNnYjBoaWxoczN0dHlzemxtZ3l0eDg2dWNwZTNiOHd2bmV2MXV4eiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/8L0Pky6C83SzkzU55a/giphy.gif"

                >
                </Box>
            </Box>
        </>
    )
}