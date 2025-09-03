import React from "react";

// Import icons (use relative paths)
import Step1Icon from "@/assets/19.png";
import Step2Icon from "@/assets/20.png";
import Step3Icon from "@/assets/21.png";

const Steps = () => {
  const steps = [
    {
      icon: Step1Icon,
      title: "Step 1",
      description: (
        <>
          The first step is to join <strong>Latino Hustlers Academy</strong>. Pay
          once, get lifetime access to the full program, community, and support
          all for just $19.
        </>
      ),
      style: { width: "25px", height: "19px" }, // ✅ Step 1 dimensions
    },
    {
      icon: Step2Icon,
      title: "Step 2",
      description: (
        <>
          Learn how to become a Virtual Assistant, Project Manager, or Recruiter{" "}
          <strong>even if you’re starting from zero</strong>. Follow a step-by-step
          plan built by someone who did it.
        </>
      ),
      style: { width: "29px", height: "27px" }, // ✅ Step 2 dimensions
    },
    {
      icon: Step3Icon,
      title: "Step 3",
      description: (
        <>
          Stick to the process, apply what you learn, and don’t quit. Most people
          fail because they give up too early. You’re here to change that.
        </>
      ),
      style: { width: "35px", height: "25px" }, // ✅ Step 3 dimensions
    },
  ];

  return (
    <div
      style={{
        width: "100%",
        backgroundColor: "#000",
        color: "#fff",
        padding: "60px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "40px",
          textAlign: "center",
        }}
      >
        {steps.map((step, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "16px",
            }}
          >
            {/* Title + Icon side by side */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                justifyContent: "center",
              }}
            >
              <img
                src={step.icon}
                alt={step.title}
                style={step.style} // ✅ unique per step
              />
              <h3 style={{ fontSize: "20px", fontWeight: 600 }}>{step.title}</h3>
            </div>

            {/* Description */}
            <p
              style={{
                color: "#d1d5db",
                fontSize: "18px",
                lineHeight: "1.6",
                maxWidth: "350px",
              }}
            >
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Steps;
