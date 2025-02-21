import LinearProgress from '@mui/material/LinearProgress';
import { purple } from '@mui/material/colors';
import Stack from '@mui/material/Stack';

const Loader = () => {
    return (
        <Stack sx={{ width: '100%', color: 'grey.500' }} spacing={2}>
            <LinearProgress sx={{
                color: purple[800],
                '&.Mui-checked': {
                    color: purple[600],
                },
            }}
            />
        </Stack>
    );
}

export default Loader;