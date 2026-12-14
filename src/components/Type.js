import React from "react";
import { Typewriter } from "react-simple-typewriter";

const Type = () => {
  return (
    <h2 className="typewriter">
      <Typewriter
        words={[
          "Software Engineer 💻",
          "Embedded Systems Developer ⚙️",
          "Web Development 🌐",
          "Verification & Testing 🧪",
          "Project Management 📋",
          "Effective Communicator 💬",
          "Avid Learner 📚",
          "Problem Solver 🔍",
          "Systems Engineering 🛠️"
        ]}
        loop={0}
        cursor
        cursorStyle="|"
        typeSpeed={70}
        deleteSpeed={50}
        delaySpeed={1500}
      />
    </h2>
  );
};

export default Type;