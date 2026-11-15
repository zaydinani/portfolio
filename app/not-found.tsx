import { Button, Container, Label } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-32">
      <Label>404</Label>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">This page doesn&apos;t exist.</h1>
      <Button href="/" className="mt-8">Back home</Button>
    </Container>
  );
}
