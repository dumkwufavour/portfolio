import { FaMapMarkerAlt } from "react-icons/fa";

const WorkExp = () => (
  <div className="flex flex-col items-center justify-center my-10 lg:my-20 mb-80 border-t-4 border-warmDark">
    <h2 className="text-2xl lg:text-4xl font-bold text-warm mb-4">
      Working Experience
    </h2>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mx-4 md:mx-10">
      {/* Experience 1 */}
      <div className="text-base lg:text-xl text-warm font-light tracking-widest font-serif mb-4">
        <div className="flex items-center mb-2">
          <FaMapMarkerAlt className="mr-2" />
          <span>
            Betakopa, Nigeria, Lagos. Remote Node.js Backend Engineer (2022 –
            2024)
          </span>
        </div>
        <ul className="list-disc pl-5">
          <li>
            Collaborated with backend engineering team to develop software
            solutions to address student challenges in accessing courses.
          </li>
          <li>
            Stay updated on industry trends in EduTech, used the trends to
            collaborate with cross-functional teams to enhance product and
            course offerings.
          </li>
        </ul>
      </div>

      {/* Experience 2 */}
      <div className="text-base lg:text-xl text-warm font-light tracking-widest font-serif mb-4">
        <div className="flex items-center mb-2">
          <FaMapMarkerAlt className="mr-2" />
          <span>
            Top Universe Africa, Nigeria, Lagos. Remote Node.js Backend Engineer
            (2022 – 2024)
          </span>
        </div>
        <ul className="list-disc pl-5">
          <li>
            Collaborated with other developers in designing APIs with Node.js.
          </li>
          <li>
            Collaborated with frontend engineers to implement smooth user
            interaction on the application.
          </li>
          <li>
            Debugging and troubleshooting issues that arise in the application.
          </li>
          <li>
            Ensured that the application is secure by implementing security
            measures such as authentication, authorization, and encryption using
            technologies such as JWT and Passport.js.
          </li>
          <li>
            Performed qualitative analysis using Python on the feedback form
            received from the 300DevDays classes.
          </li>
          <li>
            Collaborated with other team members to implement sentiment analysis
            using Python on the feedback from students using Hugging Face
            sentiment tool.
          </li>
          <li>
            Developed an automation program on Discord community using Python to
            assign students randomly to 7 different study groups and saving the
            information in Postgres database.
          </li>
          <li>
            Collaborated with other developers to build an automation system to
            generate testimonials based on user’s feedback from attendance
            forms.
          </li>
          <li>
            Led collaborative efforts resulting in increased student
            satisfaction, positive engagements, and streamlined assignments and
            workflows among students, instructors, and development team.
          </li>
        </ul>
      </div>

      {/* Experience 3 */}
      <div className="text-base lg:text-xl text-warm font-light tracking-widest font-serif mb-4">
        <div className="flex items-center mb-2">
          <FaMapMarkerAlt className="mr-2" />
          <span>
            MCDS RESEARCH, Lagos, Nigeria. Software Engineer (Remote) (2023 –
            Present)
          </span>
        </div>
        <ul className="list-disc pl-5">
          <li>
            Collaborated with UI/UX designers to build the website using Next.js
            for the frontend.
          </li>
          <li>
            Collaborated with data analysts to design the database for storing
            files using PostgreSQL and MongoDB.
          </li>
          <li>
            Collaborated with data analysts to develop the dashboard for
            communicating with the database to access stored data.
          </li>
          <li>
            Led both the data analyst team and engineering team with proper
            collaboration tools to design API with security standards ensuring
            easy access across all teams/departments in the organization.
          </li>
          <li>
            Collaborated with stakeholders to pull data from open sources across
            the internet.
          </li>
          <li>
            Achieved increased revenue with the collaborative effort of
            stakeholders and engineers.
          </li>
          <li>
            Achieved increased client rate with the collaborative effort of
            backend engineers led by me.
          </li>
        </ul>
      </div>
    </div>
  </div>
);

export default WorkExp;
