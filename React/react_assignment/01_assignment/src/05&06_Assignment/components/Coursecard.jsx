const Coursecard = () => {
    const courseimg = "https://static.vecteezy.com/system/resources/thumbnails/072/929/774/small_2x/a-finger-touches-a-digital-screen-displaying-a-web-development-interface-with-icons-representing-coding-cloud-computing-database-and-website-design-symbolizing-innovation-and-technological-advancement-photo.jpg";
    const isEnrollmentClosed = "false";
    const availableSeats = 15;

    return (
        <>

            <h1 className="text-3xl text-center">Assignment 6</h1>
            <div className="card border-4 w-3/6  mx-auto mt-3">
                <img src={courseimg} alt="course" className="mx-auto object-cover p-4" />
                <button className=" bg-blue-500 ml-75 w-60 p-3 rounded-4xl " disabled={isEnrollmentClosed}>Enroll Now</button>
                <p className="text-green-600 text-lg text-center"> {availableSeats > 0 ? "seat available" : "Enrollment Full"}</p>

            </div>
            <br />
        </>
    )
}

export default Coursecard