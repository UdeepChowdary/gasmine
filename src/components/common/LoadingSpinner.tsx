const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400">Loading...</p>
        <p className="text-xs text-gray-500 mt-2">If this takes too long, check browser console (F12)</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;

