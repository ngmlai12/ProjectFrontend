// import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import type {GetAllProductDto} from "../../../../data/product/product.type.ts";
import Box from "@mui/material/Box";
import Tooltip from "@mui/material/Tooltip";
import {Link} from "@tanstack/react-router";

interface Props {
    getAllProductDto: GetAllProductDto
}

export default function ProductCard({getAllProductDto}: Props) {

    return (


        <Card sx={{height: "450px", width: "280px"}}>
            <Tooltip title="Click me for more detail"
                     placement="top-end">
                <Link to={"/product/$productId"} params={{productId:getAllProductDto.pid.toString()}} style={{textDecoration: "none"}}>
                <CardActionArea
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        height: '100%',
                        color: "black",
                        textDecoration: "none",
                    }}>
                    <Box sx={{ height: '250px'}}>
                        <CardMedia sx={{height: '100%', width: "100%"}}
                                   component="img"
                                   alt="Full width image"
                                   image={getAllProductDto.imageUrl}
                        />
                    </Box>
                    <CardContent
                        sx={{
                            width: "250px",
                            padding: 0,
                            mt: 2,
                            flexDirection: 'column',
                            color: 'inherit',
                            textDecoration: "none",
                        }}>
                        <Typography
                            gutterBottom variant="h6"
                            component="div"
                            sx={{height: "110px",
                                color: 'inherit',
                                textDecoration: "none",}}
                        >
                            {getAllProductDto.name}
                        </Typography>

                        <Typography
                            variant="body2"
                            sx={{color: 'text.secondary', height: "20px",

                        }}>
                            ${getAllProductDto.price.toLocaleString()}
                        </Typography>
                        <Typography
                            gutterBottom
                            variant="body1"
                            component="div"
                            sx={{color: 'text.secondary', height: "20px"}}
                        >
                            {getAllProductDto.hasStock ? "In stock" : "Sold out"}
                        </Typography>
                    </CardContent>
                </CardActionArea>
                </Link>
            </Tooltip>

        </Card>

    );
}