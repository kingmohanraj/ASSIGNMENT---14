import React from 'react';
import Card from 'react-bootstrap/Card';



const Profile = () => {
  return (
    
      <Card className='Footer'>
      <Card.Body> &copy ; {new Date().getFullYear()}. All Rights Reserved.</Card.Body>
    </Card>
    
  );
}

export default Profile;
