import { useState } from "react";
import { Plus } from "lucide-react";
import CreateAdminModal from "./CreateAdminModal";

function AdminTable() {

  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <div className="bg-base-100 rounded-[40px] shadow p-8 mt-8">

        <div className="flex justify-between items-center mb-8">

          <div>

            <h2 className="text-3xl font-bold">

              Admin Management

            </h2>

            <p className="text-gray-500 mt-2">

              Create and manage administrators.

            </p>

          </div>

          <button
            className="btn btn-primary rounded-xl"
            onClick={() => setOpenModal(true)}
          >

            <Plus size={18} />

            Create Admin

          </button>

        </div>

        <div className="overflow-x-auto">

          <table className="table">

            <thead>

              <tr>

                <th>Name</th>

                <th>Email</th>

                <th>State</th>

                <th>City</th>

                <th>Categories</th>

                <th>Status</th>

                <th>Action</th>

              </tr>

            </thead>

            <tbody>

              <tr>

                <td
                  colSpan={7}
                  className="text-center py-10 text-gray-500"
                >

                  No admins available.

                </td>

              </tr>

            </tbody>

          </table>

        </div>

      </div>

      <CreateAdminModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
      />
    </>
  );
}

export default AdminTable;