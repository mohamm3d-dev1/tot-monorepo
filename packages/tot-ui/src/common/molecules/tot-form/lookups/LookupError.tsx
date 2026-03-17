"use client";
interface IProps {
  message: string;
  isLoading: boolean;
  handleRetry: () => void;
}
export const LookupError = ({ message, isLoading, handleRetry }: IProps) => {
  return (
    <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-md">
      <div className="flex flex-col gap-2 items-center">
        <p className="text-sm font-medium text-red-800">{message}</p>
        <button
          onClick={handleRetry}
          type="button"
          className="px-3 py-1 text-sm font-medium text-red-700 bg-red-100 hover:bg-red-200 rounded transition-colors"
          disabled={isLoading}
        >
          {isLoading ? "Loading..." : "Retry"}
        </button>
      </div>
    </div>
  );
};
