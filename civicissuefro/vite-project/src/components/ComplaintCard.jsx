import { MapPin, Eye } from "lucide-react";

function ComplaintCard({ complaint }) {

  const getStatusClass = (status) => {

    if (status === "solved") {
      return "badge-success";
    }

    if (status === "in_progress") {
      return "badge-warning";
    }

    return "badge-error";
  };

  return (
    <div className="bg-base-100 border rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300 h-full flex flex-col">

      {/* Main Content */}
      <div className="p-6 flex flex-col flex-grow">

        {/* Category + Status */}
        <div className="flex justify-between items-center mb-4">

          <span className="badge badge-outline badge-lg">
            {complaint.category}
          </span>

          <span
            className={`badge badge-lg ${getStatusClass(
              complaint.status
            )}`}
          >
            {complaint.status.replace("_", " ")}
          </span>

        </div>

        {/* Title */}
        <h2 className="text-xl font-bold mb-3 min-h-[56px]">
          {complaint.title}
        </h2>

        {/* Description */}
        <div className="h-20 mb-5">

          <p className="text-gray-500 line-clamp-3">
            {complaint.description}
          </p>

        </div>

        {/* Location */}
        <div className="bg-base-200 rounded-xl px-4 py-3 flex items-center gap-2">

          <MapPin size={18} />

          <span className="text-sm">
            {complaint.location.area},{" "}
            {complaint.location.city},{" "}
            {complaint.location.state}
          </span>

        </div>

      </div>

      {/* Footer */}
      <div className="border-t px-6 py-4 flex justify-between items-center">

        <span className="text-sm text-gray-500">

          {new Date(
            complaint.createdAt
          ).toLocaleDateString()}

        </span>

        <button className="btn btn-primary btn-sm">

          <Eye size={16} />

          Details

        </button>

      </div>

    </div>
  );
}

export default ComplaintCard;