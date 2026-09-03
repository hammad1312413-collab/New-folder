import React from "react";
import "./project.css";

const Project = (props) => {

    return (
        <div className="card">

            <div className="upper">

                <div className="top">
                    <img src={props.img} alt={props.company} />


                    <label className="check">
                        <input type="checkbox" />
                        save
                    </label>

                </div>

                <p className="company">
                    {props.company} <span>{props.time}</span>
                </p>

                <h2>{props.title}</h2>

                <div className="tags">
                    <span>{props.type}</span>
                    <span>{props.type1}</span>
                </div>

            </div>

            <div className="lower">

                <div>
                    <h3>{props.salary}</h3>
                    <p>{props.location}</p>
                </div>

                <button className="apply">
                    Apply now
                </button>

            </div>

        </div>
    );
};

export default Project;