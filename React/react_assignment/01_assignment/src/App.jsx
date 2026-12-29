import Student from "./01_Assignment/components/Student"
import Welcome from "./01_Assignment/components/Welcome"
import Course from "./02_Assignment/components/Course"
import Training from "./02_Assignment/components/Training"
import Studentinfo from "./03_Assignment/components/Studentinfo"
import Studentinfo2 from "./03_Assignment/components/Studentinfo2"
import Coursecard from "./05&06_Assignment/components/Coursecard"
import Studentinfo3 from "./05&06_Assignment/components/Studentinfo3"
import StudentDashboard from "./07_Assignment/components/StudentDashboard"

const App = () => {
  return (
    <>
      <Welcome />
      <Student />
      <Course />
      <Training />
      <Studentinfo />
      <Studentinfo2 />
      <Studentinfo3 />
      <Coursecard />
      <StudentDashboard />
    </>
  )
}

export default App