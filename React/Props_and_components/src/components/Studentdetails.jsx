const Studentdetails = (Studentdetails) => {
    return (
        <>
            <div className=" border-2 border-red-300 p-4 rounded-lg shadow-md w-md gap-8 ">
                <div className="border border-amber-300 p-4 rounded-lg shadow-md w-1/3 gap-8 ">
                    <div className="flex border-2 border-red-300 items-center mb-4 gap-24 ">Student Details
                        <p>
                            <span className="font-bold ">Name:</span> {Studentdetails.name}
                        </p>
                        <p>
                            <span className="font-bold">Age:</span> {Studentdetails.age}
                        </p>
                    </div>
                </div>
            </div>

        </>
    );
}

export default Studentdetails;