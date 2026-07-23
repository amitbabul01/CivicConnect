import {
  Users,
  ClipboardList,
  Clock3,
  CheckCircle2,
} from "lucide-react";

const stats = [
  {
    title: "Total Admins",
    value: 0,
    icon: Users,
  },
  {
    title: "Total Complaints",
    value: 0,
    icon: ClipboardList,
  },
  {
    title: "Pending",
    value: 0,
    icon: Clock3,
  },
  {
    title: "Resolved",
    value: 0,
    icon: CheckCircle2,
  },
];

function StatsCards() {
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

      {stats.map((item) => {

        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="bg-base-100 rounded-3xl shadow p-7 hover:shadow-lg transition"
          >

            <div className="flex justify-between items-center">

              <div>

                <p className="text-gray-500">

                  {item.title}

                </p>

                <h2 className="text-4xl font-bold mt-2">

                  {item.value}

                </h2>

              </div>

              <div className="bg-indigo-100 p-4 rounded-2xl">

                <Icon
                  size={32}
                  className="text-indigo-700"
                />

              </div>

            </div>

          </div>
        );

      })}

    </div>
  );
}

export default StatsCards;