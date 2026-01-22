import type React from "react";

interface AccessDebuggerProps {
  editions: any[];
  isVisible?: boolean;
}

const AccessDebugger: React.FC<AccessDebuggerProps> = ({
  editions,
  isVisible = false,
}) => {
  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 bg-black text-white p-4 rounded-lg max-w-md max-h-96 overflow-auto z-50">
      <h3 className="font-bold mb-2">Access Debug Info</h3>
      <div className="text-xs space-y-2">
        {editions.map((edition, index) => (
          <div key={index} className="border-b border-gray-600 pb-2">
            <div>
              <strong>Title:</strong> {edition.title}
            </div>
            <div>
              <strong>ID:</strong> {edition._id}
            </div>
            <div>
              <strong>Has Access:</strong> {String(edition.hasAccess)}
            </div>
            <div>
              <strong>Is Purchased:</strong> {String(edition.isPurchased)}
            </div>
            <div>
              <strong>Has Subscription:</strong>{" "}
              {String(edition.hasSubscription)}
            </div>
            <div>
              <strong>Access Status:</strong> {edition.accessStatus}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AccessDebugger;
