import { useForm } from "react-hook-form";
import { FileText } from "lucide-react";
import { useDispatch } from "react-redux";
import { createComplaint } from "../../redux/complaintSlice";

function ComplaintForm() {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    const complaintData = {
      title: data.title,
      description: data.description,
      category: data.category,

      location: {
        state: "Odisha",
        city: "Bhubaneswar",
        area: data.area,
      },
    };

    const result = await dispatch(
      createComplaint(complaintData)
    );

    if (createComplaint.fulfilled.match(result)) {
      alert("Complaint Created Successfully");
      reset();
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-[28px] p-8 shadow-sm">

      <div className="flex items-center gap-3">
        <FileText className="text-indigo-600" />

        <h2 className="text-3xl font-bold text-slate-900">
          Lodge Incident Form
        </h2>
      </div>

      <p className="text-slate-500 mt-2">
        Submit localized incidents to trigger dispatcher routing
      </p>

      <div className="border-b border-slate-200 my-6"></div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >

        {/* Title */}

        <div>
          <label className="font-medium text-slate-700">
            Incident Title
          </label>

          <input
            {...register("title", {
              required: true,
            })}
            placeholder="Enter complaint title"
            className="w-full h-14 mt-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-black outline-none focus:border-indigo-500"
          />
        </div>

        {/* Description */}

        <div>
          <label className="font-medium text-slate-700">
            Detailed Description
          </label>

          <textarea
            {...register("description", {
              required: true,
            })}
            rows={5}
            placeholder="Describe the issue in detail"
            className="w-full mt-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-black outline-none focus:border-indigo-500"
          />
        </div>

        {/* Category */}

        <div>
          <label className="font-medium text-slate-700">
            Category
          </label>

          <select
            {...register("category")}
            className="w-full mt-2 h-14 rounded-xl border border-slate-200 bg-slate-50 px-4 text-black"
          >
            <option value="road">Road</option>

            <option value="water">
              Water
            </option>

            <option value="garbage">
              Garbage
            </option>

            <option value="electricity">
              Electricity
            </option>

            <option value="streetlight">
              Streetlight
            </option>
          </select>
        </div>

        {/* Area */}

        <div>
          <label className="font-medium text-slate-700">
            Area / Landmark
          </label>

          <input
            {...register("area")}
            placeholder="Enter Area / Landmark"
            className="w-full h-14 mt-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-black outline-none focus:border-indigo-500"
          />
        </div>

        {/* Submit Button */}

        <button
          type="submit"
          className="w-full h-14 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition"
        >
          Lodge Complaint Case
        </button>

      </form>
    </div>
  );
}

export default ComplaintForm;