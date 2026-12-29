import CourseInfo from "./CourseInfo"
import Header from "./Header"
import StudentProfile from "./StudentProfile"

const StudentDashboard = () => {
  return (
    <>
   
    <br />
    <hr />
    <br />
     <h1 className="text-3xl text-center mb-2">Assignment 7</h1>    
    <div className="border-4 w-2xl text-center mx-auto mt-8">
        
    <Header />
    <StudentProfile />
    <CourseInfo />
    </div>
    <br /><br />
    </>
  )
}

export default StudentDashboard