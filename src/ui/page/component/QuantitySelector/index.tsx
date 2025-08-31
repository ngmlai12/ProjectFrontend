// import * as React from 'react';
import Button from '@mui/joy/Button';
import ButtonGroup from '@mui/joy/ButtonGroup';
import Stack from '@mui/joy/Stack';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

interface Props {
    quantity: number;
    handleQuantityMinusOne: () => void;
    handleQuantityPlusOne: () => void;
}

export default function QuantitySelector({
                                             quantity,
                                             handleQuantityMinusOne,
                                             handleQuantityPlusOne
                                         }: Props) {
    return (
        <Stack>
            <ButtonGroup size="sm" aria-label="outlined button group">
                <Button onClick={handleQuantityMinusOne}>
                    <RemoveIcon sx={{width: "20px", height: "20px",}}/>
                </Button>
                <Box sx={{
                    zIndex: "-1",
                    alignContent: "center",
                    pr: 2,
                    pl: 2,
                    border: '1px solid lightgrey',
                    ml: "-1px",
                }}>
                    <Typography sx={{alignContent: "center", fontSize: "15px", textAlign: "center"}}>
                        {quantity}
                    </Typography>
                </Box>
                <Button onClick={handleQuantityPlusOne}>
                    <AddIcon sx={{width: "20px", height: "20px"}}/>
                </Button>
            </ButtonGroup>
        </Stack>
    )
}