import CompanyHero from '../../../components/academics/CompanyHero.tsx'
import CompanyInformation from "../../../components/academics/companyInformation.tsx";

export default function AcademicsCard() {
    return (
        <section className="bg-[#C9CBF6]">
            <CompanyHero/>
            <CompanyInformation/>
        </section>
    )
}