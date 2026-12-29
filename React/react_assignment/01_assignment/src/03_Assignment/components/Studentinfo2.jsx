const Studentinfo2 = () => {
    const studentname="Amit";
    const sub1=80;
    const sub2=75;
    const sub3=90;


    // ---------------------
    const coursename="web development";
    const coursefee=5000;
    const numberofstudent=4;

  return (
    <>
    <h1 className="text-3xl text-center">Assignment 4</h1>
    <div className="border-4 w-80 text-center">
        <h2>student name:{studentname}</h2>
        <p>sub1: {sub1}</p>
        <p>sub2: {sub2}</p>
        <p>sub3: {sub3}</p>
        <p>totalmarks: {sub1+sub2+sub3}</p>
    </div>
    <br />
    <div className="border-4 w-80">
    <p>coursename:{coursename}</p>
    <p>coursefee:{coursefee}</p>
    <p>numberofstudent:{numberofstudent}</p>
    <p>total feee:{coursefee*numberofstudent}</p>
    </div>
    <br />
    <hr />
    </>
  )
}

export default Studentinfo2