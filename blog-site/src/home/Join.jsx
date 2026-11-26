import Container from '../ui/Container'
import Button from '../ui/Button'

export default function Join() {
  return (
    <section className="py-16">
      <Container>
        <div className="rounded-[2.5rem] bg-forest px-8 py-20 text-center">
          <h2 className="mx-auto max-w-2xl text-4xl font-bold tracking-tight text-cream sm:text-5xl">
            Join the conversation
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-clay">
            Log in and share what you are working on today.
          </p>
          <Button variant="light" to="/login" className="mt-8">
            Log in
          </Button>
        </div>
      </Container>
    </section>
  )
}