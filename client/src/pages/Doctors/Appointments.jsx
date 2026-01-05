import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { setHours, setMinutes } from "date-fns";
import API from "../../api/axios";

const Appointments = () => {
  const { id } = useParams();
  const [docInfo, setDocInfo] = useState({});
  const [selectedDateTime, setSelectedDateTime] = useState(new Date());

  useEffect(() => {
    const fetchDoctor = async () => {
      const { data } = await API.get(`/doctors`);
      const doctor = data.find((doc) => doc._id === id);
      setDocInfo(doctor);
    };
    fetchDoctor();
  }, [id]);

  const handleBooking = async () => {
    const userId = "6754abcd1234ef56789"; // later from auth
    await API.post("/appointments", {
      userId,
      doctorId: docInfo._id,
      dateTime: selectedDateTime,
    });
    alert("Appointment booked!");
  };

  return (
    <div className="container docinfo-container">
      <div className="row m-3">
        {/* Left: doctor info */}
        <div className="col-md-3 d-flex flex-column justify-content-center align-items-center">
          <img src={docInfo?.pic} alt="docImage" height={200} width={200} />
          <h6>{docInfo?.name}</h6>
          <h6>{docInfo?.department}</h6>
          <h6 className={docInfo?.availability ? "text-success" : "text-danger"}>
            {docInfo?.availability ? "Available" : "Not Available"}
          </h6>
        </div>

        {/* Right: booking */}
        <div className="col-md-8 d-flex flex-column justify-content-center m-3">
          <h6>Select Your Booking Date & Time 👇</h6>
          <DatePicker
            className="calender"
            minDate={new Date()}
            selected={selectedDateTime}
            onChange={(date) => setSelectedDateTime(date)}
            showTimeSelect
            timeFormat="h:mm aa"
            timeIntervals={30}
            dateFormat="d-MMMM-yyyy h:mm aa"
            timeCaption="Time"
            minTime={new Date()}
            maxTime={setHours(setMinutes(new Date(), 30), 22)}
          />
          <p>
            Your Selected Booking:{" "}
            {selectedDateTime ? selectedDateTime.toLocaleString() : "Please select a date & time"}
          </p>
          <button
            className="btn btn-primary w-50"
            disabled={!docInfo?.availability}
            onClick={handleBooking}
          >
            {docInfo?.availability ? "Book Now" : "Doctor Not Available"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Appointments;
