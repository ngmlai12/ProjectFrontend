import {useState} from "react";
import IconButton from "@mui/material/IconButton";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faPlus} from "@fortawesome/free-solid-svg-icons";

export default function PlusIcon() {
    const [isHoveredPlus, setIsHoveredPlus] = useState(false);

    return (
        <IconButton sx={{p: "5px"}}

                    onMouseDown={() => (setIsHoveredPlus(true))}
                    onMouseUp={() => (setIsHoveredPlus(false))}>
            {isHoveredPlus
                ? <FontAwesomeIcon size="xl" icon={faPlus} />
                : <FontAwesomeIcon size="2xs" icon={faPlus} />
            }
        </IconButton>

    )
}