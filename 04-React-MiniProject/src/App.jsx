import React from "react";
import Project from "./mini-project/project.jsx";
import "./App.css";

const App = () => {

    const jobs = [
        {
            img: "https://th.bing.com/th/id/OIP.douAQqLQCydHXDqsPfOcpwHaEK?w=315&h=180&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3",
            company: "Amazon",
            time: "5 days ago",
            title: "Senior UI/UX Designer",
            type: "Part-Time",
            type1: "Senior Level",
            location: "Mumbai, India",
            salary: "$120/hr"
        },
        {
            img: "https://th.bing.com/th/id/OIP.D87mhlo809asaByzh6q5hgHaDt?w=284&h=174&c=7&r=0&o=7&dpr=2&pid=1.7&rm=3",
            company: "Google",
            time: "2 days ago",
            title: "Frontend Developer",
            type: "Full-Time",
            type1: "Mid Level",
            location: "Bangalore, India",
            salary: "$100/hr"
        },
        {
            img: "https://th.bing.com/th?q=Microsoft+Edge+Pic&w=120&h=120&c=1&rs=1&qlt=70&r=0&o=7&cb=1&dpr=2&pid=InlineBlock&rm=3&mkt=en-WW&cc=PK&setlang=en&adlt=moderate&t=1&mw=247",
            company: "Microsoft",
            time: "1 week ago",
            title: "React Developer",
            type: "Full-Time",
            type1: "Senior Level",
            location: "Hyderabad, India",
            salary: "$110/hr"
        },
        {
            img: "https://th.bing.com/th?q=Meta+Business+Logo.png&w=120&h=120&c=1&rs=1&qlt=70&r=0&o=7&cb=1&dpr=2&pid=InlineBlock&rm=3&mkt=en-WW&cc=PK&setlang=en&adlt=moderate&t=1&mw=247",
            company: "Meta",
            time: "3 days ago",
            title: "Product Designer",
            type: "Part-Time",
            type1: "Junior Level",
            location: "Delhi, India",
            salary: "$90/hr"
        },
        {
            img: "https://th.bing.com/th?q=Netflix+Original+Logo&w=120&h=120&c=1&rs=1&qlt=70&r=0&o=7&cb=1&dpr=2&pid=InlineBlock&rm=3&mkt=en-WW&cc=PK&setlang=en&adlt=moderate&t=1&mw=247",
            company: "Netflix",
            time: "4 days ago",
            title: "UI Designer",
            type: "Full-Time",
            type1: "Mid Level",
            location: "Pune, India",
            salary: "$105/hr"
        },
        {
            img: "data:image/webp;base64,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",
            company: "Apple",
            time: "6 days ago",
            title: "Frontend Engineer",
            type: "Full-Time",
            type1: "Senior Level",
            location: "Chennai, India",
            salary: "$130/hr"
        }
    ];

    return (
        <div className="parent">
            {jobs.map(function (elem) {
                return <Project
                    img={elem.img}
                    company={elem.company}
                    time={elem.time}
                    title={elem.title}
                    type={elem.type}
                    type1={elem.type1}
                    location={elem.location}
                    salary={elem.salary}

                />
            })}
        </div>
    );
};

export default App;