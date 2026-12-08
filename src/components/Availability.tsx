import { Link } from "react-router-dom";
import { availability, type OfferingId } from "../data/availability";
export function AvailabilityLine({ offering }: { offering: OfferingId }) {
  const item = availability[offering];
  return (
    <p className="availability-line">
      <span>{item.status}</span> ·{" "}
      <Link to="/launch">View launch information</Link>
    </p>
  );
}
export function LaunchPreview() {
  return (
    <aside
      className="launch-preview wrap"
      aria-labelledby="launch-preview-title"
    >
      <div>
        <p className="eyebrow">THE ACADEMY, AS IT DEVELOPS</p>
        <h2 id="launch-preview-title">
          Explore now. <em>Know what comes next.</em>
        </h2>
      </div>
      <div>
        <p>
          {availability.bookOne.description} Browse the collection and guided
          tools today, and check the status of each planned offering.
        </p>
        <Link className="text-link" to="/launch">
          View launch information
        </Link>
      </div>
    </aside>
  );
}
