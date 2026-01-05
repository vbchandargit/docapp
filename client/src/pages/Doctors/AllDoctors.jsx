import React, { useEffect, useState } from "react";
import "./AllDoctors.css";
import { NavLink } from "react-router-dom";
import API from "../../api/axios";

const AllDoctors = () => {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchDoctors = async () => {
      const { data } = await API.get("/doctors");
      setDoctors(data);
    };
    fetchDoctors();
  }, []);

  return (
    <div className="container doc-container">
      <h4 className="text-center text-success mt-3 mb-4">
        Select a Doctor and book your appointment online now!
      </h4>
      <div className="row justify-content-center">
        {doctors.map((d) => (
          <div className="col-md-3 col-sm-6 mb-4" key={d._id}>
            <div className="card h-100 text-center" style={{ cursor: "pointer" }}>
              <NavLink to={`/doctors/${d._id}`}>
                <img
                  src={d.pic}
                  alt={d.name}
                  className="card-img-top mx-auto mt-3"
                  style={{ width: "150px", height: "150px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h6>{d.name}</h6>
                  <p>{d.department}</p>
                </div>
                <div className="card-footer">
                  <p className={d.availability ? "text-success" : "text-danger"}>
                    {d.availability ? "Available" : "Not Available"}
                  </p>
                </div>
              </NavLink>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllDoctors;
