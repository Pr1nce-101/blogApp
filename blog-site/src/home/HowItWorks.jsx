import Container from "../ui/Container";
import IconCircle from "../ui/IconCircle";
import SectionHeading from "../ui/SectionHeading";

const steps = [
  { id: 1, title: 'Log in', text: 'Your admin creates your account. Sign in with it.' },
  { id: 2, title: 'Post something', text: 'Share an update, a problem, a thought or a joke' },
  { id: 3, title: 'Interact', text: 'Like, dislike and comment on what teammates post' },
]

function Step({ number, title, text }) {
  return (
    <div>
      <IconCircle tone="teal" size="lg">{number}</IconCircle>
      <h3 className="mt-5 text-xl font-semibold text-cream">{title}</h3>
      <p className="mt-2 leading-relaxed text-clay">{text}</p>
    </div>
  )
}

export default function HowItWorks(){
    return(
        <section className="bg-forest py-24">
           <Container>
            <SectionHeading
            title="How it works"
            subtitle="Three steps and you are in the conversation"
            dark
            />
            <div className="mt-14 grid gap-12 md:grid-cols-3">
                {steps.map((s) => (
                    <Step key={s.id} number={s.id} title={s.title} text={s.text} />
                ))}
                </div>
            </Container> 
        </section>
    );
}