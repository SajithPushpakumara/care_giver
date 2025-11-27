import { Typography } from '@mui/material';
import { useParams } from 'react-router-dom';

const CustomerDetailPage = () => {
  const { id } = useParams();
  return (
    <div>
      <Typography variant="h4">Customer Details</Typography>
      <Typography variant="body1" sx={{ mt: 2 }}>Customer ID: {id}</Typography>
    </div>
  );
};

export default CustomerDetailPage;









