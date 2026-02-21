import React from 'react';
import { PuffLoader } from 'react-spinners';

const Spinner = () => {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <PuffLoader
        color="#3B82F6"  // Blue color
        size={80}
      />
    </div>
  )
}

export default Spinner
