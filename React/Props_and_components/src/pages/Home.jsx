import Studentdetails from "../components/Studentdetails";

const Home = () => {
    return (
        <>
            <div className="flex flex-col items-center justify-center gap-4">
                <Studentdetails name="Sumit" age="24" />
                <Studentdetails name="Tarun" age="22" />
                <Studentdetails name="Mahi" age="19" />
            </div>
        </>
    );
};
export default Home;
