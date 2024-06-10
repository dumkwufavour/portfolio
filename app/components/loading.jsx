import React from 'react';

const Loading = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
    <div className="w-8 h-8 border-4 border-blue-500 border-solid border-t-transparent rounded-full animate-spin"></div>
  </div>
);

export default Loading;
