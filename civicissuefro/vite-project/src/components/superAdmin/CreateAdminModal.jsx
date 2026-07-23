import { useState } from "react";
import { X } from "lucide-react";

function CreateAdminModal({
  isOpen,
  onClose,
}) {

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    emailId: "",
    password: "",
  });

  const handleChange = (e) => {

    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    console.log(formData);

  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 px-4">

      <div className="bg-base-100 rounded-[32px] shadow-xl w-full max-w-xl p-8 relative">

        <button
          onClick={onClose}
          className="btn btn-circle btn-sm btn-ghost absolute top-5 right-5"
        >

          <X size={18} />

        </button>

        <h2 className="text-3xl font-bold">

          Create Admin

        </h2>

        <p className="text-gray-500 mt-2 mb-8">

          Add a new administrator.

        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            className="input input-bordered w-full"
            value={formData.firstName}
            onChange={handleChange}
          />

          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            className="input input-bordered w-full"
            value={formData.lastName}
            onChange={handleChange}
          />

          <input
            type="email"
            name="emailId"
            placeholder="Email Address"
            className="input input-bordered w-full"
            value={formData.emailId}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="input input-bordered w-full"
            value={formData.password}
            onChange={handleChange}
          />

          <div className="flex justify-end gap-4 pt-4">

            <button
              type="button"
              className="btn btn-outline"
              onClick={onClose}
            >

              Cancel

            </button>

            <button
              type="submit"
              className="btn btn-primary"
            >

              Create Admin

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default CreateAdminModal;