import type { ReactNode } from "react";
import LectureWrapper from "../../components/LectureWrapper";
import {
  BulbIcon,
  HeartIcon,
  PersonIcon,
  ScreenIcon,
} from "../../components/Icons";
import Roadmap from "../../components/content/Roadmap";
import PartHeading from "../../components/content/PartHeading";
import Callout from "../../components/content/Callout";
import KeyIdea from "../../components/content/KeyIdea";
import ElementSteps from "../../components/content/ElementSteps";
import Versus from "../../components/content/Versus";
import PrincipleCards from "../../components/content/PrincipleCards";
import CaseSwitch from "../../components/content/CaseSwitch";
import ChallengeBlock from "../../components/content/ChallengeBlock";
import ChoicePicker from "../../components/content/ChoicePicker";
import Quiz from "../../components/content/Quiz";

/** Two-column (or more) table that scrolls sideways on narrow screens. */
const DataTable = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <div className="overflow-x-auto">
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
              <td key={ci} className={ci === 0 ? "font-semibold text-navy-900" : undefined}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** A short spoken line, e.g. what to say (or not say) in a conversation. */
const Say = ({ children }: { children: ReactNode }) => (
  <p className="rounded-lg border-l-4 border-accent-500 bg-panel px-4 py-3 italic">
    {children}
  </p>
);

const closedOpen: [string, string][] = [
  ["Did you enjoy your trip?", "What was your trip like?"],
  ["Were you nervous?", "How did you feel during the presentation?"],
  ["Did you like your job?", "What did you enjoy most about your job?"],
  ["Was it difficult?", "What was the most challenging part?"],
  ["Did you learn something?", "What did you take away from that experience?"],
  ["Are you excited?", "What are you most looking forward to?"],
];

