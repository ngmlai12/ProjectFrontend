import ProductCard from "./ProductCard.tsx";
import Grid from '@mui/material/Grid';
import type {GetAllProductDto} from "../../../../data/product/product.type.ts";

interface Props {
    getAllProductDtoList: GetAllProductDto[]
}

export default function ProductCardContainer({getAllProductDtoList}: Props) {

    return (
        <Grid container spacing={2} sx={{justifyContent: "start", m: 4}}>
            {
                getAllProductDtoList.map((getAllProductDto) => (
                    <Grid
                        key={getAllProductDto.pid}
                        size={{xs: 12, sm: 6, md: 4, lg: 3, xl: 2.1}}
                        sx={{m:2, justifyItems:"center"}}
                    >
                        <ProductCard getAllProductDto={getAllProductDto}/>
                    </Grid>
                ))}
        </Grid>
    );
}