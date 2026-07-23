import { useEffect, useState } from "react";
import axiosClient from "../services/axiosClient";

import {
  FileText,
  CheckCircle,
  Clock3,
  AlertTriangle
} from "lucide-react";

function StatsSection() {

  const [stats, setStats] = useState({
    totalComplaints: 0,
    resolved: 0,
    pending: 0,
    inProgress: 0
  });

  useEffect(() => {

    fetchStats();

  }, []);

  const fetchStats = async () => {

    try {

      const response = await axiosClient.get(
        "/complaintproblem/stats"
      );

      setStats(response.data);

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <section className="bg-base-200 py-20">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-14">

          <h2 className="text-4xl font-bold">

            Community Impact Dashboard

          </h2>

          <p className="text-gray-500 mt-3">

            Real-time complaint statistics

          </p>

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Total */}

          <div className="card bg-base-100 shadow-xl">

            <div className="card-body items-center">

              <FileText
                size={40}
                className="text-primary"
              />

              <h2 className="text-5xl font-bold">

                {stats.totalComplaints}

              </h2>

              <p className="font-semibold">

                Total Complaints

              </p>

            </div>

          </div>

          {/* Solved */}

          <div className="card bg-base-100 shadow-xl">

            <div className="card-body items-center">

              <CheckCircle
                size={40}
                className="text-success"
              />

              <h2 className="text-5xl font-bold">

                {stats.resolved}

              </h2>

              <p className="font-semibold">

                Resolved

              </p>

            </div>

          </div>

          {/* Pending */}

          <div className="card bg-base-100 shadow-xl">

            <div className="card-body items-center">

              <AlertTriangle
                size={40}
                className="text-error"
              />

              <h2 className="text-5xl font-bold">

                {stats.pending}

              </h2>

              <p className="font-semibold">

                Pending

              </p>

            </div>

          </div>

          {/* Progress */}

          <div className="card bg-base-100 shadow-xl">

            <div className="card-body items-center">

              <Clock3
                size={40}
                className="text-warning"
              />

              <h2 className="text-5xl font-bold">

                {stats.inProgress}

              </h2>

              <p className="font-semibold">

                In Progress

              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default StatsSection;