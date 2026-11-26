import Card from "../ui/Card";
import IconCircle from "../ui/IconCircle";

const rules = [
  { id: 1, title: 'Be kind', text: 'Treat every teammate with respect, even when you disagree.' },
  { id: 2, title: 'Stay professional', text: 'Keep posts and comments appropriate for the workplace.' },
  { id: 3, title: 'Keep jokes clean', text: 'Humour is welcome. Nothing that targets or excludes anyone.' },
  { id: 4, title: 'Share constructively', text: 'Criticise ideas, never people, and offer a fix where you can.' },
  { id: 5, title: 'Protect privacy', text: 'No client data, passwords or personal details in posts.' },
  { id: 6, title: 'Report problems', text: 'See a post that breaks the rules? Tell an admin and they will handle it.' },
]

function Rule({ number, title, text }) {
  return (
    <Card>
      <IconCircle>{number}</IconCircle>
      <h3 className="mt-5 ...">{title}</h3>
      <p className="mt-2 ...">{text}</p>
    </Card>
  )
}

export default function HouseRules(){
    return(
        <div className="mt-14 grid gap-6 md:grid-cols-3">
            {rules.map((r) => (
                <Rule key={r.id} number={r.id} title={r.title} text={r.text} />
            ))}
            </div>
    );
}