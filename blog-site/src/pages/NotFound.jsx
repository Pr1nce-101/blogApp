import Container from '../ui/Container'
import Button from '../ui/Button'
import EmptyState from '../ui/EmptyState'

export default function NotFound() {
  return (
    <Container className="py-16">
      <EmptyState title="Page not found" text="The page you are looking for doesn't exist.">
        <Button to="/">Go home</Button>
      </EmptyState>
    </Container>
  )
}