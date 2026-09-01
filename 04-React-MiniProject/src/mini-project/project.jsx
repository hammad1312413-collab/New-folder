import React from "react";
import "./project.css";

const Project = ({
    img,
    company,
    time,
    title,
    type,
    type1,
    location,
    salary
}) => {
    return (
        <div className="card">

            <div className="upper">

                <div className="top">
                    <img src={img} alt={company} />

                    
                        <label className="check">
                            <input type="checkbox" />
                            save
                        </label>
                   
                </div>

                <p className="company">
                    {company} <span>{time}</span>
                </p>

                <h2>{title}</h2>

                <div className="tags">
                    <span>{type}</span>
                    <span>{type1}</span>
                </div>

            </div>

            <div className="lower">

                <div>
                    <h3>{salary}</h3>
                    <p>{location}</p>
                </div>

                <button className="apply">
                    Apply now
                </button>

            </div>

        </div>
    );
};

export default Project;