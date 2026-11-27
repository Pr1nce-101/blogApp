import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";

export default function Hero(){
    return(
            <Container className="flex flex-col items-center text-center m-30">
                <SectionHeading
                    title="Welcome to the team"
                    subtitle="This is where we share updates and see what the team is up to."
                    titleClassName="text-5xl sm:text-7xl"
                />

                <div className="mt-8">
                    <Button to="/community">Explore the community</Button>
                </div>
            </Container>
    );
}