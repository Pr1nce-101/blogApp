import Card from "../ui/Card";
import SectionHeading from "../ui/SectionHeading";
import Container from "../ui/Container";
import {
  HeartHandshake,
  BriefcaseBusiness,
  Smile,
  Lightbulb,
  ShieldCheck,
  Flag
} from "lucide-react";

const rules = [
  { id: 1, icon: HeartHandshake, title: 'Be kind', text: 'Treat every teammate with respect, even when you disagree.' },
  { id: 2, icon: BriefcaseBusiness, title: 'Stay professional', text: 'Keep posts and comments appropriate for the workplace.' },
  { id: 3, icon: Smile, title: 'Keep jokes clean', text: 'Humour is welcome. Nothing that targets or excludes anyone.' },
  { id: 4, icon: Lightbulb, title: 'Share constructively', text: 'Criticise ideas, never people, and offer a fix where you can.' },
  { id: 5, icon: ShieldCheck, title: 'Protect privacy', text: 'No client data, passwords or personal details in posts.' },
  { id: 6, icon: Flag, title: 'Report problems', text: 'See a post that breaks the rules? Tell an admin and they will handle it.' },
]

function Rule({ icon: Icon, title, text }) {
  return (
    <Card>
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal/10 text-forest">
        <Icon size={28} strokeWidth={1.8} />
      </div>

      <h3 className="mt-5 text-xl font-semibold text-forest">{title}</h3>
      <p className="mt-2 leading-relaxed text-moss">{text}</p>
    </Card>
  )
}

export default function HouseRules(){
    return(
      <Container className="p-24">
        <SectionHeading
        label="House Rules"
        title="Be Kind. Be Professional."
        align="left"
        titleClassName="text-5xl"
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
            {rules.map((r) => (
                <Rule key={r.id} icon={r.icon} title={r.title} text={r.text} />
            ))}
            </div>
      </Container>
        
    );
}