const Lecture06 = () => (
  <LectureWrapper
    id="06"
    intro={
      <Roadmap
        steps={[
          {
            title: "Introduce yourself",
            detail: "Professional identity and the job interview",
            icon: PersonIcon,
          },
          {
            title: "Face-to-face communication",
            detail: "Why it feels harder in a digital world",
            icon: ScreenIcon,
          },
          {
            title: "The art of conversation",
            detail: "Celeste Headlee's 10 rules and how to make people feel heard",
            icon: HeartIcon,
          },
          {
            title: "Confidence and mindset",
            detail: "Build it through practice and own your development",
            icon: BulbIcon,
          },
        ]}
      />
    }
  >
    {/* 01 */}
    <section id="introduction">
      <PartHeading number="01">Introduction: the power of you</PartHeading>
      <p className="text-xl leading-relaxed">
        How do you present yourself to others?
      </p>
      <p>
        When entering a professional environment and meeting a marketing
        manager, one of the first questions you might hear is:{" "}
        <strong>“Tell me about yourself.”</strong>
      </p>
      <p>
        A professional introduction involves much more than sharing your name,
        age and university. It requires the ability to explain who you are, what
        you can do, what interests you and what you want to achieve.
      </p>
      <p>
        Knowledge of social media marketing, SEO, content creation and
        advertising is important. However, if you cannot communicate your
        knowledge effectively, convincing a client or employer to trust you
        becomes much more difficult.
      </p>
      <blockquote>
        <strong>
          In professional life, having knowledge is not enough. The ability to
          communicate that knowledge is equally important.
        </strong>
      </blockquote>

      <h3>Three principles of professional development</h3>
      <ElementSteps
        elements={[
          {
            name: "Identity",
            question:
              "Individuals are responsible for developing their own professional identity.",
          },
          {
            name: "Confidence",
            question: "Confidence is something that can be built through practice.",
          },
          {
            name: "Communication",
            question:
              "Communication is not just about speaking. It is equally about listening and understanding.",
          },
        ]}
      />
      <p>
        One of the biggest misconceptions about confidence is that confident
        people are simply born that way. This is not necessarily true.
      </p>
      <p>
        Many confident speakers were once nervous. Many successful professionals
        once struggled to introduce themselves. Many people who communicate
        naturally today developed their abilities through consistent practice.
      </p>
      <KeyIdea>
        Confidence does not have to exist before the first step. It develops
        through starting, practicing and improving.
      </KeyIdea>
    </section>

    {/* 02 */}
    <section id="introduce-yourself">
      <PartHeading number="02">How to introduce yourself</PartHeading>

      <h3>Introducing yourself is more than saying your name</h3>
      <p>Consider a simple introduction:</p>
      <Say>
        “Hello, my name is Nino. I am 20 years old. I study digital marketing. I
        like travelling, listening to music and spending time with my friends.”
      </Say>
      <p>
        There is nothing wrong with this introduction. However, it does not
        communicate a clear professional identity. It provides personal
        information but does not explain what interests the person
        professionally, what they are good at, what they are learning or what
        they want to become.
      </p>
      <p>A professional introduction should answer five important questions:</p>
      <ElementSteps
        elements={[
          { name: "Who are you?", question: "Your personality, values and professional direction." },
          { name: "What are you interested in?", question: "The areas that genuinely excite you." },
          { name: "What skills or experience do you have?", question: "What you have learned and practiced." },
          { name: "What value can you bring?", question: "How you can help a team, client or company." },
          { name: "What are your future goals?", question: "Where you want to grow next." },
        ]}
      />

      <h3>Example of a good introduction</h3>
      <p>Consider a student who wants to become a digital marketer.</p>
      <Versus
        left={{
          name: "Instead of saying",
          quote:
            "My name is Nino. I study digital marketing. I like Instagram and TikTok.",
          goal: "Personal facts only. No professional direction.",
        }}
        right={{
          name: "A more professional introduction",
          quote:
            "Hello, my name is Nino, and I am currently developing my skills in digital marketing. I am particularly interested in social media management, content creation and understanding consumer behaviour. I enjoy exploring how brands communicate with their audiences and how creative content can help businesses grow. I am currently improving my skills in content planning, communication and digital marketing strategy. My goal is to become a digital marketing professional who can help businesses build a strong online presence and connect with their customers.",
          goal: "Interests, professional direction and future ambitions.",
        }}
      />
      <p>
        Professional self-presentation does not require pretending to have ten
        years of experience. Even beginners can introduce themselves
        professionally.
      </p>
      <Callout type="tip">
        <p>
          Being a beginner is not something to hide. It is simply a stage of
          development.
        </p>
      </Callout>

      <h3>How to answer: “Who are you?”</h3>
      <p>
        This question is often misunderstood because people tend to confuse
        their identity with their personal details. A professional introduction
        does not require an entire biography. Instead, identity can be
        communicated through several dimensions:
      </p>
      <ul>
        <li>Personality.</li>
        <li>Values.</li>
        <li>Interests.</li>
        <li>Strengths.</li>
        <li>Ambitions.</li>
        <li>Professional identity.</li>
      </ul>

      <p className="mb-1 font-semibold">Example 1 – A student</p>
      <Say>
        “I would describe myself as a curious and responsible person. I enjoy
        learning new things, especially when they allow me to be creative. I am
        interested in digital marketing because it combines creativity,
        communication and business.”
      </Say>
      <p className="mb-1 font-semibold">Example 2 – A creative person</p>
      <Say>
        “I am a creative person who enjoys developing ideas and finding
        different ways to communicate messages. I like visual storytelling,
        content creation and exploring how brands can connect with people.”
      </Say>
      <p className="mb-1 font-semibold">Example 3 – A more analytical person</p>
      <Say>
        “I would describe myself as an analytical and organized person. I enjoy
        understanding why things happen, researching information and finding
        solutions. That is one of the reasons I am interested in digital
        marketing analytics and strategy.”
      </Say>
      <p className="mb-1 font-semibold">
        Example 4 – A person who is still discovering their direction
      </p>
      <Say>
        “I am someone who is still exploring my professional interests. I know
        that I enjoy communication, learning and working with people. I am
        currently developing my skills and discovering which area of digital
        marketing suits me best.”
      </Say>
      <p>
        The fourth example is also a perfectly acceptable professional
        introduction. There is no requirement to have an entire professional
        future planned at the age of 20. The important elements are
        self-awareness and a willingness to develop.
      </p>

      <h3>How NOT to introduce yourself</h3>
      <p>
        Certain expressions can unintentionally create a negative impression.
        Replacing them with more constructive alternatives helps communicate
        confidence, self-awareness and a positive attitude.
      </p>
      <DataTable
        head={["Avoid saying", "Better alternative"]}
        rows={[
          [
            "“I don't really know anything.”",
            "“I am at the beginning of my journey, and I am actively developing my skills.”",
          ],
          [
            "“I am good at everything.”",
            "“My strengths include creativity, communication and willingness to learn.”",
          ],
          [
            "“I just need any job.”",
            "“I am looking for an opportunity where I can contribute and develop professionally.”",
          ],
          [
            "“I have no experience, so I can't do much.”",
            "“Although I am building my professional experience, I have practiced through academic projects and independent learning.”",
          ],
          [
            "“I am a perfectionist.” (without explanation)",
            "Give a real example of how you manage quality and deadlines.",
          ],
          [
            "“I don't know, whatever you think.”",
            "Explain your interests and ask a relevant question.",
          ],
        ]}
      />
      <p>
        A person's professional identity should not be built around constantly
        apologizing for who they are. It is possible to be honest about
        limitations without presenting oneself as incapable.
      </p>
    </section>

    {/* 03 */}
    <section id="job-interview">
      <PartHeading number="03">How to introduce yourself in a job interview</PartHeading>
      <p>
        Consider a candidate applying for a Junior Digital Marketing Specialist
        position. During the interview, the interviewer asks:{" "}
        <strong>“Tell me about yourself.”</strong>
      </p>
      <p>
        This is one of the most common job interview questions. However, many
        candidates struggle to answer because they misunderstand what the
        interviewer wants to learn. The interviewer is not asking for an entire
        life story. The purpose is to understand:
      </p>
      <ul>
        <li>What is your professional background?</li>
        <li>What skills do you have?</li>
        <li>What experience have you gained?</li>
        <li>What are your strengths?</li>
        <li>Why are you interested in this position?</li>
        <li>What could you contribute to the company?</li>
      </ul>

      <h3>The best structure: Present – Past – Future</h3>
      <p>A clear and effective professional introduction can follow three stages.</p>
      <ElementSteps
        elements={[
          {
            name: "Present: who are you now?",
            question:
              "Describe your current education, position, interests and professional direction.",
          },
          {
            name: "Past: what have you done?",
            question:
              "Mention relevant experience, university projects, internships, volunteer work, courses and skills.",
          },
          {
            name: "Future: where are you going?",
            question:
              "Explain why you applied for the position and how you hope to contribute and develop.",
          },
        ]}
      />

      <h3>Example: a student without professional experience</h3>
      <Say>
        “I am currently a digital marketing student at GIPA, and I am
        particularly interested in digital marketing, especially social media
        management and content creation.
        <br />
        <br />
        During my studies, I have been learning about digital marketing
        strategies, audience behaviour and how businesses communicate online. I
        have also practiced developing content ideas and planning social media
        activities through academic exercises.
        <br />
        <br />
        I would describe myself as a responsible, creative and curious person. I
        enjoy learning, working with others and finding solutions to problems.
        <br />
        <br />
        I am interested in this position because I would like to gain practical
        experience, contribute my ideas and develop my skills in a professional
        environment.”
      </Say>

      <h3>What should you never do in a job interview?</h3>
      <ElementSteps
        elements={[
          {
            name: "Don't tell your entire life story.",
            question:
              "The interviewer does not need every personal detail, such as where you went on holiday when you were 12. Keep your answers relevant to the position.",
          },
          {
            name: "Don't speak negatively about previous employers or teachers.",
            question:
              "Even when previous experiences were difficult, describe them professionally and constructively.",
          },
          {
            name: "Don't lie about your skills.",
            question:
              "Claiming to be an expert in Google Ads may lead to questions about creating and optimizing campaigns. Represent your abilities honestly.",
          },
          {
            name: "Don't memorize a robotic answer.",
            question:
              "Preparing the main points is useful, but answers should sound natural and authentic.",
          },
          {
            name: "Don't give one-word answers.",
            question:
              "Saying “communication” is not enough. Explain what that strength means and give an example.",
          },
          {
            name: "Don't pretend to know something you don't know.",
            question:
              "An honest response: “That's an area I haven't worked with yet, but I would be interested in learning more about it.”",
          },
          {
            name: "Don't interrupt the interviewer.",
            question:
              "Listen carefully, let the interviewer finish speaking and then give your answer.",
          },
          {
            name: "Don't forget to ask questions.",
            question:
              "At the end of an interview, relevant questions show interest in the position and the organization.",
          },
        ]}
      />
      <p className="mb-1 font-semibold">Questions you could ask:</p>
      <ul>
        <li>What would success in this position look like during the first three months?</li>
        <li>What are the main responsibilities of this role?</li>
        <li>How does the marketing team collaborate?</li>
        <li>What opportunities are there for professional development?</li>
      </ul>

      <h3>A very important lesson: “What is your biggest weakness?”</h3>
      <Callout type="warning" title="Avoid">
        <p>
          Saying “I have no weaknesses”, or choosing a fake weakness simply
          because it sounds impressive.
        </p>
      </Callout>
      <p>
        A better approach is to describe a genuine area for development and
        explain the steps being taken to improve it. For example:
      </p>
      <Say>
        “Sometimes I spend too much time checking small details because I want
        my work to be accurate. I am learning to prioritize tasks better and
        balance quality with deadlines.”
      </Say>
      <p>
        This answer demonstrates self-awareness, responsibility and a
        willingness to improve.
      </p>
    </section>

    {/* 04 */}
    <section id="face-to-face">
      <PartHeading number="04">
        Why are we finding it harder to communicate face to face?
      </PartHeading>
      <p>
        Modern society is characterized by constant communication. People send
        messages, share videos, comment on posts, reply to stories and
        communicate through different applications. Despite communicating so
        frequently, many people find it difficult to have a simple face-to-face
        conversation.
      </p>
      <ul>
        <li>
          A person might send 100 messages in a day but struggle to maintain a
          five-minute conversation in person.
        </li>
        <li>
          Someone might feel comfortable sending a voice message but become
          nervous when speaking directly to another person.
        </li>
        <li>
          It is possible to know exactly what to write in a message but struggle
          to respond when someone asks an unexpected question.
        </li>
      </ul>
      <Callout type="reflect" title="What the research says">
        <p>
          The Pew Research Center, an American nonprofit organization that
          studies social trends, public opinion, technology, media, politics and
          society, found that one in three American teenagers who texted sent
          more than 100 text messages a day. It also indicated that texting was
          becoming a more common daily communication method than face-to-face
          interaction with friends.
        </p>
        <p>
          This is historical research based on American teenagers, not a
          statistic describing every teenager today.
        </p>
      </Callout>
      <p>
        The central point is that being able to communicate digitally does not
        automatically mean having strong face-to-face communication skills.
        Digital communication and face-to-face communication require different
        abilities.
      </p>
      <p>
        When sending a text message, people have time to think about their
        answers. They can delete a sentence, rewrite it, use emojis or wait
        before replying. Face-to-face communication is different. It requires
        the ability to:
      </p>
      <ul>
        <li>Respond naturally.</li>
        <li>Understand facial expressions.</li>
        <li>Notice another person's emotions.</li>
        <li>Listen without preparing every answer in advance.</li>
        <li>Manage uncomfortable silence.</li>
        <li>Ask questions.</li>
        <li>Express thoughts clearly.</li>
      </ul>
      <p>
        These are communication skills that develop through practice. Many
        people feel uncomfortable meeting someone new, avoid answering phone
        calls because texting feels easier or struggle to continue a
        conversation.
      </p>
      <p>
        There is nothing wrong with technology. Digital communication is an
        essential part of modern life, especially in digital marketing. However,
        it should not replace the ability to communicate personally.
        Professional situations often require direct interaction: presenting a
        campaign to a client, negotiating a contract, attending a job interview
        or explaining a marketing strategy to a team.
      </p>
      <KeyIdea>
        Digital skills may help you get noticed. Communicating with people helps
        you build lasting relationships.
      </KeyIdea>
    </section>

    {/* 05 */}
    <section id="conversation">
      <PartHeading number="05">
        The art of conversation: how to talk to people and make them feel
        comfortable
      </PartHeading>
      <h3>Celeste Headlee – TEDxCreativeCoast</h3>
      <p>
        Celeste Headlee is a journalist and radio host who has interviewed many
        different people throughout her career. Her experience highlighted an
        interesting problem: many people believe they are good at
        conversations, but in reality they spend much of their time{" "}
        <strong>waiting for their turn to speak</strong>.
      </p>
      <p>
        Instead of listening, they prepare their next answer and wait for an
        opportunity to tell their own story. As a result, they sometimes miss
        what the other person is actually communicating.
      </p>
      <p>
        Celeste Headlee presents ten principles for better conversations. They
        are valuable not only in personal relationships but also in professional
        life.
      </p>

      <PrincipleCards
        principles={[
          {
            id: "present",
            name: "Be present",
            question: "Don't multitask.",
            body: (
              <>
                <p>
                  Imagine a conversation in which one person keeps checking
                  their phone, looking at notifications and occasionally saying
                  “yes, yes, I am listening.” This does not communicate genuine
                  interest.
                </p>
                <p>
                  Being present means giving another person your full attention,
                  mentally and physically. When somebody is speaking:
                </p>
                <ul>
                  <li>Put your phone away.</li>
                  <li>Stop checking notifications.</li>
                  <li>Don't look around the room.</li>
                  <li>Avoid thinking about unrelated activities.</li>
                  <li>Don't prepare your next answer while the other person is speaking.</li>
                  <li>Give the person your attention.</li>
                </ul>
                <p>
                  <strong>Example:</strong> a friend explains that they have had
                  a difficult day. A distracted response: “Yeah, yeah. Wait, let
                  me check something.” An attentive response: “Really? What
                  happened?”
                </p>
              </>
            ),
            takeaway:
              "When someone genuinely listens, the other person feels respected, important and understood.",
          },
          {
            id: "pontificate",
            name: "Don't pontificate",
            question: "Don't pretend that you know everything.",
            body: (
              <>
                <p>
                  There is no need to prove that you are the smartest person in
                  the room or turn every conversation into a lecture. Being open
                  to learning is an important communication skill.
                </p>
                <p>
                  <strong>Everybody you meet knows something you don't know.</strong>{" "}
                  Someone might know less about digital marketing but more about
                  business, psychology, design, relationships or life.
                </p>
                <p>
                  <strong>Example:</strong> someone mentions they started
                  learning photography. Instead of “Oh, I know everything about
                  photography. Let me explain the best cameras,” try
                  “Interesting! What made you interested in photography?”
                </p>
              </>
            ),
            takeaway:
              "“I don't know much about that. Could you explain it to me?” Admitting it shows curiosity, not weakness.",
          },
          {
            id: "open-questions",
            name: "Open-ended questions",
            question: "Ask questions that invite stories.",
            body: (
              <>
                <p>
                  <strong>Closed questions</strong> are usually answered with
                  yes, no, or a short fact. <strong>Open-ended questions</strong>{" "}
                  encourage people to explain their thoughts, feelings and
                  experiences.
                </p>
                <DataTable
                  head={["Closed question", "Open-ended question"]}
                  rows={closedOpen}
                />
                <p>
                  Someone gave their first presentation in front of 50 people.
                  “Were you nervous?” might get “Yes,” and the conversation
                  stops. “What was that experience like?” lets them tell the
                  story.
                </p>
                <p className="mb-1 font-semibold">Five useful open-ended questions:</p>
                <ul>
                  <li>What was that like?</li>
                  <li>How did that make you feel?</li>
                  <li>What happened next?</li>
                  <li>What was the most interesting part?</li>
                  <li>What did you learn from that experience?</li>
                </ul>
              </>
            ),
            takeaway: "Ask questions that invite stories, not just answers.",
          },
          {
            id: "flow",
            name: "Go with the flow",
            question: "Let thoughts come and go.",
            body: (
              <>
                <p>
                  While listening, you suddenly remember a question. You keep
                  repeating it in your head so you don't forget it, and you miss
                  several important sentences. When the other person finishes,
                  your question is no longer relevant.
                </p>
                <p>
                  <strong>Example:</strong> Person A says, “Last month, I
                  travelled to Italy. I met people from different countries.”
                  Person B plans to ask about the hotel. Person A continues: “I
                  also attended a marketing event there and met someone who
                  offered me an internship.” The internship is now the
                  interesting part, and someone who was not listening still asks
                  about the hotel.
                </p>
              </>
            ),
            takeaway:
              "Don't force a conversation to follow prepared questions. Follow what the other person is actually saying.",
          },
          {
            id: "dont-know",
            name: "Say you don't know",
            question: "If you don't know, say that you don't know.",
            body: (
              <>
                <p>
                  Guessing, inventing information or pretending to understand
                  damages trust and professional credibility.
                </p>
                <p>A client asks: “Have you ever worked with Google Analytics 4?”</p>
                <p>
                  A professional answer if you haven't: “I haven't had practical
                  experience with it yet, but I understand its purpose and I
                  would be interested in developing that skill.”
                </p>
                <p>
                  On an unfamiliar subject: “That's interesting. I don't know
                  enough about that subject, but I would love to learn.”
                </p>
              </>
            ),
            takeaway:
              "Being honest about what you don't know is better than pretending and losing credibility.",
          },
          {
            id: "experience",
            name: "Don't equate experiences",
            question: "Don't equate your experience with theirs.",
            body: (
              <>
                <p>
                  Someone shares: “I recently lost someone very close to me.”
                  Replying “I understand. I lost someone too” may be kindly
                  meant, but it shifts attention away from them and suggests the
                  two experiences are identical. Even after similar situations,
                  you cannot know exactly how another person feels.
                </p>
                <p>
                  Someone says: “I am extremely nervous about my first job
                  interview.” Instead of “Oh, I was nervous too, but it was
                  nothing,” try “That sounds stressful. What part of the
                  interview worries you most?”
                </p>
                <p>
                  Sometimes the best response is simply “That must have been
                  difficult” or “Thank you for sharing that with me.”
                </p>
              </>
            ),
            takeaway:
              "Don't compete with somebody else's experience. Make space for it.",
          },
          {
            id: "repeat",
            name: "Don't repeat yourself",
            question: "Try not to repeat yourself.",
            body: (
              <>
                <p>
                  Repeating the same point to make sure you were understood, or
                  because more words feel stronger, makes people lose interest.
                  This matters especially in professional communication.
                </p>
                <p>
                  In a strategy presentation, say it once and clearly: “Our
                  Instagram content is inconsistent. I recommend creating a
                  monthly content calendar to improve consistency and audience
                  engagement.”
                </p>
              </>
            ),
            takeaway:
              "Say what you mean, explain it clearly and avoid unnecessary repetition.",
          },
          {
            id: "details",
            name: "Skip the details",
            question: "Stay out of unnecessary details.",
            body: (
              <>
                <p>
                  Asked about the weekend: “I woke up at 8:15, then I went to the
                  kitchen, then I made coffee, then I checked my phone…” The
                  interesting part gets lost.
                </p>
                <p>When explaining a professional project, focus on:</p>
                <ul>
                  <li>The objective.</li>
                  <li>The challenge.</li>
                  <li>Your actions.</li>
                  <li>The result.</li>
                  <li>What you learned.</li>
                </ul>
                <p>
                  This helps in job interviews too. Avoiding unnecessary details
                  does not mean being superficial: give enough to answer the
                  question and support your point.
                </p>
              </>
            ),
            takeaway: "Know which information matters, and lead with it.",
          },
          {
            id: "listen",
            name: "Listen",
            question: "The most important communication skill.",
            body: (
              <>
                <p>During conversations, people often think:</p>
                <ul>
                  <li>“What am I going to say next?”</li>
                  <li>“How can I respond?”</li>
                  <li>“Should I tell my story now?”</li>
                  <li>“Do I agree or disagree?”</li>
                </ul>
                <p>
                  As a result, they listen to reply rather than to understand. A
                  popular saying, often attributed to Buddha (a teaching
                  paraphrase rather than a verified quotation), puts it this
                  way: <em>“If your mouth is open, you are not listening.”</em>
                </p>
                <p className="mb-1 font-semibold">Why do people struggle to listen?</p>
                <ul>
                  <li>They want to be heard and express their opinions.</li>
                  <li>They are afraid of forgetting what they want to say.</li>
                  <li>They are distracted by their phones.</li>
                  <li>They are thinking primarily about themselves.</li>
                  <li>They assume they already know what the other person will say.</li>
                  <li>They want to respond quickly rather than understand deeply.</li>
                </ul>
                <p>
                  You don't have to agree with everything. But listen without
                  immediately attacking, interrupting or judging.
                </p>
              </>
            ),
            takeaway:
              "A good communicator is not only someone who knows how to speak, but someone who makes other people feel heard.",
          },
          {
            id: "brief",
            name: "Be brief",
            question: "Long enough to cover it, short enough to keep interest.",
            body: (
              <>
                <p>
                  Being brief does not mean every conversation must be short. It
                  means being aware of the other person's time, interest and
                  willingness to continue. Not every question needs a 20-minute
                  monologue, and silence does not always need filling.
                </p>
                <ul>
                  <li>
                    In a job interview, give complete answers without spending
                    ten minutes on a simple question.
                  </li>
                  <li>In a meeting, communicate ideas clearly and directly.</li>
                  <li>
                    In a casual conversation, give the other person
                    opportunities to participate.
                  </li>
                </ul>
              </>
            ),
            takeaway:
              "The goal of a conversation is not to prove how much you can talk. It is an exchange where both people take part.",
          },
        ]}
      />

      <h3>Practice: closed or open?</h3>
      <p>Decide whether each question is closed or open-ended.</p>
      <ChoicePicker
        storageKey="06-open-closed"
        options={["Closed", "Open-ended"]}
        items={[
          "Did you enjoy your trip?",
          "What was the most challenging part?",
          "Were you nervous?",
          "What did you take away from that experience?",
          "Are you excited?",
          "What are you most looking forward to?",
        ]}
      />
    </section>

    {/* Task */}
    <section id="task">
      <h3>Practical task 1: listen, then retell</h3>
      <ChallengeBlock title="How the task works">
        <ol className="mb-0">
          <li>
            Students work in two groups. Each group receives a different
            campaign text.
          </li>
          <li>
            Each group has 5 minutes to read and get familiar with its campaign.
          </li>
          <li>
            Each group picks a representative to present the campaign to the
            other group <strong>without reading directly from the text</strong>.
          </li>
          <li>
            The listening group takes notes and pays attention to the key
            details of the campaign.
          </li>
          <li>
            After listening, students retell the campaign in their own words,
            using what they remember.
          </li>
        </ol>
      </ChallengeBlock>

      <CaseSwitch
        storageKey="06-task"
        cases={[
          {
            id: "kakhetian-taste",
            label: "Groups 1–2",
            title: "Kakhetian Taste – a Georgian food brand",
            content: (
              <>
                <p>
                  Hello! We are <strong>Kakhetian Taste</strong>, a fictional
                  Georgian company that produces traditional Georgian sweets,
                  churchkhela, dried fruits, and gift boxes.
                </p>
                <p>
                  Last Christmas, we wanted to create a digital marketing
                  campaign that would remind people of the importance of family,
                  traditions, and sharing special moments. Our target audience
                  was young adults and families who wanted to buy meaningful
                  Christmas gifts for their loved ones.
                </p>
                <p>
                  We created a campaign called{" "}
                  <strong>“The Taste of Christmas at Home.”</strong>
                </p>
                <p>
                  Our main idea was simple: Christmas is not only about
                  presents. It is about the memories, traditions, and flavours
                  that bring families together.
                </p>
                <p>
                  First, we produced a short emotional video for Instagram and
                  Facebook. It showed a young woman living in Tbilisi who was
                  preparing to visit her family in Kakheti for Christmas. She
                  packed a traditional gift box from our company and travelled
                  home. The video ended with the whole family sitting around the
                  table and sharing traditional Georgian sweets.
                </p>
                <p>
                  We also created Instagram Reels showing how our gift boxes
                  were prepared and packaged. To encourage interaction, we
                  invited followers to share their favourite Christmas food
                  memories in the comments. The most touching stories received
                  Christmas gift boxes.
                </p>
                <p>
                  We collaborated with several Georgian food bloggers, who
                  received our products and shared their experiences with their
                  followers. We also used Facebook and Instagram advertisements
                  to reach people interested in Georgian food, traditional
                  products, and Christmas shopping.
                </p>
                <p>
                  The campaign attracted a lot of attention. People shared their
                  family memories, tagged their relatives, and ordered gift
                  boxes for friends and family members. Our social media
                  engagement and Christmas sales increased.
                </p>
                <p>
                  The most important lesson we learned was that successful
                  marketing is not always about promoting a product directly.
                  Sometimes, it is about creating an emotional connection
                  between a brand and its audience.
                </p>
              </>
            ),
          },
          {
            id: "made-in-georgia",
            label: "Groups 3–4",
            title: "Made in Georgia – a handmade gift brand",
            content: (
              <>
                <p>
                  Hello! We are <strong>Made in Georgia</strong>, a fictional
                  Georgian company that sells handmade products created by local
                  artists and small businesses. Our products include handmade
                  candles, ceramic cups, jewellery, wooden decorations, and
                  personalised Christmas gifts.
                </p>
                <p>
                  Last Christmas, we noticed that many people were looking for
                  original presents instead of buying mass-produced products. We
                  decided to create a digital marketing campaign that would
                  promote local creativity and encourage people to support
                  Georgian small businesses.
                </p>
                <p>
                  Our campaign was called{" "}
                  <strong>“Give a Gift with a Story.”</strong>
                </p>
                <p>
                  We wanted customers to understand that every handmade product
                  has a story behind it. It represents someone's creativity,
                  time, and hard work.
                </p>
                <p>
                  We started by creating a Christmas campaign on Instagram and
                  TikTok. We published short videos introducing different
                  Georgian artists and showing how they created their products.
                  For example, one video showed a local ceramic artist making
                  Christmas-themed cups by hand. Another introduced a young
                  designer who created personalised wooden decorations.
                </p>
                <p>
                  We also launched a special Instagram challenge called{" "}
                  <strong>#GiftWithAStory</strong>. We encouraged customers to
                  post photos or videos of the handmade gifts they had purchased
                  and explain why they had chosen them. Participants could win a
                  Christmas gift box containing products from several local
                  creators.
                </p>
                <p>
                  To increase the campaign's reach, we invited Georgian
                  lifestyle influencers to visit our workshop, meet the artists,
                  and share videos about their favourite products. We also
                  created a special landing page on our website where customers
                  could explore the collections and order gifts directly.
                </p>
                <p>
                  The campaign helped us attract new customers and introduce
                  many local artists to a wider audience. People enjoyed
                  watching the creative process and learning about the people
                  behind the products. Some customers even said that the stories
                  made the gifts more meaningful.
                </p>
                <p>
                  We realised that digital marketing can do more than sell
                  products. It can tell stories, support local communities, and
                  help people discover the value of handmade work.
                </p>
              </>
            ),
          },
        ]}
      />
      <Callout type="tip" title="While you listen">
        <p>
          Use the rules above: be present, go with the flow, and listen to
          understand, not to reply.
        </p>
      </Callout>
    </section>

    {/* 06 */}
    <section id="interest">
      <PartHeading number="06">
        How to make people feel interested in talking to you
      </PartHeading>
      <p>
        You probably know someone who immediately makes you feel comfortable.
        There is no feeling of being judged or pressure to impress; the
        conversation develops naturally. The opposite is common too: some people
        constantly talk about themselves, interrupt, check their phones or turn
        every conversation into a discussion of their own experiences.
      </p>
      <p>
        What makes people enjoy talking to someone? It is not necessarily
        beauty, popularity, money or status. Often, it is{" "}
        <strong>the way that person makes others feel</strong>.
      </p>

      <h3>1. Show genuine interest</h3>
      <p>
        Don't simply wait for your turn to talk. Listening carefully and asking
        relevant questions demonstrates genuine interest.
      </p>
      <DataTable
        head={["If someone mentions…", "Ask"]}
        rows={[
          ["Starting a new job", "“How did you get that opportunity?”"],
          ["Learning a new skill", "“What made you interested in learning it?”"],
          ["Working on a project", "“What are you hoping to achieve with it?”"],
        ]}
      />
      <p>
        Questions should not be asked just to appear polite. They should reflect
        a real interest in understanding the other person.
      </p>

      <h3>2. What about saying “aha, aha, yes, yes”?</h3>
      <p>
        Some people believe they are good listeners because they constantly say
        “Aha”, “Yes”, “Exactly” or “Really?”. Repeating “aha, aha” every few
        seconds without understanding can become an empty habit and may even
        sound artificial.
      </p>
      <p>
        Relevant questions, thoughtful responses and genuine attention show
        interest much more effectively. Natural acknowledgements such as “I
        see”, “right” or “mm-hmm” are fine now and then. The difference lies in
        whether the response is genuine.
      </p>
      <KeyIdea>Don't perform listening. Actually listen.</KeyIdea>

      <h3>3. Talk to people you like and people you don't particularly like</h3>
      <p>
        You will meet people with different interests, personalities and
        opinions. Liking everyone is not necessary, but communicating
        respectfully with everyone is essential. A digital marketing manager may
        work with clients who are very talkative, very quiet, impatient,
        extremely detail-oriented, difficult to convince, or completely
        different in personality.
      </p>
      <p>
        Professional communication requires emotional maturity: adapting your
        style without losing your values.
      </p>
      <ul>
        <li>Someone very quiet: give them time and ask open-ended questions.</li>
        <li>Someone very talkative: guide the conversation politely.</li>
        <li>Someone who disagrees: ask why they see things differently.</li>
        <li>Someone frustrated: stay calm and focus on understanding the problem.</li>
      </ul>

      <h3>4. Don't make every conversation about yourself</h3>
      <Versus
        left={{
          name: "Person B takes over",
          quote:
            "Oh, I also started a course. Mine is much more difficult. I have so many assignments. Yesterday I studied for five hours…",
          goal: "Changes the subject to themselves.",
        }}
        right={{
          name: "A more balanced reply",
          quote: "That's great. What course did you choose?",
          goal: "Lets the other person finish their story.",
        }}
      />
      <p>
        Person A had said: “I started a new course last week.” Personal
        experiences can be shared later, when they are relevant.
      </p>

      <h3>5. Remember small details</h3>
      <p>
        Someone mentions an important presentation next week. The next time you
        meet, you ask: “How did your presentation go?” This shows the
        conversation mattered and that you remembered.
      </p>
      <p>
        The same works with clients: remembering a client's goals, concerns and
        preferences makes communication more personal and effective.
      </p>

      <h3>6. Don't judge too quickly</h3>
      <p>
        Someone may seem quiet or uninterested because they are shy, nervous,
        tired or uncomfortable. Don't immediately assume they are rude. Giving
        people space and trying to understand them first leads to better
        communication.
      </p>

      <h3>7. Be comfortable with silence</h3>
      <p>
        Silence is not always awkward. Sometimes the other person needs time to
        think or find the right words. Sometimes a short pause makes the
        conversation more meaningful. There is no need to fill every second with
        words.
      </p>
    </section>

    {/* 07 */}
    <section id="confidence">
      <PartHeading number="07">Self-confidence: you build it through practice</PartHeading>
      <h3>Managing stage fright before a presentation</h3>
      <p>
        Knowing what to say does not necessarily eliminate nervousness. People
        may be afraid of speaking in front of others, worry about making
        mistakes or believe that everyone in the room is more intelligent or
        experienced.
      </p>
      <KeyIdea>
        Confidence is not the absence of fear. It is the ability to act even
        when you feel uncomfortable.
      </KeyIdea>
      <p>
        Feeling nervous before an interview, being afraid of a mistake during a
        presentation or worrying that someone will judge your English or ideas
        are normal. But these feelings should not decide what you can achieve.
      </p>

      <h3>Where does confidence come from?</h3>
      <p>Confidence develops through experience. Imagine your first presentation:</p>
      <ElementSteps
        elements={[
          { name: "1st presentation", question: "Nervous, forgotten words, a shaking voice." },
          { name: "2nd presentation", question: "You understand the process better." },
          { name: "3rd presentation", question: "You organize your ideas more effectively." },
          { name: "10th presentation", question: "You feel considerably more comfortable." },
        ]}
      />
      <p>
        Why? Because experience provides evidence of your ability. Through
        practice, you make mistakes, learn from them and improve.
      </p>
      <Callout type="tip">
        <p>
          <strong>Don't wait for confidence. Start practicing.</strong>
        </p>
      </Callout>

      <h3>Four things that build confidence</h3>
      <ElementSteps
        elements={[
          {
            name: "Preparation",
            question:
              "Knowing the subject and what you need to communicate gives confidence a strong foundation.",
          },
          {
            name: "Repetition",
            question:
              "Practicing until it feels familiar reduces uncertainty and improves performance.",
          },
          {
            name: "Feedback",
            question:
              "Understanding what to improve helps you find weaknesses and build stronger skills.",
          },
          {
            name: "Experience",
            question:
              "Putting yourself in situations that encourage learning creates opportunities for growth.",
          },
        ]}
      />

      <h3>Stop comparing yourself with others</h3>
      <p>
        Social media platforms such as Instagram often show carefully selected
        images of successful people travelling, working for famous companies or
        speaking confidently on stage. This can lead to thoughts like “Why am I
        not like that?”
      </p>
      <p>
        Comparing your everyday life with a carefully selected version of
        someone else's creates an unrealistic picture. The preparation,
        practice, failures and effort behind those achievements are often
        invisible. Compare yourself with your own previous performance instead:
      </p>
      <ul>
        <li>Am I communicating better than I did last month?</li>
        <li>Have I learned something new?</li>
        <li>Am I becoming more comfortable speaking in public?</li>
        <li>Am I developing skills that will help me professionally?</li>
      </ul>
      <p>Personal progress is a much more meaningful measure of development.</p>
    </section>

    {/* 08 */}
    <section id="mindset">
      <PartHeading number="08">Mindset: you are responsible for your development</PartHeading>
      <p>Three ideas are especially relevant to personal and professional development.</p>

      <h3>1. Become the captain of your own life</h3>
      <blockquote>
        <strong>“I am the master of my fate, I am the captain of my soul.”</strong>
        <br />— William Ernest Henley, <em>Invictus</em>
      </blockquote>
      <p>
        It is impossible to control everything in life: not every opportunity,
        rejection or opinion. However, your preparation, decisions, attitude and
        effort are within your influence.
      </p>
      <ul>
        <li>Developing communication skills requires practice.</li>
        <li>Becoming a digital marketer requires continuous learning.</li>
        <li>
          Building confidence requires taking part in situations that create
          opportunities for growth.
        </li>
      </ul>
      <p>
        Your development should not depend entirely on someone else building
        your future. Taking responsibility for it is essential.
      </p>

      <h3>2. Life is happening for you, not to you</h3>
      <p>
        This popular motivational expression is associated with Tony Robbins.
        How you respond to difficulties can shape your development.
      </p>
      <DataTable
        head={["Situation", "Instead of thinking", "Try asking"]}
        rows={[
          [
            "You fail a job interview",
            "“I'm not good enough.”",
            "“What can I improve before my next interview?”",
          ],
          [
            "You get negative feedback on a presentation",
            "“Everyone thinks I am terrible.”",
            "“What can this feedback teach me?”",
          ],
        ]}
      />
      <p>
        Not every difficult situation is positive. But it is often possible to
        find lessons, learn from experience and take constructive action.
      </p>

      <h3>3. Your mindset influences your development</h3>
      <p>
        Carol Dweck's concept of a <strong>growth mindset</strong> means
        understanding abilities as something that can be developed through
        learning, effort and experience.
      </p>
      <DataTable
        head={["Instead of saying", "Say"]}
        rows={[
          ["“I am bad at communication.”", "“I am developing my communication skills.”"],
          ["“I cannot speak confidently.”", "“I haven't practiced enough yet.”"],
          ["“I am not creative.”", "“I can develop my creativity through experience and learning.”"],
        ]}
      />
      <KeyIdea>
        The word “yet” is powerful: your current abilities do not have to define
        your future.
      </KeyIdea>
    </section>

    {/* 09 */}
    <section id="final-message">
      <PartHeading number="09">Final message: the person you are becoming</PartHeading>
      <p>
        Studying digital marketing involves more than acquiring technical
        knowledge. It also means developing the person who will one day
        represent a company, communicate with clients, present ideas, negotiate,
        solve problems and create opportunities.
      </p>
      <p>
        Professional knowledge is important, but knowledge alone is not enough.
        The ability to communicate, listen, introduce yourself, ask questions,
        accept feedback and speak respectfully with people who see things
        differently is equally valuable.
      </p>
      <p>
        Making mistakes and being a beginner are natural parts of development.
        Waiting until everything feels comfortable, or until every skill is
        mastered, can prevent progress. Practice is essential.
      </p>
      <p>
        Confidence does not come from telling yourself that you are confident.
        It develops through preparation, effort, experience, mistakes and
        continuous improvement.
      </p>
      <p>
        You don't need to be the loudest person in the room. You don't need to
        know everything or impress everyone. What matters is staying willing to
        learn from the people around you.
      </p>
      <KeyIdea>
        The way you communicate shapes your opportunities. The way you listen
        shapes your relationships. The way you develop shapes the professional
        you become.
      </KeyIdea>

      <h3>Check yourself</h3>
      <Quiz
        questions={[
          {
            question:
              "An interviewer says “Tell me about yourself.” Which structure does this lecture recommend?",
            options: [
              "Your full life story, from childhood",
              "Present – Past – Future",
              "Only your hobbies",
              "A memorized script, word for word",
            ],
            answer: 1,
          },
          {
            question: "Which of these is an open-ended question?",
            options: [
              "Were you nervous?",
              "Did you enjoy your trip?",
              "What was the most challenging part?",
              "Are you excited?",
            ],
            answer: 2,
          },
          {
            question:
              "A client asks if you have worked with Google Analytics 4. You haven't. What is the best reply?",
            options: [
              "“Yes, I am an expert.”",
              "“I haven't had practical experience with it yet, but I understand its purpose and would be interested in developing that skill.”",
              "“That's not important.”",
              "Change the subject.",
            ],
            answer: 1,
          },
          {
            question: "According to Celeste Headlee, many people in conversations…",
            options: [
              "Listen too carefully",
              "Ask too many open-ended questions",
              "Spend much of their time waiting for their turn to speak",
              "Talk too little about themselves",
            ],
            answer: 2,
          },
          {
            question: "Which statement reflects a growth mindset?",
            options: [
              "“I am bad at communication.”",
              "“I am not creative.”",
              "“I cannot speak confidently.”",
              "“I haven't practiced enough yet.”",
            ],
            answer: 3,
          },
        ]}
      />
    </section>
  </LectureWrapper>
);

export default Lecture06;
