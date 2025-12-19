import React from "react";

type DeleteModalProps = {
  setShowdeletemodal: (value: boolean) => void;
  selectedId: string;
    onDelete:()=>void
};

const Deletemodal: React.FC<DeleteModalProps> = ({
  setShowdeletemodal,
  selectedId,
  onDelete
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-11/12 max-w-md p-6 animate-fadeIn">
        
        {/* Header */}
        <div className="flex justify-between items-center border-b pb-3">
          <h3 className="text-xl font-semibold text-red-600">Confirm Deletion</h3>
          <button
            className="text-gray-400 hover:text-gray-600 transition"
            onClick={() => setShowdeletemodal(false)}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="my-4 text-center">
          <p className="text-gray-700 text-base">
            Are you sure you want to delete this product? <br /> 
            This action cannot be undone.
          </p>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
            onClick={() => setShowdeletemodal(false)}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            onClick={onDelete}
          >
            Yes, Delete
          </button>
        </div>

      </div>
    </div>
  );
};

export default Deletemodal;
