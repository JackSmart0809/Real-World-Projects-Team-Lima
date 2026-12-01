import { useSearchParams } from "react-router-dom";
import Hero from "../../../components/academics/Hero.tsx";
// import LatestProjects from "../../components/academics/LatestProjects.tsx";
// import AllProjects from "../../components/academics/AllProjects.tsx";

export default function AcademicsHome() {
    const [params] = useSearchParams();
    const name = params.get("name") ?? "Gillian";


    return (
        <>
            <Hero name={name} />
            {/*<LatestProjects/>*/}
            {/*<AllProjects/>*/}
        </>
    )
}