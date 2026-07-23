import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  MapPin,
  Pencil,
  Trash2,
  Save,
  X
} from "lucide-react";

import {
  updateComplaint,
  deleteComplaint
} from "../../redux/complaintSlice";

function ComplaintItem({ complaint }) {

  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);

  const [title, setTitle] = useState(
    complaint.title
  );

  const [description, setDescription] = useState(
    complaint.description
  );

  const statusColor = {
    not_solved:
      "bg-red-100 text-red-700",

    in_progress:
      "bg-blue-100 text-blue-700",

    solved:
      "bg-green-100 text-green-700",
  };

  const handleSave = async () => {

    const result = await dispatch(
      updateComplaint({
        id: complaint._id,
        complaintData: {
          title,
          description,
        },
      })
    );

    if (updateComplaint.fulfilled.match(result)) {
      setIsEditing(false);
    }
  };

  const handleDelete = async () => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this complaint?"
    );

    if (!confirmDelete) return;

    dispatch(deleteComplaint(complaint._id));
  };

  return (
    <div className="bg-white border border-slate-200 rounded-[24px] overflow-hidden hover:shadow-md transition">

      <div className="p-6">

        <div className="flex justify-between gap-4">

          <div className="flex-1">

            <p className="text-xs text-slate-400">
              ID : #{complaint._id.slice(-6)}
            </p>

            {/* TITLE */}

            {isEditing ? (
              <input
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
                className="w-full mt-2 border rounded-xl p-3 text-black"
              />
            ) : (
              <h3 className="font-bold text-xl text-slate-900 mt-2">
                {complaint.title}
              </h3>
            )}

            {/* DESCRIPTION */}

            {isEditing ? (
              <textarea
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
                rows={3}
                className="w-full mt-3 border rounded-xl p-3 text-black"
              />
            ) : (
              <p className="text-slate-500 mt-2 line-clamp-2">
                {complaint.description}
              </p>
            )}

            {/* LOCATION */}

            <div className="flex items-center gap-2 mt-4 text-indigo-600 font-medium">

              <MapPin size={16} />

              {complaint.location.area},{" "}
              {complaint.location.city}

            </div>

            {/* CATEGORY */}

            <div className="mt-3">

              <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-sm font-medium capitalize">

                {complaint.category}

              </span>

            </div>

          </div>

          {/* STATUS */}

          <span
            className={`px-4 py-2 rounded-full h-fit text-sm font-semibold ${
              statusColor[complaint.status]
            }`}
          >
            {complaint.status === "not_solved"
              ? "Not Solved"
              : complaint.status === "in_progress"
              ? "In Progress"
              : "Solved"}
          </span>

        </div>

      </div>

      {/* FOOTER */}

      <div className="border-t border-slate-200 px-6 py-4 flex justify-between items-center">

        <span className="text-slate-400 text-sm">

          Filed on{" "}
          {new Date(
            complaint.createdAt
          ).toLocaleDateString()}

        </span>

        {complaint.status !== "solved" && (

          <div className="flex gap-3">

            {isEditing ? (
              <>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 rounded-xl bg-green-600 text-white hover:bg-green-700 flex items-center gap-2"
                >
                  <Save size={15} />
                  Save
                </button>

                <button
                  onClick={() => {
                    setIsEditing(false);
                    setTitle(complaint.title);
                    setDescription(
                      complaint.description
                    );
                  }}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-600 hover:bg-slate-100 flex items-center gap-2"
                >
                  <X size={15} />
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() =>
                    setIsEditing(true)
                  }
                  className="px-4 py-2 rounded-xl border border-indigo-200 text-indigo-600 hover:bg-indigo-50 flex items-center gap-2"
                >
                  <Pencil size={15} />
                  Edit
                </button>

                <button
                  onClick={handleDelete}
                  className="px-4 py-2 rounded-xl border border-red-200 text-red-500 hover:bg-red-50 flex items-center gap-2"
                >
                  <Trash2 size={15} />
                  Delete
                </button>
              </>
            )}

          </div>

        )}

      </div>

    </div>
  );
}

export default ComplaintItem;