import React, { useState, useEffect } from "react";
import JobLoader from "../Components/JobLoader";
import EmployerLoader from "../Components/EmployerLoader";
import CommonLoader from "../Components/CommonLoader";

const Demo = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call or data fetch
    const timer = setTimeout(() => {
      setLoading(false); // hide loader after 3s
    }, 3000);

    return () => clearTimeout(timer); // cleanup
  }, []);

  return (
    <>
      {/* Loader overlay */}
      <JobLoader loading={loading} />
      {/* <EmployerLoader loading={loading} /> */}
      {/* <CommonLoader/> */}
      {/* Content */}
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h1>Welcome to the Job Portal Demo</h1>
        <p>This content is visible once loading is complete.</p>
      </div>
    </>
  );
};

export default Demo;
