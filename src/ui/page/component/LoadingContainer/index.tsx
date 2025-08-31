import Box from "@mui/material/Box";

// import Image from 'mui-image';

export function LoadingContainer() {
    return (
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
                    width: '100vmin', // Use the smaller of vw or vh
                    height: '100vmin',
                    position: 'relative',
                    overflow: 'hidden',
                }}
                component="img"
                src="https://cdn.dribbble.com/userupload/23098918/file/original-af2bdc8f6919fb60b9ce3276cab58678.gif"

            >
            </Box>
        </Box>
    )
}