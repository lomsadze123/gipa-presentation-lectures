import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import HomeworkWrapper from "../../components/HomeworkWrapper";
import PartHeading from "../../components/content/PartHeading";
import StatGrid from "../../components/content/StatGrid";
import Callout from "../../components/content/Callout";
import Checklist from "../../components/content/Checklist";
import KeyIdea from "../../components/content/KeyIdea";

const linkClass =
  "font-semibold text-accent-600 underline underline-offset-2 hover:text-accent-500";

/** Table that scrolls sideways on narrow screens; first column in bold. */
const DataTable = ({
  head,
  rows,
  total,
}: {
  head: string[];
  rows: ReactNode[][];
  total?: ReactNode[];
}) => (
  <div className="mb-5 overflow-x-auto">
    <table>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, ri) => (
          <tr key={ri}>
            {row.map((cell, ci) => (
              <td
                key={ci}
                className={ci === 0 ? "font-semibold text-navy-900" : undefined}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
        {total && (
          <tr>
            {total.map((cell, ci) => (
              <td key={ci} className="font-semibold">
                {cell}
              </td>
            ))}
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

/** Two-column table: label on the left, amount on the right. */
const AmountTable = ({
  head,
  rows,
  total,
}: {
  head: [string, string];
  rows: [string, string][];
  total?: [string, string];
}) => (
  <div className="mb-5 overflow-x-auto">
    <table>
      <thead>
        <tr>
          <th>{head[0]}</th>
          <th className="text-right">{head[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, amount]) => (
          <tr key={label}>
            <td>{label}</td>
            <td className="whitespace-nowrap text-right tabular-nums">
              {amount}
            </td>
          </tr>
        ))}
        {total && (
          <tr>
            <td className="font-semibold">{total[0]}</td>
            <td className="whitespace-nowrap text-right font-semibold tabular-nums">
              {total[1]}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

const Homework02 = () => (
  <HomeworkWrapper
    id="02"
    intro={
      <StatGrid
        stats={[
          { value: "8+", label: "slides minimum" },
          { value: "$5,000", label: "advertising budget" },
          { value: "2+", label: "ads you design yourself" },
        ]}
      />
    }
  >
    <p className="mt-6 text-xl leading-relaxed">
      Think like a digital marketing agency! You work for an agency in Georgia.
      A real client wants to promote their business, attract new customers,
      increase brand awareness, and generate more sales.
    </p>
    <p>
      Choose an existing or new <strong>Georgian brand</strong> and develop a
      complete digital marketing campaign for it. As the agency, you research
      the market, understand the client's needs, plan the campaign, select
      advertising channels, create advertising materials, allocate the budget,
      and present your strategy to the client.
    </p>
    <p>
      This homework builds on{" "}
      <Link to="/lectures/04" className={linkClass}>
        lecture 04: Digital Marketing Services & Campaign Planning
      </Link>
      .
    </p>
    <Callout type="warning" title="Research, don't guess">
      <p>
        This is a research-based, practical project. Your campaign decisions
        must be supported by research, market data, and realistic advertising
        costs in Georgia. Do not simply guess the numbers!
      </p>
    </Callout>

    <section id="client">
      <PartHeading number="01">Client and business overview</PartHeading>
      <p>
        Choose an existing Georgian brand. It can be a small local business, a
        startup, or a well-established company. Introduce your client:
      </p>
      <ul>
        <li>Brand name and industry.</li>
        <li>Products or services.</li>
        <li>
          Main target audience (age, gender, location, interests, lifestyle,
          etc.).
        </li>
        <li>
          Current digital presence (website, Facebook, Instagram, TikTok,
          etc.).
        </li>
        <li>Main competitors.</li>
        <li>What marketing challenge or business problem the brand faces.</li>
      </ul>
      <p>
        Explain why this brand needs a digital marketing campaign and what
        business opportunity you have identified.
      </p>
    </section>

    <section id="objectives">
      <PartHeading number="02">Campaign objectives</PartHeading>
      <p>Define what your campaign aims to achieve. Possible objectives:</p>
      <ul>
        <li>Increasing brand awareness.</li>
        <li>Reaching new audiences.</li>
        <li>Increasing website traffic.</li>
        <li>Generating leads.</li>
        <li>Increasing online or offline sales.</li>
        <li>Growing social media engagement.</li>
        <li>Promoting a specific product, service, or offer.</li>
      </ul>
      <p>
        Set at least <strong>3 SMART campaign objectives</strong>: Specific,
        Measurable, Achievable, Relevant, and Time-bound. For example:
      </p>
      <ul>
        <li>Reach 100,000 people in Georgia within one month.</li>
        <li>Generate 1,500 website visits during the campaign.</li>
        <li>Generate 200 potential customer enquiries within six weeks.</li>
      </ul>
      <Callout type="tip" title="Keep them realistic">
        <p>
          Your objectives must be realistic and supported by your advertising
          budget and research.
        </p>
      </Callout>
    </section>

    <section id="research">
      <PartHeading number="03">Channels and market research</PartHeading>
      <p>
        Research and select at least <strong>2–3 advertising platforms</strong>{" "}
        that best suit your brand:
      </p>
      <ul>
        <li>Facebook Ads</li>
        <li>Instagram Ads</li>
        <li>TikTok Ads</li>
        <li>Google Search Ads</li>
        <li>Google Display Network</li>
        <li>YouTube Ads</li>
        <li>LinkedIn Ads (if relevant to your target audience)</li>
        <li>X Ads</li>
        <li>Email marketing</li>
      </ul>
      <p>For each selected platform, explain:</p>
      <ul>
        <li>Why is this platform suitable for your brand?</li>
        <li>What target audience will you reach?</li>
        <li>What type of advertising format will you use?</li>
        <li>What role will this channel play in achieving your objectives?</li>
      </ul>

      <h3>Advertising cost research: Georgia</h3>
      <p>
        Research the average digital advertising costs in Georgia for your
        selected platforms. Choose the pricing models and metrics that are most
        relevant to your platforms and objectives; you do not need every one.
      </p>
      <DataTable
        head={["Metric", "What it measures"]}
        rows={[
          ["CPM", "Cost per mille: cost per 1,000 impressions."],
          ["CPC", "Cost per click."],
          ["CPV", "Cost per video view."],
          ["CPL", "Cost per generated lead."],
          ["CPA", "Cost per acquired customer or completed action."],
          ["CTR", "Click-through rate: percentage of impressions that generate clicks."],
          ["CPE", "Cost per engagement or interaction."],
        ]}
      />
      <p>When you research, you should:</p>
      <ul>
        <li>Find relevant data for the Georgian market.</li>
        <li>
          Use reliable sources: industry reports, advertising agencies,
          research articles, or other credible references.
        </li>
        <li>Compare data from multiple sources where possible.</li>
        <li>Include links to your sources and the date you accessed them.</li>
        <li>
          Clearly distinguish between Georgian market benchmarks and
          international benchmarks.
        </li>
      </ul>
      <Callout type="warning" title="No invented numbers">
        <p>
          If you cannot find reliable average rates for a platform in Georgia,
          explain this limitation. You may use an international benchmark as a
          reference, but label it clearly and justify your assumptions.
        </p>
        <p>
          Do not present invented numbers as real market averages, and do not
          simply ask AI for them.
        </p>
      </Callout>
    </section>

    <section id="creative">
      <PartHeading number="04">Creative concepts and ads</PartHeading>
      <p>
        Develop at least <strong>2 different creative concepts</strong>. For
        each concept, explain:
      </p>
      <ul>
        <li>Campaign idea and main message.</li>
        <li>Headline or slogan.</li>
        <li>Advertising copy.</li>
        <li>Visual direction and design concept.</li>
        <li>
          Call to action (CTA), such as Shop Now, Learn More, Sign Up, or
          Contact Us.
        </li>
        <li>Selected platform and target audience.</li>
      </ul>
      <Callout type="tip" title="Practical requirement: design your own ads">
        <p>
          Your presentation must include at least{" "}
          <strong>2 designed social media posts or banners</strong> suited to
          your selected platforms. Use Canva, Figma, Adobe Photoshop, AI, or
          other design tools.
        </p>
        <p>
          Show the actual designs, mock-ups, or video examples. Do not simply
          describe what the ads would look like.
        </p>
      </Callout>
    </section>

    <section id="budget">
      <PartHeading number="05">Budget and media plan</PartHeading>
      <p>
        Your client has a total advertising budget of{" "}
        <strong>5,000 USD</strong>. Distribute it across your selected
        platforms and explain:
      </p>
      <ul>
        <li>How much money goes to each platform?</li>
        <li>What percentage of the total budget each platform receives.</li>
        <li>Why you allocated the budget this way.</li>
        <li>
          Which cost models (CPM, CPC, CPV, CPL, CPA, etc.) you used in your
          calculations.
        </li>
        <li>What results you expect from each platform.</li>
      </ul>
      <p>Prepare a media plan showing your budget distribution, for example:</p>
      <DataTable
        head={[
          "Platform",
          "Budget (USD)",
          "Cost metric",
          "Estimated rate",
          "Expected results",
        ]}
        rows={[
          ["Facebook / Instagram", "", "", "", ""],
          ["TikTok", "", "", "", ""],
          ["Google Ads", "", "", "", ""],
        ]}
        total={["Total", "5,000", "", "", ""]}
      />
      <p>
        You do not have to use all these platforms; choose only the channels
        that make strategic sense for your client. Your calculations must be
        consistent with your researched costs and your objectives.
      </p>
    </section>

    <section id="timeline">
      <PartHeading number="06">Timeline and implementation</PartHeading>
      <p>Prepare a campaign timeline that shows:</p>
      <ul>
        <li>Campaign duration (e.g., 4–6 weeks).</li>
        <li>Campaign launch.</li>
        <li>Advertising activities during each week.</li>
        <li>When and how the different creative materials are published.</li>
        <li>Creative testing (A/B testing).</li>
        <li>Campaign optimization.</li>
        <li>Performance monitoring and reporting.</li>
      </ul>
      <p>
        Explain what you would change if an ad performs poorly and how you
        would improve the campaign results.
      </p>
    </section>

    <section id="pitch">
      <PartHeading number="07">Pitch your campaign to the client</PartHeading>
      <p>
        Imagine you are presenting to the brand's marketing manager or business
        owner. Convince them that your campaign is worth investing in:
      </p>
      <ul>
        <li>What campaign are you proposing?</li>
        <li>Why does this strategy suit the brand?</li>
        <li>What business problem are you solving?</li>
        <li>Which platforms will you use, and why?</li>
        <li>What creative concepts and ads have you developed?</li>
        <li>How will the 5,000 USD budget be spent?</li>
        <li>What results do you realistically expect?</li>
        <li>How will you evaluate whether the campaign succeeded?</li>
      </ul>
      <p>Present it professionally, as if you were pitching to a real client.</p>
    </section>

    <section id="requirements">
      <PartHeading number="08">Presentation requirements</PartHeading>
      <ul>
        <li>Minimum 8 slides.</li>
        <li>
          Use visual examples, charts, tables, mock ads, and screenshots.
        </li>
        <li>Include your actual ad designs.</li>
        <li>
          Avoid text-heavy slides; communicate ideas visually and clearly.
        </li>
        <li>
          Include sources for all market data, benchmarks, and cost estimates.
        </li>
        <li>Make all calculations transparent and understandable.</li>
        <li>
          Present as a professional agency pitching to a real client.
        </li>
      </ul>
    </section>

    <section id="grading">
      <PartHeading number="09">How it is graded</PartHeading>
      <AmountTable
        head={["Assessment", "Points"]}
        rows={[
          [
            "Understanding of the business, its challenges, campaign goals, and creative concepts",
            "25",
          ],
          [
            "Presentation design and visual quality: layout, creativity, professional look",
            "15",
          ],
          [
            "Presentation skills: communication, confidence, structure, defending your ideas",
            "20",
          ],
          ["Channel selection and strategic justification", "10"],
          [
            "Market research and ad cost analysis (CPM, CPC, CPV, CPL, CPA, etc.)",
            "10",
          ],
          [
            "Quality and relevance of advertising materials (posts, banners, other formats)",
            "15",
          ],
          ["Campaign planning, timeline, and implementation strategy", "5"],
        ]}
        total={["Total", "100"]}
      />
    </section>

    <section id="checklist">
      <PartHeading number="10">Final checklist</PartHeading>
      <p>Before you submit, make sure you have:</p>
      <Checklist
        storageKey="homework-02-check"
        items={[
          "Selected an existing or new Georgian brand.",
          "Introduced its products, services, target audience, and marketing challenge.",
          "Set at least 3 SMART campaign objectives.",
          "Selected and justified 2–3 digital advertising platforms.",
          "Researched relevant advertising costs and market benchmarks in Georgia.",
          "Provided reliable sources and references.",
          "Developed at least 2 creative campaign concepts.",
          "Designed at least 2 actual social media posts or banners.",
          "Allocated the 5,000 USD budget across platforms.",
          "Calculated expected results based on your research.",
          "Created a campaign timeline.",
          "Prepared a professional presentation with slides.",
        ]}
      />
      <p>
        I am not looking for impressive-looking numbers with no research behind
        them. I want to see how you think as a digital marketer: how you
        understand a business, identify its needs, research the market, make
        strategic decisions, calculate ad costs, allocate a budget, and develop
        creative ideas.
      </p>
      <KeyIdea>
        Think strategically. Research carefully. Be creative. Design your ads.
        Pitch professionally!
      </KeyIdea>
    </section>
  </HomeworkWrapper>
);

export default Homework02;
