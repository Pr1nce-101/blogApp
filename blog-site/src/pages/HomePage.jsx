import Announcements from "../home/Annoucements";
import Faq from "../home/Faq";
import Hero from "../home/Hero";
import HouseRules from "../home/HouseRules";
import HowItWorks from "../home/HowItWorks";
import Join from "../home/Join";
import Latest from "../home/Latest";


export default function HomePage(){
    return(
        <section>
            <Hero/>
            <Announcements/>
            <Latest/>
            <HowItWorks/>
            <HouseRules/>
            <Faq/>
            <Join/>
        </section>
    );
}