import { Link } from "react-router-dom";
import LectureWrapper from "../../components/LectureWrapper";
import PartHeading from "../../components/content/PartHeading";
import ElementSteps from "../../components/content/ElementSteps";
import Callout from "../../components/content/Callout";

const linkClass =
  "font-semibold text-accent-600 underline underline-offset-2 hover:text-accent-500";

const Lecture05 = () => (
  <LectureWrapper id="05">
    <section id="presentations">
      <PartHeading number="01">Student presentations</PartHeading>
      <p className="text-xl leading-relaxed">
        In this lecture, students act as a Georgian digital agency: they
        research, plan, budget, and pitch a full campaign for a real brand.
      </p>
      <ElementSteps
        elements={[
          { name: "Research", question: "The brand, its audience, and its market" },
          { name: "Plan", question: "Objectives, channels, and creative concepts" },
          { name: "Budget", question: "How the money is split and why" },
          { name: "Pitch", question: "Convince the client, as a real agency would" },
        ]}
      />
      <Callout type="tip" title="Before you present">
        <p>
          Check your work against the{" "}
          <Link to="/homework/02" className={linkClass}>
            Homework 02 brief
          </Link>
          , and refresh channels, metrics, and pricing models in{" "}
          <Link to="/lectures/04" className={linkClass}>
            lecture 04
          </Link>
          .
        </p>
      </Callout>
    </section>
  </LectureWrapper>
);

export default Lecture05;
