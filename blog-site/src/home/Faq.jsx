import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

const faqs = [
  { id: 1, q: 'Who can see my posts?', a: 'Everyone with an account in the company. Posts are never public.' },
  { id: 2, q: 'Can I change my password?', a: 'Your admin gives you a temporary one to start. You can change it from your profile.' },
  { id: 3, q: 'What if a post breaks the rules?', a: 'An admin can remove it. See the house rules above.' },
  { id: 4, q: 'Can I edit or delete a post?', a: 'Yes. Open Your Posts to edit or delete anything you have written.' },
  { id: 5, q: 'What can I post about?', a: 'Updates, problems, thoughts and jokes. Pick the type that fits.' },
  { id: 6, q: 'Can I comment on posts?', a: 'Yes, any logged-in teammate can comment on any post.' },
  { id: 7, q: 'I do not have an account.', a: 'Accounts are created by your admin. Ask them to set one up for you.' },
  { id: 8, q: 'How do likes and dislikes work?', a: 'You get one vote per post. Click again to take it back.' },
  { id: 9, q: 'Who do I contact for help?', a: 'Your admin. They manage accounts and posts.' },
]

export default function Faq() {
  return (
    <section className="bg-clay/20 py-24">
      <Container>
        <SectionHeading
          align="left"
          title="Frequently asked questions"
          subtitle="If you can't find what you're looking for, ask your admin and they will get back to you."
        />

        <dl className="mt-16 grid gap-x-12 gap-y-10 md:grid-cols-3">
          {faqs.map((f) => (
            <div key={f.id}>
              <dt className="text-lg font-semibold text-forest">{f.q}</dt>
              <dd className="mt-3 leading-relaxed text-moss">{f.a}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}