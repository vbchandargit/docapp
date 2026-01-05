import { useEffect, useState } from "react";
import API from "../../api/axios";

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      const { data } = await API.get("/appointments/my");
      setAppointments(data);
    };
    fetchAppointments();
  }, []);

  return (
    <div>
      <h2>My Appointments</h2>
      {appointments.map((app) => (
        <div key={app._id}>
          <p>Doctor: {app.doctor?.name}</p>
          <p>Date: {new Date(app.date).toDateString()}</p>
        </div>
      ))}
    </div>
  );
}
