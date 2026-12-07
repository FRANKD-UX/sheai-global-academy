import { ButtonLink, ArrowLink } from "../components/UI";
export default function NotFound() {
  return (
    <section className="wrap section not-found">
      <p className="eyebrow">404 · A DIFFERENT CHAPTER</p>
      <h1>
        There is still
        <br />a world to <em>discover.</em>
      </h1>
      <p>
        We couldn’t find that page. Continue your journey through the Academy or
        search the collection.
      </p>
      <ButtonLink to="/">Return to SHE.AI</ButtonLink>
      <ArrowLink to="/search">Search the Academy</ArrowLink>
    </section>
  );
}
