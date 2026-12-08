import { ContactAction } from "./ContactAction";
import { topicFor, type EnquiryContext } from "../data/contact";
import { ActionButton } from "./UI";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";
const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.email("Please enter a valid email address."),
  organisation: z.string().optional(),
  message: z.string().optional(),
  consent: z
    .boolean()
    .refine((x) => x, "Please acknowledge the preview notice."),
});
type Values = z.infer<typeof schema>;
export function InterestForm({
  kind = "General enquiry",
  compact = false,
  context,
}: {
  kind?: string;
  compact?: boolean;
  context?: EnquiryContext;
}) {
  const id = useId();
  const [review, setReview] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { consent: false },
  });
  if (review)
    return (
      <div className="form-review" role="status">
        <Check size={28} />
        <h3>Your details are ready to review.</h3>
        <p>
          This is a frontend preview. Nothing has been sent or saved, and no
          registration has been made.
        </p>
        <p>To take the next step, contact the SHE.AI team directly.</p>
        <ContactAction topic={topicFor(kind)} context={context}>
          Continue on WhatsApp
        </ContactAction>
        <button
          className="text-link"
          onClick={() => {
            reset();
            setReview(false);
          }}
        >
          Clear and start again
        </button>
      </div>
    );
  return (
    <form
      noValidate
      onSubmit={handleSubmit(() => setReview(true))}
      className="interest-form"
    >
      <p className="form-notice">
        Preview form · details are checked on this page only. Submissions are
        not connected to a live service.
      </p>
      <ContactAction
        topic={topicFor(kind)}
        context={context}
        className="text-link form-contact"
      >
        Enquire directly on WhatsApp
      </ContactAction>
      <p className="eyebrow">{kind}</p>
      <div className="form-grid">
        <div>
          <label htmlFor={`name-${id}`}>Your name</label>
          <input
            id={`name-${id}`}
            autoComplete="name"
            {...register("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `name-error-${id}` : undefined}
          />
          {errors.name && (
            <span className="error" id={`name-error-${id}`}>
              {errors.name.message}
            </span>
          )}
        </div>
        <div>
          <label htmlFor={`email-${id}`}>Email address</label>
          <input
            id={`email-${id}`}
            type="email"
            autoComplete="email"
            {...register("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `email-error-${id}` : undefined}
          />
          {errors.email && (
            <span className="error" id={`email-error-${id}`}>
              {errors.email.message}
            </span>
          )}
        </div>
      </div>
      {!compact && (
        <>
          <label htmlFor={`organisation-${id}`}>
            Organisation <span>(optional)</span>
          </label>
          <input
            id={`organisation-${id}`}
            autoComplete="organization"
            {...register("organisation")}
          />
          <label htmlFor={`message-${id}`}>
            What would you like to explore? <span>(optional)</span>
          </label>
          <textarea id={`message-${id}`} rows={4} {...register("message")} />
        </>
      )}
      <label className="checkbox">
        <input type="checkbox" {...register("consent")} />{" "}
        <span>
          I understand this form is a preview and will not send my details.{" "}
          <Link to="/privacy">Privacy draft</Link>
        </span>
      </label>
      {errors.consent && (
        <span className="error">{errors.consent.message}</span>
      )}
      <ActionButton type="submit">Review my interest</ActionButton>
    </form>
  );
}
export function StoryForm() {
  const [story, setStory] = useState(""),
    [consent, setConsent] = useState(false),
    [age, setAge] = useState(""),
    [error, setError] = useState(""),
    [review, setReview] = useState(false);
  return (
    <form
      className="interest-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (age !== "adult") {
          setError(
            "This preview is for adults. Under 18s should take part through SHE.AI Girls with a parent or guardian.",
          );
          return;
        }
        if (story.trim().length < 30 || !consent) {
          setError(
            "Write at least 30 characters and acknowledge the preview notice.",
          );
          return;
        }
        setError("");
        setReview(true);
      }}
    >
      <p className="form-notice">
        Private writing preview. Your words stay in memory on this page. They
        are never sent, saved to your device or published.
      </p>
      <label htmlFor="story">Your story, in your own words</label>
      <textarea
        id="story"
        rows={9}
        value={story}
        onChange={(e) => {
          setStory(e.target.value);
          setReview(false);
        }}
        placeholder="A moment technology changed your work, your home or your community…"
      />
      <label htmlFor="age">Age confirmation</label>
      <select id="age" value={age} onChange={(e) => setAge(e.target.value)}>
        <option value="">Choose an option</option>
        <option value="adult">I am eighteen or older</option>
        <option value="child">I am under eighteen</option>
      </select>
      <label className="checkbox">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
        />
        <span>
          I understand this is a private preview. Nothing will be submitted.
        </span>
      </label>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {review && (
        <p role="status" className="form-notice">
          Your story is ready for your own reflection. Nothing has been sent.
          Publication would require a separate, informed consent process.
        </p>
      )}
      <div className="button-row">
        <ActionButton type="submit">Review my story</ActionButton>
        <button
          type="button"
          className="button secondary"
          onClick={() => {
            setStory("");
            setReview(false);
            setError("");
          }}
        >
          Clear my words
        </button>
      </div>
    </form>
  );
}
