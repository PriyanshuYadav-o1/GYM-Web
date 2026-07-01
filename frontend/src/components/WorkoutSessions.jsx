import React from "react";

const WorkoutSessions = () => {
return ( <section className="workout_session">
  <div className="wrapper"> <h1>TOP WORKOUT SESSIONS</h1>
  <p>
    Transform your body and elevate your fitness journey with our 
    professionally designed workout programs. Whether your goal is 
    building muscle, losing weight, improving endurance, or boosting 
    overall health, our expert trainers provide the guidance and 
    motivation you need to succeed. 
    </p> 
    <img src="/img5.jpg" alt="Gym Workout Session" /> 
    </div>

  <div className="wrapper">
    <h1>FEATURED BOOTCAMPS</h1>
    <p>
      Join our specialized bootcamp programs and experience dynamic,
      high-energy training sessions that challenge your limits and help
      you achieve faster results in a supportive community environment.
    </p>

    <div className="bootcamps">
      <div>
        <h4>Strength & Muscle Building</h4>
        <p>
          Develop lean muscle mass, increase strength, and improve overall
          body performance with structured resistance training programs.
        </p>
      </div>

      <div>
        <h4>Weight Loss Transformation</h4>
        <p>
          Burn calories efficiently through targeted cardio workouts and
          fitness plans designed to support healthy and sustainable fat
          loss.
        </p>
      </div>

      <div>
        <h4>HIIT Performance Training</h4>
        <p>
          Boost endurance, stamina, and cardiovascular fitness with
          high-intensity interval training that delivers maximum results
          in less time.
        </p>
      </div>

      <div>
        <h4>Functional Fitness Program</h4>
        <p>
          Improve mobility, balance, flexibility, and coordination through
          exercises that enhance everyday movement and athletic ability.
        </p>
      </div>

      <div>
        <h4>Cross Training Challenge</h4>
        <p>
          Combine strength, agility, and endurance workouts to achieve
          peak physical performance and break through fitness plateaus.
        </p>
      </div>

      <div>
        <h4>Core & Abs Conditioning</h4>
        <p>
          Strengthen your core muscles, improve posture, and build a
          stronger foundation for sports and daily activities.
        </p>
      </div>
    </div>
  </div>
</section>

);
};

export default WorkoutSessions;
