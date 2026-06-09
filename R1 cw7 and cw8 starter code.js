//-----------------------------REACT CW7 Starter Code:--------------------------------------------

function ProfileCard() {
  return (
    <div>
      <h2>___</h2>           {/* your full name */}
      <p>Grade: ___</p>      {/* your grade, e.g. 9th */}
      <p>Hobby: ___</p>      {/* something you enjoy */}
    </div>
  );
}

export default function App() {
  return (
    <div>
      <h1>My React Profile</h1>
      <ProfileCard />        {/* STEP 4: component used here */}
    </div>
  );
}

//-----------------------------React Cw8 Starter Code:-----------------------------------------------------


function StudentCard(props) {
  return (
    <div style={{ border: "1px solid gray", margin: "8px", padding: "8px" }}>
      <h3>___</h3>       
      <p>Grade: ___</p>   
      <p>Hobby: ___</p>   
    </div>
  );
}

export default function App() {
  return (
    <div>
      <h1>Student Cards</h1>

      {/* STEP 3: render 3 StudentCards with different prop values */}
      <StudentCard name="___" grade="___" hobby="___" />
      <StudentCard name="___" grade="___" hobby="___" />
      <StudentCard name="___" grade="___" hobby="___" />
    </div>
  );
}
